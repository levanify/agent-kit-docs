# Known issues

What still gets in the way when you use several SDKs together, and what you can do about it. For one SDK alone, see the end of its README and its issues on GitHub.

## Install

| | What happens | What to do |
| --- | --- | --- |
| **All** | The packages are not on npm | Use the files of a release, or a checkout. Do not install `create-agent-kit` from npm: it belongs to somebody else |
| **Office** | It needs Bun and Postgres. The others need only Node | The demo and the setup program bring both, with Docker |
| **Doc Parser** | It downloads several gigabytes and needs 8 GB of memory. Behind a strict proxy the download can hang without a reason | Set `HF_HUB_DISABLE_XET=1`, or use one that runs elsewhere |

## Sign in and connect

| | What happens | What to do |
| --- | --- | --- |
| **All products** | Somebody who is signed in to Access still presses **Sign in** once in each product | [Link through the sign-in](/integrate/embed#a-link) |
| **All products** | They cannot be shown in a frame, and there is no setting for it | [A small proxy](/integrate/embed#a-frame) |
| **Access** | Signing out of an app leads to its `/`. If that page needs signing in, the person is signed in again at once | Keep `/` open to everybody |
| **Access** | The client speaks `Request` and `Response`, and not Node's own server or Express | [A few lines](https://github.com/levanify/agent-kit-docs/blob/main/examples/app/server.js) |
| **Harness** | Products on your own computer are left out without a word unless you name them | Set `HARNESS_TRUSTED_HOSTS` |

## Build with them

| | What happens | What to do |
| --- | --- | --- |
| **Brain** | An app cannot make or share a brain for somebody | The person makes it once |
| **Sites** | There is MCP, and no HTTP API | [Call the tool](/integrate/your-app#three-real-calls) |
| **All products** | The same thing has other names: a new item is `id`, `base`, `board` or `slug`, and its address `url` or `address` | [Look it up](/reference/api) |
| **Tables, Whiteboard** | The live editors for React only work on a page from the same address as their server | [A frame](/integrate/embed#a-frame) |

## Use them

| | What happens | What to do |
| --- | --- | --- |
| **Agent Kit** | The panels were tested in Chrome, and not yet in the desktop apps of Claude, ChatGPT and Codex | Every app can still use the tools, and links to the product |
| **Memory** | It opens on **Only me**, and does not say that there is something in the memory of an organization | Choose the organization at the top right |
| **Tables** | A number shows without decimals: 118.50 as 119 | Set `decimals: 2`, or `format: "money"` |
| **Office** | `"size": "fit"` together with new formulas makes their column too narrow | Give points, such as 80 |

Did you find another one? Open an issue in the repository of the SDK, or [here](https://github.com/levanify/agent-kit-docs/issues) if it is about several.
