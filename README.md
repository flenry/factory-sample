# factory-sample

This starter uses Node 24 (24.13 or newer) and pnpm 10.33.0. If needed, install pnpm with `npm install --global pnpm@10.33.0`.

```sh
pnpm install --frozen-lockfile
```

Run `pnpm dev` and open <http://localhost:3000>.

## Checks

```sh
pnpm lint
pnpm typecheck
pnpm test
pnpm build
pnpm exec playwright install chromium
```

In one terminal, start the production build with `COMMIT_SHA=$(git rev-parse HEAD) pnpm start`. In another, run `BASE_URL=http://localhost:3000 pnpm test:e2e`. Set `BASE_URL` to test another running instance.

The container uses Next.js standalone output and listens on port 3000. Set `COMMIT_SHA` when running it so `/api/health` can identify the release.
