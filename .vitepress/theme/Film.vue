<script setup lang="ts">
import { withBase } from "vitepress";
import { computed, nextTick, ref } from "vue";
import { clock, film } from "./film.ts";

const video = ref<HTMLVideoElement>();
const started = ref(false);
const now = ref(0);
const file = (path: string) => withBase(`${path}?v=${film.version}`);
const current = computed(() => film.chapters.findLastIndex(({ at }) => at <= now.value + 0.05));

function play(at?: number) {
  if (!video.value) return;
  if (at !== undefined) video.value.currentTime = at;
  // A browser may refuse, for example to save data. The controls are there then.
  video.value.play().catch(() => (started.value = true));
}
/** The list stands below the film, so on a small screen the film may be out of sight. */
function jump(at: number) {
  play(at);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  video.value?.parentElement?.scrollIntoView({
    block: "nearest",
    behavior: calm ? "auto" : "smooth",
  });
}
/** The button goes away, so the keyboard goes on with the controls of the film. */
async function start() {
  play();
  started.value = true;
  await nextTick();
  video.value?.focus({ preventScroll: true });
}
</script>

<template>
  <section class="inner film" id="film">
    <div class="film-head">
      <h2>{{ film.title }}</h2>
      <p>{{ film.about }}</p>
    </div>
    <div class="screen">
      <video
        ref="video" :src="file(film.src)" :poster="file(film.poster)" :controls="started" :tabindex="started ? 0 : -1"
        preload="none" playsinline width="1920" height="1080" :aria-label="film.title"
        @play="started = true" @timeupdate="now = video?.currentTime ?? 0">
        <track kind="captions" label="English" srclang="en" :src="file(film.captions)" default />
      </video>
      <button v-if="!started" type="button" @click="start">
        <span>
          <svg viewBox="0 0 12 14" aria-hidden="true"><path d="M1 1v12l10-6z" /></svg>
          Watch the film <time>{{ clock(film.seconds) }}</time>
        </span>
      </button>
    </div>
    <ol class="chapters" aria-label="Chapters of the film">
      <li v-for="({ at, title }, index) in film.chapters" :key="at">
        <button type="button" :aria-current="started && index === current ? 'true' : undefined" @click="jump(at)">
          <time>{{ clock(at) }}</time> <span>{{ title }}</span>
        </button>
      </li>
    </ol>
    <p class="note">{{ film.note }} <a :href="withBase('/start/tour')">Try it yourself in the demo</a></p>
  </section>
</template>
