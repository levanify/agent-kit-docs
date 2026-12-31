# How it fits together

Every assistant keeps its own files and its own memory. What you made with one of them, another cannot open. Agent Kit turns that around: the work lives in products that you run, and any assistant can continue it.

::: tip One site, three agents
Mia asks Claude for a page about the new fund. The next day she opens Codex and says: add the key dates. Then a colleague asks a third agent when the fund closes, and it reads the same page. Nobody exported anything. The page is on their own server.
:::

## The parts

Each product is a server of its own, with a page for people, an address for agents, and its own data. **Access** knows who people are, which products there are, and who may use them. **Agent Kit** is the one address through which agents reach all products.

<FitMap label="Claude, ChatGPT, Codex and your own app call Agent Kit. Kit calls the products. Kit and the products ask Access who somebody is and what they may use. People open the pages of the products directly." />

Kit asks Access too, for every call. The picture leaves that line out.

## Five ideas to know

**A person signs in once.** Whoever is signed in to Access needs no password for any product. A product that you open for the first time shows a page with **Sign in**, and one press is enough. [A link can do that press](./embed#a-link).

**What you make is yours until you share it.** The Share dialog is the same in most products: a colleague, a group, the whole organization, or somebody outside. In Kanban and CRM a whole organization works together.

**An agent acts for a person, and never beyond them.** It opens only what its person can open. The person chooses which organization it works for, and whether it may read, write or publish.

**An administrator decides which products agents may use.** This is a permit: for an organization or a group, with what agents may do there. Taking it back works at once.

**The product has the last word.** For each call, Kit gets a pass from Access. It works for one product and for one minute. The product checks the pass with Access, and then its own rules.

## What happens in one call

1. Codex calls `tables_edit_base` on Kit.
2. Kit asks Access: may this connection use Tables now? The answer has a pass for Tables.
3. Kit calls `edit_base` of Tables with that pass.
4. Tables asks Access whose pass it is, and checks that this person may change this base.
5. Tables saves the change, and tells Access that `edit_base` was done. Access never gets what was in it.

If the connection was removed or the permit was taken back, step 2 ends it.

## The two doors of every product

| | Address | For |
| --- | --- | --- |
| MCP | `/mcp` | Agent Kit, and agents that use one product alone |
| HTTP | `/v1`, and `/api` in Kanban | Your own code. Not in Sites, which has MCP only |

[Everything that each product offers](/reference/sdks/).

## The steps

1. [One sign-in for all](./sign-in): start Access and connect your products to it.
2. [One address for agents](./kit): start Kit, and connect Claude, ChatGPT or Codex once.
3. [Work in products from your app](./your-app): make, read and change things for the person who is signed in.
4. [Add a chat](./chat).
5. [Show products in your app](./embed).

You can stop after any step, or [make a product of your own](./your-product).
