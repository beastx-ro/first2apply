'use client';

import { useState } from 'react';

import { Button, Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@first2apply/ui';

import { answerAuthorization } from './actions';

export function ConsentCard({
  authorizationId,
  clientName,
  redirectUri,
  userEmail,
}: {
  authorizationId: string;
  clientName: string;
  redirectUri: string;
  userEmail: string;
}) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleAnswer(approve: boolean) {
    setIsSubmitting(true);
    setError(null);

    const result = await answerAuthorization({ authorizationId, approve });
    if ('error' in result) {
      setError(result.error);
      setIsSubmitting(false);
      return;
    }

    // not a router redirect, because desktop clients use custom protocols
    window.location.assign(result.redirectUrl);
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-2">
        <CardTitle className="text-center text-2xl break-words">Connect {clientName || 'an app'}?</CardTitle>
        <CardDescription className="text-center">Logged in as {userEmail}</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4 text-sm">
        <div>
          <p className="font-medium">It will be able to:</p>
          <ul className="list-disc pl-5">
            <li>Read your jobs and saved searches</li>
            <li>See your email address</li>
          </ul>
        </div>
        <div>
          <p className="font-medium">It won&apos;t be able to:</p>
          <ul className="list-disc pl-5">
            <li>Change or delete anything in your account</li>
          </ul>
        </div>
        <p className="text-muted-foreground">
          You&apos;ll be sent back to{' '}
          <span className="text-foreground font-medium break-all">{describeRedirect(redirectUri)}</span>. Only continue
          if you started this and you trust it.
        </p>
        {error && (
          <p role="alert" className="bg-destructive/10 text-destructive rounded-md px-3 py-2">
            {error}
          </p>
        )}
      </CardContent>

      <CardFooter className="flex gap-3">
        <Button variant="outline" className="flex-1" disabled={isSubmitting} onClick={() => handleAnswer(false)}>
          Cancel
        </Button>
        <Button className="flex-1" disabled={isSubmitting} onClick={() => handleAnswer(true)}>
          Connect
        </Button>
      </CardFooter>
    </Card>
  );
}

/**
 * Clients choose their own name, so the redirect is the only trustworthy hint about who they are.
 */
function describeRedirect(redirectUri: string) {
  if (!URL.canParse(redirectUri)) return redirectUri;

  const { protocol, hostname, host } = new URL(redirectUri);
  if (['localhost', '127.0.0.1', '[::1]'].includes(hostname)) return 'an app on this computer';
  return protocol === 'https:' ? host : redirectUri;
}
