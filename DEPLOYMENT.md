# Deployment guide — Fragments of Glory server

The server is a small Node.js (Express) API. The website works without it, so deploy
it only when you want scene data served from an API.

## 1. Before you deploy

```bash
git checkout main
git pull
npm install
npm run check
```

## 2. Environment variables

| Name            | Value                                                                                                 |
| --------------- | ----------------------------------------------------------------------------------------------------- |
| `NODE_ENV`      | `production`                                                                                          |
| `PORT`          | Usually provided by the host. Do not hard-code it if the host sets it.                                |
| `CLIENT_ORIGIN` | The website address, for example `https://your-domain.example` (several allowed, separated by commas) |

Never commit a `.env` file or secrets.

## 3. Build and start commands

| Step              | Command         |
| ----------------- | --------------- |
| Install           | `npm ci`        |
| Build             | `npm run build` |
| Start             | `npm start`     |
| Health check path | `/health`       |

This is a long-running Node server, so choose a host that runs Node processes
(for example Render, Railway or Fly.io). Check the host's current documentation for exact screens.
Vercel is a good fit for the client; this server would need extra changes to run there.

## 4. Check after deploying

- [ ] `https://<server-address>/health` returns `"status": "ok"`.
- [ ] `https://<server-address>/api/v1/scenes` returns eight scenes and one pending chapter.
- [ ] `https://<server-address>/api/v1/scenes/ishtar-gate` returns one scene.
- [ ] `https://<server-address>/api/v1/scenes/nope` returns a JSON 404.

## 5. Connect the client

1. In the client project's hosting settings, set `NEXT_PUBLIC_API_BASE_URL` to the server address, with no trailing path.
2. Redeploy the client (this variable is read at build time).
3. Test that the site still works when the server is switched off. It should fall back to its built-in scenes.

## 6. Keep the two repositories in sync

Scene data and the scene schema exist in both repositories. When you change one,
make the same change in the other, and run the tests in both.
