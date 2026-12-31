import type { Theme } from "vitepress";
import DefaultTheme from "vitepress/theme-without-fonts";
import "@fontsource-variable/geist";
import FitMap from "./FitMap.vue";
import Home from "./Home.vue";
import "./style.css";

export default {
  extends: DefaultTheme,
  enhanceApp: ({ app }) => {
    app.component("Home", Home);
    app.component("FitMap", FitMap);
  },
} satisfies Theme;
