# How it fits together

Every assistant keeps its own files and its own memory. What you made with one of them, another cannot open. Agent Kit turns that around: the work lives in products that you run, and any assistant can continue it.

::: tip One site, three agents
Mia asks Claude for a page about the new fund. The next day she opens Codex and says: add the key dates. Then a colleague asks a third agent when the fund closes, and it reads the same page. Nobody exported anything. The page is on their own server.
:::

## The parts

Each product is a server of its own, with a page for people, an address for agents, and its own data. **Access** knows who people are, which products there are, and who may use them. **Agent Kit** is the one address through which agents reach all products.

<svg class="map" viewBox="0 0 720 392" role="img" aria-label="Claude, ChatGPT, Codex and your own app call Agent Kit. Kit calls the products. Kit and the products ask Access who somebody is and what they may use. People open the pages of the products directly.">
  <rect class="own" x="12" y="10" width="452" height="62" rx="8"/><text x="238" y="37">Claude, ChatGPT, Codex, your own app</text><text class="small" x="238" y="57">agents that work for a person</text>
  <rect class="own" x="500" y="10" width="208" height="62" rx="8"/><text x="604" y="37">People</text><text class="small" x="604" y="57">in their browser</text>
  <path d="M238 72v36M238 170v34M604 72v132M65 204h590M65 204v22M183 204v22M301 204v22M419 204v22M537 204v22M655 204v22"/>
  <rect x="112" y="108" width="252" height="62" rx="8"/><text x="238" y="135">Agent Kit</text><text class="small" x="238" y="155">one address, no data of its own</text>
  <g><rect x="12" y="226" width="106" height="54" rx="8"/><text x="65" y="258">Tables</text></g>
  <g><rect x="130" y="226" width="106" height="54" rx="8"/><text x="183" y="258">Office</text></g>
  <g><rect x="248" y="226" width="106" height="54" rx="8"/><text x="301" y="258">CRM</text></g>
  <g><rect x="366" y="226" width="106" height="54" rx="8"/><text x="419" y="258">Sites</text></g>
  <g><rect x="484" y="226" width="106" height="54" rx="8"/><text x="537" y="258">Brain</text></g>
  <g><rect x="602" y="226" width="106" height="54" rx="8"/><text x="655" y="254">and more,</text><text class="small" x="655" y="270">also yours</text></g>
  <path d="M65 280v22h590v-22M183 280v22M301 280v22M419 280v22M537 280v22M360 302v18"/>
  <rect class="own" x="112" y="320" width="496" height="62" rx="8"/><text x="360" y="347">Access</text><text class="small" x="360" y="367">people, organizations, products, permits, what agents did</text>
</svg>

Kit asks Access too, for every call. The picture leaves that line out.

## Five ideas to know

**A person signs in once.** Open any product, and it asks Access who you are. If you are signed in there, you see nothing of it.

**What you make is yours until you share it.** The Share dialog is the same in most products: a colleague, a group, the whole organization, or somebody outside. In Kanban and CRM a whole organization works together.

**An agent acts for a person, and never beyond them.** It opens only what its person can open. The person chooses which organization it works for, and whether it may read, write or publish.

**A permit opens a product to agents.** An administrator says which organization or group may use a product through Kit, and for what. Taking it back works at once.

**The product has the last word.** Kit passes a call on with a pass that is good for one product and one minute. The product checks the pass with Access, and then its own rules.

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
