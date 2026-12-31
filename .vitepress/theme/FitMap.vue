<script setup lang="ts">
/** The picture in "How it fits together". Boxes and not an SVG, so that its text stays readable on a phone. */
defineProps<{ label: string }>();
const products = ["Tables", "Office", "CRM", "Sites", "Brain", "and more, also yours"];
</script>

<template>
  <div class="map" role="img" :aria-label="label">
    <div class="box agents"><b>Claude, ChatGPT, Codex, your own app</b>agents that work for a person</div>
    <div class="box people"><b>People</b>in their browser</div>
    <div class="yours"><span>On your server</span></div>
    <i class="to-kit" /><i class="to-pages" />
    <div class="box kit"><b>Agent Kit</b>one address, no data of its own</div>
    <i class="to-products" />
    <div class="products"><div v-for="name in products" :key="name" class="box"><b>{{ name }}</b></div></div>
    <i class="to-access" />
    <div class="box access"><b>Access</b>people, organizations, products, permits, what agents did</div>
  </div>
</template>
