# Tour of the demo

The tour and the chat of the demo work in the products through [Agent Kit](/integrate/kit), as Claude or Codex would. The tour follows fixed steps, so it needs no model.

## Can we ship tomorrow? {#launch}

[Watch the 56-second film](/#film). Its model follows a script, and all calls to the products are real. The data is made up. The voice and the music were generated.

![The agent’s tool calls and the release checks workbook with the pass-rate formula selected](/workspace.png)

### Try it with your own model

Sign in to the [demo](/start/quick-start) and add a model key under **Your kit**. Paste these two records into a new chat, and ask the agent to put them into Brain.

| Date | Record | Text |
| --- | --- | --- |
| June 8, 2026 | Orbit launch plan | Orbit ships Friday, June 12. Web and Android are approved subject to final tests. |
| June 11, 2026 | Orbit QA report | Web passed 48 of 48 checks. Android passed 41 of 42. Android exports still fail on large projects. Lena Park owns the fix. Kai Chen owns web. |

Start another chat:

> Today is June 11, 2026. Can we ship Orbit tomorrow? Find the launch plan and the latest QA report in Brain. Open both sources, cite their dates and tell me what changed.

Then give it a decision:

> Ship the web app. Hold Android. Create a tracker in Tables with an owner and next step for each platform. Build a QA workbook in Office with formulas for pass rates and blockers. Draft a private launch page in Sites. Ask me before publishing.

The workbook should show 100% for web and 97.6% for Android, with one blocker. Before the site goes online the chat asks you. Look at what it wants to do, then allow or deny it. Your model may take other steps than the film.

## From annual report to investment case

**Take the tour** needs no model key. Halden Capital looks at Nordvik Marine. Both are made up.

![The guided tour and the sample annual report before the analysis](/story.png)

| Step | What happens |
| --- | --- |
| **Access** | You allow the demo to use Agent Kit for one organization |
| **Doc Parser** | The PDF becomes text, with its key figures as a table |
| **Brain** | The report goes where the whole firm can ask about it. A question finds the lenders' limit, and its source |
| **Tables** | The figures become records, beside the tasks of the review |
| **Office** | A model with live formulas is built from the records |
| **Whiteboard** | The tasks become the path to the committee |
| **Sites** | The case becomes a private draft. A person decides whether it goes online |
| **CRM** | A company and a deal are added |
| **Kanban** | A review task links to the evidence. Whoever opens a link needs access to what it points at |
| **Video** | A private review timeline is made |
| **Memory** | If you allow it, it remembers how you like your figures |
| **Harness** | A model answers from Brain and Tables |

Doc Parser, Tables and Office each work out the leverage. If one of them read a number wrong, its step turns red. Steps for products that you left out are skipped.

## Things to try

**Be somebody else.** Open the app in a private window and sign in as Ben, a colleague. The terminal shows his email address and password. He finds the report in Brain. He does not see Mia's tables until she shares them, and he never sees her memory.

**Share something.** Open Tables as Mia, choose the base, press **Share** and add Ben. It appears for him at once. Take him off, and it is gone.

**Take back what the app may do.** Open **Your agents** in Access and remove the demo. Its next call is refused.

**See what agents did.** Open **Agent actions** in Access. It lists each call: who, with which app, in which product, and how it ended.
