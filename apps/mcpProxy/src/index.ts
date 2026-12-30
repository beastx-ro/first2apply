/**
 * Cloudflare Worker that serves the MCP function from mcp.first2apply.com, instead of the Supabase url.
 * Locally the reverse proxy of the dev container does this, see .devcontainer/docker-compose.yml.
 */
export default {
  fetch(request: Request, env: { MCP_FUNCTION_URL: string }) {
    const { pathname, search } = new URL(request.url);
    return fetch(new Request(`${env.MCP_FUNCTION_URL}${pathname}${search}`, request));
  },
};
