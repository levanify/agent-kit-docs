<script setup lang="ts">
import { withBase } from "vitepress";
import { ref } from "vue";
import Film from "./Film.vue";
import "./home.css";
import OneSite from "./OneSite.vue";

const prompt = `Set up Agent Kit for me. Read
https://raw.githubusercontent.com/levanify/agent-kit-demo-app/main/SETUP.md
and follow it. Ask me which products I want before you start.
If there is an app in this folder, connect it too,
so that people sign in once for everything.`;
const copied = ref(false);
const copyFailed = ref(false);
async function copy() {
  try {
    await navigator.clipboard.writeText(prompt);
    copyFailed.value = false;
  } catch {
    copyFailed.value = true;
    return;
  }
  copied.value = true;
  setTimeout(() => (copied.value = false), 2000);
}
/** The same signs as in web/icons.tsx of the demo. */
const groups = [
  {
    title: "Work in them",
    about: "People open these in a browser. Agents open the same things through Agent Kit.",
    sdks: [
      {
        id: "tables",
        name: "Tables",
        does: "Records, views, forms and workflows",
        sign: "M4 5.5h16v13H4zM4 10h16M4 14.3h16M10 10v8.5",
      },
      {
        id: "office",
        name: "Office",
        does: "Excel, Word and PowerPoint files",
        sign: "M4.5 19.5h15M7 16V11M12 16V5M17 16V8.5",
      },
      {
        id: "whiteboard",
        name: "Whiteboard",
        does: "Boards to draw on, and diagrams from text",
        sign: "M4 6h6v5H4zM14 13h6v5h-6zM10 8.5h7V13",
      },
      {
        id: "sites",
        name: "Sites",
        does: "Small websites with their own data",
        sign: "M3.5 5h17v14h-17zM3.5 9h17M6.2 7h.01M8.7 7h.01M7 13h5M7 16h8",
      },
      {
        id: "kanban",
        name: "Kanban",
        does: "Projects and tasks on a board",
        sign: "M3 4h18v16H3zM8 4v10M15 4v7",
      },
      {
        id: "crm",
        name: "CRM",
        does: "People, companies, deals and follow-ups",
        sign: "M4 20v-2a8 6 0 0 1 16 0v2M16 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0",
      },
      {
        id: "video",
        name: "Video",
        does: "Short films, cut and commented on together",
        sign: "M3 5h12v14H3zM15 9l6-3v12l-6-3",
      },
    ],
  },
  {
    title: "Ask them",
    about: "They hold what your team knows, and what agents remember about you.",
    sdks: [
      {
        id: "brain",
        name: "Brain",
        does: "What a team knows, answered with sources",
        sign: "M12 5.5a3 3 0 0 0-5.4 1.2A3.2 3.2 0 0 0 5 12a3.4 3.4 0 0 0 2 5.6A2.8 2.8 0 0 0 12 18zm0 0a3 3 0 0 1 5.4 1.2A3.2 3.2 0 0 1 19 12a3.4 3.4 0 0 1-2 5.6 2.8 2.8 0 0 1-5 .4",
      },
      {
        id: "memory",
        name: "Memory",
        does: "What agents remember about each person",
        sign: "M6 4h12v16l-6-4-6 4zM9.5 9h5",
      },
    ],
  },
  {
    title: "Connect everything",
    about: "They bring people, agents and products together.",
    sdks: [
      {
        id: "access",
        name: "Access",
        does: "One sign-in, sharing, and what each agent may do",
        sign: "M12 9a4 4 0 1 0 8 0a4 4 0 1 0-8 0M13 11.7 5 19.5M7.5 17l2.5 2.5M10 14.5l2 2",
      },
      {
        id: "kit",
        name: "Agent Kit",
        does: "One address for agents, for all products",
        sign: "M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6zM13.5 16.5a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
      },
      {
        id: "harness",
        name: "Harness",
        does: "A chat for your own app, with Claude, GPT and Gemini",
        sign: "M4 5h16v11h-8l-4.5 3.8V16H4zM8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01",
      },
    ],
  },
  {
    title: "On their own",
    about:
      "Agents do not reach these through Agent Kit. Doc Parser works for your server, and Mail has no tools for agents.",
    sdks: [
      {
        id: "doc-parser",
        name: "Doc Parser",
        does: "PDFs, scans and Office files, turned into text",
        sign: "M7 3.5h7l4 4v13H7zM14 3.5v4h4M10 12h5M10 15.5h5",
      },
      {
        id: "mail",
        name: "Mail",
        does: "An email client for Gmail and Outlook",
        sign: "M3.5 5.5h17v13h-17zM4 6.5l8 6.3 8-6.3",
      },
    ],
  },
];
/** Kit has no page among the SDKs. */
const pageOf = (id: string) => withBase(id === "kit" ? "/integrate/kit" : `/sdks/${id}`);
</script>

