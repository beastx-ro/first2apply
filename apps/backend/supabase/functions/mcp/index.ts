/**
 * Read-only MCP server that lets users browse their jobs from Claude and other MCP clients.
 *
 * Users connect with OAuth: Supabase Auth is the authorization server and the consent page
 * lives in the webapp, at /oauth/consent.
 */
import { DbSchema } from '@first2apply/core';
import { getExceptionMessage } from '@first2apply/core';
import { createMcpHandler } from '@modelcontextprotocol/server';
import { pipeline } from '@supabase/middleware';
import { withOAuthProtectedResource, withSupabase } from '@supabase/server';
import { createClient } from '@supabase/supabase-js';

import { createLoggerWithMeta } from '../_shared/logger.ts';
import { createF2aMcpServer } from './tools.ts';

/**
 * MCP clients that run in the browser send extra headers, and have to read WWW-Authenticate to find the login page.
 */
const MCP_CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, DELETE, OPTIONS',
  'Access-Control-Allow-Headers':
    'authorization, content-type, accept, last-event-id, mcp-protocol-version, mcp-session-id, mcp-method, mcp-name',
  'Access-Control-Expose-Headers': 'www-authenticate, mcp-protocol-version, mcp-session-id',
};

/**
 * The address MCP clients connect to, a proxy in front of this function (see apps/mcpProxy).
 */
const MCP_PUBLIC_URL = Deno.env.get('MCP_PUBLIC_URL');

/**
 * Only set locally, because the local gateway hides the address of the reverse proxy.
 * In production it comes from the request.
 */
const API_PUBLIC_URL = Deno.env.get('API_PUBLIC_URL');

Deno.serve(
  pipeline(
    [
      withOAuthProtectedResource({
        resourceServer: MCP_PUBLIC_URL,
        authorizationServer: API_PUBLIC_URL && `${API_PUBLIC_URL}/auth/v1`,
      }),
      // the audience check rejects OAuth ID tokens, which are signed with the same keys
      withSupabase<DbSchema>({ auth: 'user', audience: 'authenticated', cors: { headers: MCP_CORS_HEADERS } }),
    ],
    (req, { supabase, userClaims }) => {
      const userId = userClaims!.id;
      const logger = createLoggerWithMeta({ function: 'mcp' });
      logger.addMeta('request_id', crypto.randomUUID());
      logger.addMeta('user_id', userId);

      const supabaseAdminClient = createClient<DbSchema>(
        Deno.env.get('SUPABASE_URL') ?? '',
        Deno.env.get('SUPABASE_SERVICE_ROLE_KEY') ?? '',
      );

      const handler = createMcpHandler(() => createF2aMcpServer({ supabase, supabaseAdminClient, userId, logger }), {
        onerror: (error) => logger.error(`mcp request failed: ${getExceptionMessage(error)}`),
      });
      return handler.fetch(req);
    },
  ),
);
