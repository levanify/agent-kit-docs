<script setup lang="ts">
/** One piece of work, and three assistants. Each bundle of lines goes the way the work goes. */
const assistants = [
  { name: "Claude", does: "builds the site" },
  { name: "Codex", does: "updates it later" },
  { name: "Your own agent", does: "reads it to answer", reads: true },
];
const ROW = 100;
const LINES = 15;
const bundles = assistants.map((_, row) => {
  const from = ROW * row + ROW / 2;
  const to = ROW * 1.5 + (row - 1) * 34;
  return Array.from({ length: LINES }, (_, line) => {
    const off = line - (LINES - 1) / 2;
    const [start, end] = [(from + off * 2.6).toFixed(1), (to - off * 2.1).toFixed(1)];
    return `M0 ${start}C${46 + off * 1.6} ${start} ${52 - off * 1.6} ${end} 100 ${end}`;
  });
});
</script>

<template>
  <figure class="one-site">
    <div class="picture">
      <ul>
        <li v-for="{ name, does } in assistants" :key="name"><b>{{ name }}</b> {{ does }}</li>
      </ul>
      <svg :viewBox="`0 0 100 ${ROW * 3}`" preserveAspectRatio="none" aria-hidden="true">
        <g v-for="(bundle, row) in bundles" :key="row" :class="{ reads: assistants[row]?.reads }">
          <path v-for="line in bundle" :key="line" :d="line" />
        </g>
      </svg>
      <div class="site">
        <b>Launch plan</b>
        <span>a page in Sites</span>
        <dl>
          <div><dt>Version 1</dt><dd>Claude</dd></div>
          <div><dt>Version 2</dt><dd>Codex</dd></div>
        </dl>
        <p>On your server</p>
      </div>
    </div>
    <figcaption>One site, three assistants, and nothing to export. The same works for tables, files, boards, and tasks.</figcaption>
  </figure>
</template>
