# Tour of the demo

The guided tour and chat both call [Agent Kit over MCP](/integrate/managed). Harness runs the model conversation. The tour uses a deterministic client so you can follow the same steps without a model.

## Can we ship tomorrow? {#launch}

[Watch the 56-second demo](/#film). The recording uses a scripted model with real SDK calls in an isolated workspace. It compresses the run and shows one of the approval decisions. The example data is fictional. The voice and score were generated for the film.

![The agent’s tool calls and the release checks workbook with the pass-rate formula selected](/workspace.png)

### Try the launch with your own model

Sign in to the [demo](/start/quick-start), add a model key under **Your kit**, and enable Brain, Tables, Office and Sites. Keep the test in a private workspace. Use the following two records in Brain, or paste them into a new chat and ask the agent to add them to Brain first.

| Date | Record | Text |
| --- | --- | --- |
| June 8, 2026 | Orbit launch plan | Orbit ships Friday, June 12. Web and Android are approved subject to final tests. |
| June 11, 2026 | Orbit QA report | Web passed 48 of 48 checks. Android passed 41 of 42. Android exports still fail on large projects. Lena Park owns the fix. Kai Chen owns web. |

Start a new chat and ask the agent to reconcile the records.

> Today is June 11, 2026. Can we ship Orbit tomorrow? Find the launch plan and the latest QA report in Brain. Open both sources, cite their dates and tell me what changed.

Inspect **Brain → Open** to verify the source text. Then give the agent a decision.

> Ship the web app. Hold Android. Create a tracker in Tables with an owner and next step for each platform. Build a QA workbook in Office with formulas for pass rates and blockers. Draft a private launch page in Sites. Ask me before publishing.

Inspect the workbook. Web should show 100% and Android 97.6%, with one blocker. In **Review inputs**, verify the destination and sharing settings before choosing **Allow once**. You can deny the request and keep the draft. Your model may choose a different sequence of calls.

The separate **Take the tour** example below runs its product steps without a model key.

![The guided tour and sample annual report before analysis](/story.png)

## The three pages

| Page | What it is for |
| --- | --- |
| **New chat** | Ask for something. What the agent makes opens beside the chat. Add a file, and Doc Parser reads it. Choose which products it may use, and which model |
| **Take the tour** | One example that needs no model key. It is explained below |
| **Your kit** | Every part of the platform. Turn products on and off, add your own model keys, and plug in any other MCP server |

## From annual report to investment case

Halden Capital looks at Nordvik Marine. Both are made up. The tour reads back what it creates. Steps that need a missing product or the Tables base can be skipped.

| Step | What happens | What is checked |
| --- | --- | --- |
| **Access** | You grant this app access to Agent Kit for one organization | The tour checks the organization and shows the products it can reach |
| **Doc Parser** | The PDF becomes text, with its key figures as a table | Net debt to EBITDA works out at 1.6x, as the report says |
| **Brain** | The report goes where the whole firm can ask about it | A question finds the lenders' limit, and its source |
| **Tables** | The figures become records, beside the diligence tasks | A formula gives the same leverage for every year |
| **Office** | A model with live formulas is built from the records in Tables | The leverage is the same again. EBITDA can fall by 47% before the loan is in breach |
| **Whiteboard** | The tasks in Tables become the path to committee | One box for each task, and nothing overlaps |
| **Sites** | The case becomes a private draft for the investment committee | Dates are present. Publishing requires a separate human decision |
| **CRM** | An authorized workspace receives a company and deal | The deal opens with the current user’s access |
| **Kanban** | A review task links to available evidence | The tour reads the task and follows the references as the viewer |
| **Video** | A private review timeline is created | The same project opens again |
| **Memory** | With personal consent, it remembers how you like your figures | A related question finds it |
| **Harness** | A model uses the Kit tools for Brain and Tables with your grant | The answer has the limit and the leverage |

Three programs work out the leverage. If one of them read a number wrong, its step turns red.

## Things to try

**Be somebody else.** Open the app in a private window and sign in as Ben, a colleague. The terminal shows his email address and password. Ben belongs to the same firm, so he finds the report in Brain. He does not see Mia's tables until Mia shares them, and he never sees Mia's memory. The app may do nothing for him until he allows it.

**Share something.** Open Tables as Mia, choose the base, press **Share** and add Ben. It appears for him at once. Take him off, and it is gone.

**Take back what the app may do.** Choose the name of your organization at the bottom left, then **Your agents**, and revoke the Kit connection. Further calls require authorization again.

**Ask across products.** With a model key, try "Read the Nordvik Marine report in Brain, and put its three main risks on the committee board as sticky notes." Watch the board while it works.

## Where to look in the code

| File | What it shows |
| --- | --- |
| [`server/story.ts`](https://github.com/levanify/agent-kit-demo-app/blob/main/server/story.ts) | Walkthrough steps, checkpoints and read-back checks |
| [`server/reach.ts`](https://github.com/levanify/agent-kit-demo-app/blob/main/server/reach.ts) | How the MCP client discovers and calls qualified tools |
| [`server/app.ts`](https://github.com/levanify/agent-kit-demo-app/blob/main/server/app.ts) | Sign-in and Harness inside your own server |
| [`server/services.ts`](https://github.com/levanify/agent-kit-demo-app/blob/main/server/services.ts) | The settings that each product is started with |
| [`web/Chat.tsx`](https://github.com/levanify/agent-kit-demo-app/blob/main/web/Chat.tsx) | A whole chat, with approvals |
| [`test/integration`](https://github.com/levanify/agent-kit-demo-app/tree/main/test/integration) | Two people, sharing, and taking access back |
