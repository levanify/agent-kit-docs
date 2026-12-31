<script setup lang="ts">
import { withBase } from "vitepress";
import { ref } from "vue";

const prompt = `Set up Agent Kit for me. Read
https://raw.githubusercontent.com/levanify/agent-kit-demo-app/main/SETUP.md
and follow it. Ask me which products I want before you start.
If there is an app in this folder, connect it too,
so that people sign in once for everything.`;
const copied = ref(false);
const copyFailed = ref(false);
const film = ref<HTMLVideoElement>();
const started = ref(false);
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
/** The same signs as in web/icons.tsx. */
const sdks = [
  [
    "harness",
    "Harness",
    "Claude, GPT and Gemini in one conversation, with approvals",
    "M4 5h16v11h-8l-4.5 3.8V16H4zM8.5 10.5h.01M12 10.5h.01M15.5 10.5h.01",
  ],
  [
    "access",
    "Access",
    "One sign-in, sharing, and what each agent may do",
    "M12 9a4 4 0 1 0 8 0a4 4 0 1 0-8 0M13 11.7 5 19.5M7.5 17l2.5 2.5M10 14.5l2 2",
  ],
  [
    "brain",
    "Brain",
    "What a team knows, answered with sources",
    "M12 5.5a3 3 0 0 0-5.4 1.2A3.2 3.2 0 0 0 5 12a3.4 3.4 0 0 0 2 5.6A2.8 2.8 0 0 0 12 18zm0 0a3 3 0 0 1 5.4 1.2A3.2 3.2 0 0 1 19 12a3.4 3.4 0 0 1-2 5.6 2.8 2.8 0 0 1-5 .4",
  ],
  ["memory", "Memory", "What agents remember about each person", "M6 4h12v16l-6-4-6 4zM9.5 9h5"],
  [
    "tables",
    "Tables",
    "Records, views, forms and workflows",
    "M4 5.5h16v13H4zM4 10h16M4 14.3h16M10 10v8.5",
  ],
  [
    "office",
    "Office",
    "Excel, Word and PowerPoint files, edited together",
    "M4.5 19.5h15M7 16V11M12 16V5M17 16V8.5",
  ],
  [
    "whiteboard",
    "Whiteboard",
    "Boards to draw on, and diagrams from text",
    "M4 6h6v5H4zM14 13h6v5h-6zM10 8.5h7V13",
  ],
  [
    "sites",
    "Sites",
    "Small websites with their own data",
    "M3.5 5h17v14h-17zM3.5 9h17M6.2 7h.01M8.7 7h.01M7 13h5M7 16h8",
  ],
  [
    "doc-parser",
    "Doc Parser",
    "PDFs, scans and Office files, turned into text",
    "M7 3.5h7l4 4v13H7zM14 3.5v4h4M10 12h5M10 15.5h5",
  ],
  ["kanban", "Kanban", "Projects and tasks on a board", "M3 4h18v16H3zM8 4v10M15 4v7"],
  [
    "crm",
    "CRM",
    "People, companies, deals and follow-ups",
    "M4 20v-2a8 6 0 0 1 16 0v2M16 7a4 4 0 1 1-8 0a4 4 0 1 1 8 0",
  ],
  [
    "video",
    "Video",
    "Short films, cut and commented on together",
    "M3 5h12v14H3zM15 9l6-3v12l-6-3",
  ],
];
const lines = Array.from({ length: 18 }, (_, at) => {
  const y = (x: number) =>
    250 -
    x * 0.09 -
    at * 7 +
    Math.sin(x / 170 + at * 0.16) * (34 - at) +
    Math.sin(x / 61 + at * 0.3) * 9;
  return Array.from(
    { length: 81 },
    (_, step) => `${step ? "L" : "M"}${step * 18} ${y(step * 18).toFixed(1)}`,
  ).join("");
});
</script>

