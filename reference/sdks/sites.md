---
editLink: false
---

<!-- Written by `pnpm reference`. A check fails if it is changed by hand. Seal: 43bb9c2cd0acaff6 -->

# Sites: everything it offers

Version 0.5.0: 48 endpoints. [About Sites](/sdks/sites)

Each entry has a test that fails when it breaks. [catalogue.json](https://github.com/levanify/agent-sites-sdk/blob/main/catalogue.json) names them.

## HTTP endpoints

Your own code calls these.

- `GET /healthz`
- `POST /mcp`
- `OPTIONS /mcp`
- `GET /.well-known/oauth-protected-resource/mcp`
- `GET /transfer/:token`
- `PUT /transfer/:token`
- `POST /transfer/:token`
- `POST /transfer/import`
- `GET /open/:site`
- `POST /open/:site`
- `GET /sites/:id/sharing`
- `POST /sites/:id/sharing`
- `DELETE /sites/:id/sharing`
- `GET /`
- `GET /share.js`
- `GET /connect`
- `GET /reports`
- `GET /trash`
- `POST /trash`
- `GET /import`
- `POST /import`
- `GET /sites/:id`
- `GET /sites/:id/data/:collection`
- `POST /sites/:id do=approve-agent`
- `POST /sites/:id do=publish`
- `POST /sites/:id do=open`
- `POST /sites/:id do=close`
- `POST /sites/:id do=allow-host`
- `POST /sites/:id do=remove-host`
- `POST /sites/:id do=refresh`
- `POST /sites/:id do=secret`
- `POST /sites/:id do=delete-secret`
- `POST /sites/:id do=rename`
- `POST /sites/:id do=trash`
- `POST /sites/:id do=download`
- `GET site /_sites/client.js`
- `GET site /_sites/signin`
- `GET site /_sites/session`
- `POST site /_sites/signout`
- `GET site /_sites/report`
- `POST site /_sites/report`
- `GET site /_sites/me`
- `POST site /_sites/data`
- `GET site /_sites/data/:collection`
- `GET site /_sites/data/:collection/:id`
- `GET site /:file`
- `GET draft /:file`
- `/access/*`
