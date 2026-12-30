# First 2 Apply

First 2 Apply (https://first2apply.com/) is an open-source job board aggregator that centralizes listings from platforms like LinkedIn, Indeed, Dice, and more, helping job seekers find opportunities faster.
Watch demo [video](https://www.youtube.com/watch?v=9-OYPBhwYG8).

## Use it with Claude or ChatGPT

First 2 Apply has a read-only MCP server, so an AI assistant can search, read and compare the jobs the app found for you. It needs an account with an active trial or subscription.

- **Claude:** add it from the [connector directory](https://claude.ai/directory/connectors/first-2-apply) ([guide](https://first2apply.com/blog/2026-12-30-connect-first-2-apply-to-claude))
- **ChatGPT:** add it as a custom MCP server ([guide](https://first2apply.com/blog/2026-12-30-connect-first-2-apply-to-chatgpt))
- **Other MCP clients with OAuth:** `https://mcp.first2apply.com`

## Prerequisites

- [Node.js](https://nodejs.org/) (v20+ recommended)
- [pnpm](https://pnpm.io/) (v10+ recommended)
- [Supabase CLI](https://supabase.com/docs/guides/cli)
- [Docker](https://www.docker.com/) (optional for local Supabase on Linux and Apple silicon)

## Project Structure

This project is organized as a monorepo using [Nx](https://nx.dev).

- **apps/**
  - `backend`: Supabase configuration, migrations, and edge functions.
  - `desktopProbe`: The Electron desktop application.
  - `webapp`: The main web application (Next.js).
  - `mcpProxy`: Cloudflare Worker that serves the MCP server from mcp.first2apply.com.
  - `landingPage`: Marketing landing page.
  - `blog`: Project blog.
  - `invoiceDownloader`: Utility for downloading invoices.
  - `nodeBackend`: Additional Node.js backend services.
- **libraries/**: Shared code and utilities.

## Getting Started

### 1. Install Dependencies

```bash
pnpm install
```

### 2. Start Docker Services (Optional)

If you want to run the apps in Docker:

```bash
pnpm up
```

This will start all services defined in `docker-compose.yml` in detached mode.

### 3. Environment Setup

Create `.env` files in the application directories by copying the examples:

- **Backend:** `apps/backend/supabase/functions/.env` (copy from `.env.example` in the same folder)
- **Webapp:** `apps/webapp/.env.development.local`, with `SUPABASE_URL='http://127.0.0.1:54321'` and `SUPABASE_ANON_KEY` set to the `PUBLISHABLE_KEY` from `pnpm supabase status --env` (run it in `apps/backend`)
- **Desktop Probe:** `apps/desktopProbe/.env` (copy from `apps/desktopProbe/.env.example`)

### 4. Supabase Setup

Navigate to the backend app directory:

```bash
cd apps/backend
```

Initialize and start Supabase locally (only needs to be run once):

```bash
pnpm supabase start
```

You should now be able to visit the Supabase dashboard at https://studio.local.first2apply.com (dev container) or http://localhost:54323/.

**Import Data:**
Import the [sites_rows.csv](./apps/backend/supabase/sites_rows.csv) file into the `sites` table in the Supabase dashboard.

**Run Edge Functions:**

```bash
pnpm dev
```

This starts Supabase if it isn't running, then shows the logs of the functions. Supabase keeps running after you stop it, use `pnpm stop` for that.

### 5. Run Applications

You can use `nx` to run applications from the root directory.

**Run All Apps (Dev Mode):**

```bash
pnpm dev
```

> Note: `pnpm dev` runs the `dev` script for all apps, including local Supabase. For the desktop app, use the specific command below.

**Desktop Probe:**

```bash
pnpm nx start first2apply-desktop
```

## Development

This project uses **Nx** for task management.

- **Run Dev Server:** `pnpm nx dev <project-name>` or `pnpm nx start <project-name>`
- **Build:** `pnpm nx build <project-name>`
- **Test:** `pnpm nx test <project-name>`
- **Lint:** `pnpm nx lint <project-name>`

To run tasks for all projects:

```bash
pnpm nx run-many -t build
```

## Release

### Desktop Probe

Update the version in `apps/desktopProbe/package.json` and the `.appx` manifest.

**MacOS:**
Run the package command:

```bash
pnpm nx run first2apply-desktop:package
# or from the folder
cd apps/desktopProbe && npm run package
```

**Windows:**
Build the AppX bundle:

```bash
pnpm nx run first2apply-desktop:make
# or from the folder
cd apps/desktopProbe && npm run make
```

**Publishing:**
The root `package.json` includes a publish script that runs across projects:

```bash
pnpm run publish
```

### Linux

Manual upload of `.deb` file to S3 and update of `RELEASES.json` is required.
