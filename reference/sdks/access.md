---
editLink: false
---

<!-- Written by `pnpm reference`. A check fails if it is changed by hand. Seal: 84b074a1e6e942ca -->

# Access: everything it offers

Version 0.5.1: 93 endpoints, 62 functions, 7 commands. [About Access](/sdks/access)

Each entry has a test that uses it. [catalogue.json](https://github.com/levanify/agent-access-sdk/blob/main/catalogue.json) names them.

## HTTP endpoints

What the server answers: your own code, its own pages, and signing in.

- `GET /.well-known/oauth-authorization-server`
- `GET /.well-known/openid-configuration`
- `GET /`
- `GET /account`
- `GET /agents`
- `GET /agents/allow`
- `GET /callback/company`
- `GET /healthz`
- `GET /invitations/*`
- `GET /jwks`
- `GET /oauth2/authorize`
- `GET /oauth2/consent`
- `GET /oauth2/userinfo`
- `GET /organizations/*/actions`
- `GET /organizations/*/activity`
- `GET /organizations/*/groups`
- `GET /organizations/*/overview`
- `GET /organizations/*/people`
- `GET /organizations/*/products`
- `GET /organizations/*/settings`
- `GET /organizations/*/usage`
- `GET /readyz`
- `GET /server/organizations`
- `GET /server/people`
- `GET /server/projects`
- `GET /signin`
- `GET /signin/error`
- `GET /signin/forgot`
- `GET /signin/link/*`
- `GET /signin/with/company`
- `POST / create`
- `POST /account password`
- `POST /account sign-out`
- `POST /agents key`
- `POST /agents remove`
- `POST /agents/allow allow`
- `POST /invitations/*`
- `POST /oauth2/consent`
- `POST /oauth2/register`
- `POST /oauth2/revoke`
- `POST /oauth2/token`
- `POST /organizations/*/groups create`
- `POST /organizations/*/groups delete`
- `POST /organizations/*/groups put-in`
- `POST /organizations/*/groups take-out`
- `POST /organizations/*/overview leave`
- `POST /organizations/*/people invite`
- `POST /organizations/*/people remove`
- `POST /organizations/*/people role`
- `POST /organizations/*/people withdraw`
- `POST /organizations/*/products end`
- `POST /organizations/*/products permit`
- `POST /organizations/*/settings limit`
- `POST /organizations/*/settings rename`
- `POST /organizations/*/settings rules`
- `POST /organizations/*/usage buy`
- `POST /payments/stripe`
- `POST /server/organizations credits`
- `POST /server/organizations limited`
- `POST /server/organizations unlimited`
- `POST /server/people link`
- `POST /server/people remove`
- `POST /server/projects disconnect`
- `POST /server/projects end`
- `POST /server/projects standard`
- `POST /signin`
- `POST /signin/forgot`
- `POST /signin/link/*`
- `POST /signout`
- `POST /v1/agent`
- `POST /v1/describe`
- `POST /v1/identity`
- `POST /v1/invite`
- `POST /v1/members`
- `POST /v1/operator/actions`
- `POST /v1/operator/begin`
- `POST /v1/operator/connect`
- `POST /v1/operator/disconnect`
- `POST /v1/operator/invite`
- `POST /v1/operator/organization`
- `POST /v1/operator/permit`
- `POST /v1/operator/secret`
- `POST /v1/operator/server`
- `POST /v1/operator/standard`
- `POST /v1/operator/update`
- `POST /v1/pass`
- `POST /v1/products`
- `POST /v1/reachable`
- `POST /v1/record`
- `POST /v1/reserve`
- `POST /v1/rules`
- `POST /v1/search`
- `POST /v1/settle`

## Functions

What the packages export.

### `@agent-access/cli`

- `KIT_GATEWAY`
- `PRODUCTS`
- `SecretMissing`
- `connectOperator`
- `ensureOrganization`
- `ensurePermits`
- `ensureProject`
- `projectAt`
- `readEnv`
- `readServer`
- `readSettings`
- `settingsText`
- `writeEnv`
- `writeSettings`

### `@agent-access/client`

- `AccessError`
- `ERROR_CODES`
- `OUTCOMES`
- `PROJECT_KINDS`
- `ROLES`
- `SCOPES`
- `agentAccess`
- `answerSharing`
- `connectAccess`
- `createAgents`
- `createRecorder`
- `hostApp`
- `justMe`
- `readAccessSettings`
- `readPeople`
- `roleFrom`
- `signHostPerson`
- `traceOf`

### `@agent-access/client/effect`

- `Access`
- `AccessRefused`
- `AccessUnreachable`
- `Caller`
- `ERROR_CODES`
- `NotSignedIn`
- `OUTCOMES`
- `People`
- `Principal`
- `ROLES`
- `Respond`
- `Role`
- `SCOPES`
- `Scope`
- `Trace`
- `WrongSettings`
- `answerSharing`
- `enterAgent`
- `enterPerson`
- `layer`
- `layerAccess`
- `layerFrom`
- `layerHostApp`
- `layerJustMe`
- `roleFrom`
- `signHostPerson`
- `traceOf`

### `@agent-access/client/effect/testing`

- `pretendPeople`

### `@agent-access/client/share-element`

- `AgentShare`

### `@agent-access/client/testing`

- `pretendPeople`

## Commands

What you can run in a terminal.

- `agent-access connect`
- `agent-access list`
- `agent-access update`
- `agent-access permit`
- `agent-access standard`
- `agent-access new-secret`
- `agent-access disconnect`