<template>
  <div class="front">
    <section class="inner top">
      <div>
        <h1>Your work should not be locked into one assistant.</h1>
        <p>What you make with one assistant usually stays in its app, where the others cannot work on it. Agent Kit is a set of open-source products that you run yourself: tables, files, boards, sites and more. Claude, Codex, ChatGPT and your own agents all work in them, beside your team.</p>
        <p class="go">
          <a class="main" :href="withBase('/start/set-up')">Set it up with your agent</a>
          <a :href="withBase('/start/quick-start')">Run the demo first</a>
        </p>
      </div>
      <OneSite />
    </section>

    <Film />

    <section class="inner three">
      <div>
        <h3>You own the data</h3>
        <p>What you make is stored on your computer or your server. The company behind a model sees only what is sent to that model.</p>
        <a :href="withBase('/integrate/deploy')">Put it on a server</a>
      </div>
      <div>
        <h3>Change the assistant, keep the work</h3>
        <p>You connect each assistant once, to one address. A conversation stays in the app where it happened. The work does not, so another assistant can go on with it.</p>
        <a :href="withBase('/integrate/kit')">Connect Claude, ChatGPT or Codex</a>
      </div>
      <div>
        <h3>You say what an agent may do</h3>
        <p>An agent opens only what its person can open. That person decides whether it may read, write or publish, and can take it back at any time.</p>
        <a :href="withBase('/integrate/how-it-fits')">How it fits together</a>
      </div>
    </section>

    <section class="inner beside">
      <div>
        <h2>Start with one prompt</h2>
        <p>Give this to Claude Code, Codex, Cursor or another agent that can run commands. It asks which products you want, starts them, and connects your app.</p>
        <p><a :href="withBase('/start/set-up')">What it will ask, and what you need</a></p>
      </div>
      <div class="prompt">
        <div>
          <span>Prompt</span>
          <button type="button" @click="copy" aria-live="polite">{{ copied ? "Copied" : "Copy" }}</button>
        </div>
        <pre tabindex="0" aria-label="Prompt">{{ prompt }}</pre>
        <p v-if="copyFailed" role="status">Your browser did not allow it. Select the text to copy it.</p>
      </div>
    </section>

    <section class="inner">
      <div class="sdks-head">
        <h2>Take the products you need</h2>
        <p>Each one runs alone, and they work together. <a :href="withBase('/start/choose')">Help me choose</a></p>
      </div>
      <div v-for="{ title, about, sdks } in groups" :key="title" class="shelf">
        <div>
          <h3>{{ title }}</h3>
          <p>{{ about }}</p>
        </div>
        <ul>
          <li v-for="{ id, name, does, sign } in sdks" :key="id">
            <a :href="pageOf(id)">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="sign" /></svg>
              <span><b>{{ name }}</b> {{ does }}</span>
            </a>
          </li>
        </ul>
      </div>
      <p class="after">Something is missing? <a :href="withBase('/integrate/your-product')">Make a product of your own</a></p>
    </section>

    <section class="inner beside">
      <div>
        <h2>Check the work as it happens</h2>
        <p>The file is open beside the conversation. Select a cell to see its formula, or change it yourself. Your team can go on with the same file when the conversation is over.</p>
        <p><a :href="withBase('/start/tour')">Take the tour of the demo</a></p>
      </div>
      <img :src="withBase('/workspace.png')" width="2250" height="1380" loading="lazy" alt="The demo: on the left what the agent did, on the right the spreadsheet that it made, open in Office" />
    </section>

    <section class="inner">
      <h2>Where to go next</h2>
      <ul class="paths">
        <li><a :href="withBase('/start/quick-start')">Look at it first</a> The demo has example data and a tour, and needs no AI key.</li>
        <li><a :href="withBase('/integrate/your-app')">Use it from your own app</a> Make, read and change things for the person who is signed in.</li>
        <li><a :href="withBase('/integrate/deploy')">Open it to other people</a> Put it on a server. The software is young, so have a person review the security first.</li>
        <li><a :href="withBase('/integrate/troubleshooting')">Something goes wrong</a> What you see, and what to do about it.</li>
      </ul>
    </section>
  </div>
</template>
