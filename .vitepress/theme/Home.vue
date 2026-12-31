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
/** The same icons as in web/icons.tsx of the demo. */
const groups = [
  {
    title: "Workspace products",
    about: "People open these in a browser. Agents work on the exact same items through Agent Kit.",
    sdks: [
      {
        id: "tables",
        name: "Tables",
        does: "Records, views, forms, and workflows",
        sign: "M4 5.5h16v13H4zM4 10h16M4 14.3h16M10 10v8.5",
      },
      {
        id: "office",
        name: "Office",
        does: "Excel, Word, and PowerPoint files",
        sign: "M4.5 19.5h15M7 16V11M12 16V5M17 16V8.5",
      },
      {
        id: "whiteboard",
        name: "Whiteboard",
        does: "Collaborative canvases and diagrams from text",
        sign: "M4 6h6v5H4zM14 13h6v5h-6zM10 8.5h7V13",
      },
      {
        id: "sites",
        name: "Sites",
        does: "Lightweight websites with their own data",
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
        does: "Contacts, companies, deals, and follow-ups",
        sign: "M4 20v-2a8 6 0 0 1 16 0v2M16 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0",
      },
      {
        id: "video",
        name: "Video",
        does: "Short videos, edited and reviewed together",
        sign: "M3 5h12v14H3zM15 9l6-3v12l-6-3",
      },
    ],
  },
  {
    title: "Knowledge and memory",
    about: "Shared team knowledge with sources, plus personal memory across your tools.",
    sdks: [
      {
        id: "brain",
        name: "Brain",
        does: "Your team's shared knowledge, answered with sources",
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
    title: "Platform and chat",
    about: "The plumbing that connects people, assistants, and products.",
    sdks: [
      {
        id: "access",
        name: "Access",
        does: "Single sign-in, sharing, and agent permissions",
        sign: "M12 9a4 4 0 1 0 8 0a4 4 0 1 0-8 0M13 11.7 5 19.5M7.5 17l2.5 2.5M10 14.5l2 2",
      },
      {
        id: "kit",
        name: "Agent Kit",
        does: "One MCP address for every product",
        sign: "M4.5 4.5h6v6h-6zM13.5 4.5h6v6h-6zM4.5 13.5h6v6h-6zM13.5 16.5a3 3 0 1 0 6 0a3 3 0 1 0-6 0",
      },
      {
        id: "harness",
        name: "Harness",
        does: "Embedded chat for your app with Claude, GPT, and Gemini",
        sign: "M4 5h16v11h-8l-4.5 3.8V16H4zM8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01",
      },
    ],
  },
  {
    title: "Standalone tools",
    about:
      "Not connected through Agent Kit. Doc Parser runs as a backend service, and Mail has no agent access.",
    sdks: [
      {
        id: "doc-parser",
        name: "Doc Parser",
        does: "Extract clean text from PDFs, scans, and Office files",
        sign: "M7 3.5h7l4 4v13H7zM14 3.5v4h4M10 12h5M10 15.5h5",
      },
      {
        id: "mail",
        name: "Mail",
        does: "Self-hosted email client for Gmail and Outlook",
        sign: "M3.5 5.5h17v13h-17zM4 6.5l8 6.3 8-6.3",
      },
    ],
  },
];
/** Kit is documented under /integrate/kit rather than /sdks/. */
const pageOf = (id: string) => withBase(id === "kit" ? "/integrate/kit" : `/sdks/${id}`);
</script>

<template>
  <div class="front">
    <section class="inner top">
      <div>
        <h1>Your work shouldn't be locked inside one assistant.</h1>
        <p>What you create in one AI assistant usually stays trapped in its app, out of reach for every other tool. Agent Kit is a suite of open-source, self-hosted products—tables, spreadsheets, boards, sites, and more—where Claude, Codex, ChatGPT, and your own agents work right alongside your team.</p>
        <p class="go">
          <a class="main" :href="withBase('/start/set-up')">Set up with an agent</a>
          <a :href="withBase('/start/quick-start')">Run the demo first</a>
        </p>
      </div>
      <OneSite />
    </section>

    <Film />

    <section class="inner three">
      <div>
        <h3>You own the data</h3>
        <p>Everything lives on your laptop or your own servers. A model provider only sees what you and your agents choose to send it.</p>
        <a :href="withBase('/integrate/deploy')">Deploy to a server</a>
      </div>
      <div>
        <h3>Switch assistants, keep the work</h3>
        <p>Connect each assistant once to a single address. Conversations stay in the chat app, while the actual work stays in your products so any assistant can continue it.</p>
        <a :href="withBase('/integrate/kit')">Connect Claude, ChatGPT, or Codex</a>
      </div>
      <div>
        <h3>You control what agents can do</h3>
        <p>An agent can only open what you can open. You choose whether it can read, write, or publish—and you can revoke access anytime.</p>
        <a :href="withBase('/integrate/how-it-fits')">How it fits together</a>
      </div>
    </section>

    <section class="inner beside">
      <div>
        <h2>Start with one prompt</h2>
        <p>Paste this into Claude Code, Codex, Cursor, or any coding agent that can run commands. It asks which products you want, starts them, and wires up your app.</p>
        <p><a :href="withBase('/start/set-up')">See what it asks and what you need</a></p>
      </div>
      <div class="prompt">
        <div>
          <span>Prompt</span>
          <button type="button" @click="copy" aria-live="polite">{{ copied ? "Copied" : "Copy" }}</button>
        </div>
        <pre tabindex="0" aria-label="Prompt">{{ prompt }}</pre>
        <p v-if="copyFailed" role="status">Your browser blocked clipboard access. Select the text above to copy it manually.</p>
      </div>
    </section>

    <section class="inner">
      <div class="sdks-head">
        <h2>Pick the products you need</h2>
        <p>Every product runs standalone, and they fit together when you want more. <a :href="withBase('/start/choose')">Help me choose</a></p>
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
      <p class="after">Need something custom? <a :href="withBase('/integrate/your-product')">Build your own product</a></p>
    </section>

    <section class="inner beside">
      <div>
        <h2>Check the work as it happens</h2>
        <p>Files stay open right beside the conversation. Click a cell to inspect its formula or edit it yourself—your team can keep working on the same file long after the chat ends.</p>
        <p><a :href="withBase('/start/tour')">Tour the demo</a></p>
      </div>
      <img :src="withBase('/workspace.png')" width="2250" height="1380" loading="lazy" alt="The demo showing the agent's tool calls on the left and the Office spreadsheet it created on the right" />
    </section>

    <section class="inner">
      <h2>Where to go next</h2>
      <ul class="paths">
        <li><a :href="withBase('/start/quick-start')">Try the demo first</a> Explore sample data and a guided tour with no AI key required.</li>
        <li><a :href="withBase('/integrate/your-app')">Call products from your app</a> Create, read, and edit items on behalf of the signed-in user.</li>
        <li><a :href="withBase('/integrate/deploy')">Deploy for your team</a> Host on your own server. The software is still early, so review the security setup first.</li>
        <li><a :href="withBase('/integrate/troubleshooting')">Troubleshooting</a> Common issues and how to fix them.</li>
      </ul>
    </section>
  </div>
</template>
