import { createClient } from '@/lib/supabase/server';
import { redirect } from 'next/navigation';

import { ConsentCard } from './ConsentCard';

/**
 * Supabase Auth sends users here when an OAuth client (e.g. Claude) wants to connect to their account.
 */
export default async function ConsentPage({
  searchParams,
}: {
  searchParams: Promise<{ authorization_id?: string | string[] }>;
}) {
  const { authorization_id } = await searchParams;
  if (typeof authorization_id !== 'string' || !authorization_id) return <InvalidRequest />;

  const supabase = await createClient();
  const { data, error } = await supabase.auth.oauth.getAuthorizationDetails(authorization_id);
  if (error) {
    console.error(`failed to get OAuth authorization details: ${error.message}`);
    return <InvalidRequest />;
  }

  // the user has already approved this client
  if (!('authorization_id' in data)) redirect(data.redirect_url);

  return (
    <main className="flex min-h-screen items-center justify-center p-4">
      <ConsentCard
        authorizationId={data.authorization_id}
        clientName={data.client.name}
        redirectUri={data.redirect_uri}
        userEmail={data.user.email}
      />
    </main>
  );
}

function InvalidRequest() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-2 p-4 text-center">
      <h1 className="text-2xl font-bold">This link has expired</h1>
      <p className="text-muted-foreground">Go back to the app you want to connect and try again.</p>
    </main>
  );
}
