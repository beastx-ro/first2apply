'use server';

import { createClient } from '@/lib/supabase/server';
import { getExceptionMessage } from '@first2apply/core';

/**
 * Approve or deny an OAuth client.
 * @returns the url that takes the user back to the client.
 */
export async function answerAuthorization({
  authorizationId,
  approve,
}: {
  authorizationId: string;
  approve: boolean;
}): Promise<{ redirectUrl: string } | { error: string }> {
  try {
    const { oauth } = (await createClient()).auth;
    const { data, error } = approve
      ? await oauth.approveAuthorization(authorizationId, { skipBrowserRedirect: true })
      : await oauth.denyAuthorization(authorizationId, { skipBrowserRedirect: true });
    if (error) throw error;

    return { redirectUrl: data.redirect_url };
  } catch (error) {
    return { error: getExceptionMessage(error, true) };
  }
}
