# Tour the demo

New here? [Watch the 3-minute film](/#film) first. It shows why a company would want this.

Both the guided tour and the built-in chat talk to the products through [Agent Kit](/integrate/kit), just as Claude or Codex would. The tour runs a fixed sequence of steps, so you don't need an AI model key to try it.

## Can we ship tomorrow? {#launch}

An agent checks a launch plan, updates the tracker, and publishes a page for the team. In the tour the model follows a script, while every call to the products is live. All data is fictional.

![The agent's tool calls alongside the release checks workbook with the pass-rate formula selected](/workspace.png)

### Try it with your own model

Sign in to the [demo](/start/quick-start) and add a model key under **Your kit**. Paste these two records into a new chat and ask the agent to save them to Brain:

| Date | Record | Text |
| --- | --- | --- |
| June 8, 2026 | Orbit launch plan | Orbit ships Friday, June 12. Web and Android are approved subject to final tests. |
| June 11, 2026 | Orbit QA report | Web passed 48 of 48 checks. Android passed 41 of 42. Android exports still fail on large projects. Lena Park owns the fix. Kai Chen owns web. |

Then start a new chat and ask:

> Today is June 11, 2026. Can we ship Orbit tomorrow? Find the launch plan and the latest QA report in Brain. Open both sources, cite their dates and tell me what changed.

Follow up with a decision:

> Ship the web app. Hold Android. Create a tracker in Tables with an owner and next step for each platform. Build a QA workbook in Office with formulas for pass rates and blockers. Draft a private launch page in Sites. Ask me before publishing.

The workbook should show 100% for web and 97.6% for Android, with one blocker. Before publishing the site, the chat pauses to ask for your approval—inspect what it wants to do, then allow or deny it. Your model may take slightly different steps than the video.

## From annual report to investment case

**Take the tour** works without a model key. In this scenario, Halden Capital evaluates Nordvik Marine (both fictional).

![The guided tour alongside the sample annual report before running the analysis](/story.png)

| Step | What happens |
| --- | --- |
| **Access** | You approve the demo to use Agent Kit for one organization |
| **Doc Parser** | Extracts text from the PDF and pulls its key figures into a table |
| **Brain** | Indexes the report so the firm can query it, then finds the lenders' covenant limit with its source |
| **Tables** | Turns the figures into structured records alongside review tasks |
| **Office** | Builds a financial model with live formulas from those records |
| **Whiteboard** | Maps the review tasks into a timeline to committee |
| **Sites** | Drafts the investment case as a private page—a person decides whether to publish it |
| **CRM** | Creates the company and deal records |
| **Kanban** | Adds a review task linked to the supporting evidence (anyone opening a link must have access to the target item) |
| **Video** | Generates a private review timeline |
| **Memory** | If enabled, remembers how you prefer figures formatted |
| **Harness** | Uses a model to answer questions across Brain and Tables |

Doc Parser, Tables, and Office each calculate leverage independently. If any of them misreads a number, that step turns red. Steps for products you didn't install are skipped.

## Things to try next

**Switch users.** Open the demo in a private browser window and sign in as Ben, a colleague (his email and password are printed in the terminal). He can find the report in Brain, but he can't see Mia's tables until she shares them—and he can never see her Memory.

**Share a base.** Open Tables as Mia, select the base, click **Share**, and add Ben. It appears in his workspace immediately. Remove him, and his access disappears just as fast.

**Revoke an app.** Open **Your agents** in Access and remove the demo. Its next request is rejected immediately.

**Inspect the audit log.** Open **Agent actions** in Access to see every call: who triggered it, which app made it, which product handled it, and whether it succeeded.