<template>
  <div class="front">
    <section class="top">
      <svg class="lines" viewBox="0 0 1440 300" preserveAspectRatio="none" aria-hidden="true">
        <path v-for="line in lines" :key="line" :d="line" />
      </svg>
      <div class="inner">
        <div class="intro">
          <div class="kicker">Agent Kit &nbsp; / &nbsp; Open source</div>
          <h1>Give your agents a workspace.</h1>
          <p>Let agents check sources, edit spreadsheets and publish pages alongside your team. Choose the products you need and run them on your servers.</p>
          <p class="go">
            <a class="main" :href="withBase('/start/quick-start')">Run the demo &nbsp; →</a>
            <a :href="withBase('/start/choose')">Choose your products</a>
          </p>
        </div>
        <div class="cinema" id="film">
          <div class="film">
            <video
              ref="film" :src="withBase('/film.mp4?v=011')" :poster="withBase('/film.jpg?v=011')" :controls="started" preload="none" playsinline
              width="1920" height="1080" aria-label="Can we ship tomorrow? A product launch with Agent Kit" @play="started = true">
              <track kind="captions" label="English" srclang="en" :src="withBase('/launch.vtt')" default />
            </video>
            <button v-if="!started" type="button" @click="film?.play()" aria-label="Play the 56-second launch demo">
              <span>▶ &nbsp; Watch the demo &nbsp; 0:56</span>
            </button>
          </div>
          <div class="film-note">
            <span>Scripted model · Live SDK calls</span>
            <a :href="withBase('/start/tour#launch')">Try this workflow ↗</a>
          </div>
        </div>
      </div>
    </section>
    <section class="inner install">
      <div>
        <div class="kicker">Quick start</div>
        <h2>Start with one prompt</h2>
        <p>Paste this into your coding agent. It will ask which products to install and connect them to your app.</p>
        <a :href="withBase('/start/set-up')">See setup options →</a>
      </div>
      <div class="prompt">
        <p>Setup prompt
          <button type="button" @click="copy" aria-live="polite">{{ copied ? "Copied ✓" : "Copy prompt" }}</button>
        </p>
        <pre tabindex="0">{{ prompt }}</pre>
        <p v-if="copyFailed" role="status">Select the text above to copy it manually.</p>
      </div>
    </section>
    <section class="inner">
      <div class="kicker">SDK library</div>
      <h2>Pick the parts you need</h2>
      <p><a :href="withBase('/sdks/')">All SDKs</a> &nbsp; <a :href="withBase('/integrate/your-product')">Make one of your own</a></p>
      <ul class="sdks">
        <li v-for="[id, name, does, sign] in sdks" :key="id">
          <a :href="withBase(`/sdks/${id}`)">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path :d="sign" /></svg>
            <span><b>{{ name }}</b>{{ does }}</span>
          </a>
        </li>
      </ul>
    </section>

    <section class="inner beside">
      <div>
        <h2>Check the work as it happens</h2>
        <p>
          Select a cell to inspect the formula behind a pass rate, or open a task to change its owner. Your team can keep editing the same files after the conversation ends.
        </p>
        <p><a :href="withBase('/start/tour')">Take the tour</a></p>
      </div>
      <img :src="withBase('/workspace.png')" width="2250" height="1380" loading="lazy" alt="Orbit QA spreadsheet open in Office beside the agent’s tool calls" />
    </section>

    <section class="inner three">
      <div>
        <h3>Bring your own models</h3>
        <p>Claude, GPT and Gemini each run in their own lab's program. Change between them in the middle of a chat.</p>
        <a :href="withBase('/integrate/chat')">Add a chat</a>
      </div>
      <div>
        <h3>Connect your agents once</h3>
        <p>Claude, ChatGPT and Codex reach every product through one address. They never see more than the person they work for, and you can take it back.</p>
        <a :href="withBase('/integrate/kit')">One address for agents</a>
      </div>
      <div>
        <h3>Keep the data with you</h3>
        <p>Everything runs on your computer or your servers. A model sees only what you and your agents send it.</p>
        <a :href="withBase('/integrate/deploy')">Put it on a server</a>
      </div>
    </section>
  </div>
</template>
