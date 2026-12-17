// App-owned import input for the Graphical install. Run from the app root:
//   node graphical/install/import.mjs
// Writes graphical/install/import.json for `npx graphical-install`.
import { writeFile } from "node:fs/promises";
import { cssVariablesProfile } from "@graphical/editor/install";

const tokensCss = { path: "src/styles/tokens.css", selector: ":root" };

// Neutral ramps follow the site's own recipe: text mixed into page in sRGB.
// Light: black on white. Dark: white on oklch(.15 0 0) (#0b0b0b).
const mix = (text, page, t) =>
  "#" +
  [0, 1, 2]
    .map((i) => {
      const a = parseInt(text.slice(1 + i * 2, 3 + i * 2), 16);
      const b = parseInt(page.slice(1 + i * 2, 3 + i * 2), 16);
      return Math.round(a * t + b * (1 - t)).toString(16).padStart(2, "0");
    })
    .join("");
// Steps 2, 4 and 8 are the site's --surface (5%), --line (15%) and --text-muted (72%).
const steps = [0, 0.05, 0.1, 0.15, 0.25, 0.45, 0.6, 0.72, 0.86, 1];
const neutrals = (text, page) =>
  Object.fromEntries(steps.map((t, i) => [`neutral-${i + 1}`, mix(text, page, t)]));

// Palette: the site's primary green, then the four case-study accents by
// use. Light uses tone 500, dark tone 200, as the site's accent roles do.
const palette = {
  light: { "color-1": "#346845", "color-2": "#75496f", "color-3": "#465988", "color-4": "#7d4e2c", "color-5": "#086675" },
  dark: { "color-1": "#abc6b2", "color-2": "#ceb5ca", "color-3": "#b2bed8", "color-4": "#d3b8a6", "color-5": "#a1c5cd" },
};
const statuses = { success: "#76ef6b", warning: "#ffa344", error: "#ff5263" };

const serif = '"Newsreader Variable", "Newsreader", Georgia, "Times New Roman", serif';
const mono =
  '"JetBrains Mono Variable", "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';
const weights = { regular: 400, medium: 500, heavy: 700 };

const document = {
  theme: {
    colors: {
      light: { ...palette.light, ...neutrals("#000000", "#ffffff"), ...statuses },
      dark: { ...palette.dark, ...neutrals("#ffffff", "#0b0b0b"), ...statuses },
    },
    fonts: {
      body: { family: serif, weights },
      display: { family: serif, weights },
      data: { family: mono, weights },
    },
    spacing: { zero: 0, xxs: 12, xs: 16, s: 20, m: 36, l: 54, xl: 72, xxl: 112 },
    radius: { zero: 0, xs: 2, s: 4, m: 8, l: 12, xl: 16, full: 9999 },
    border: { none: 0, s: 1, m: 1, l: 2 },
    animation: {
      duration: 150,
      easing: [0, 0, 0.58, 1],
      large: { duration: 450, easing: [0, 0, 0.58, 1] },
      popupScale: 1,
      pressDistance: 0,
    },
  },
};

const px = (variable, token) => ({ variable, token, format: "px", defined: tokensCss });

const roleMap = cssVariablesProfile({
  modes: { kind: "attribute", attribute: "data-theme", dark: "dark", light: "light" },
  tokens: [
    // Theme roles. The derived recipes (--text-muted, --line, --surface,
    // --primary-hover, --accent-soft) stay fixed: they re-mix inside dark
    // panels and case-study subtrees from these roles.
    { variable: "--page-site", token: "neutral-1", defined: tokensCss },
    // Faces.
    { variable: "--font-primary", token: "font.body", defined: tokensCss },
    { variable: "--font-mono", token: "font.data", defined: tokensCss },
    // One spacing scale, seven steps.
    px("--space-1", "space.xxs"),
    px("--space-2", "space.xs"),
    px("--space-3", "space.s"),
    px("--space-4", "space.m"),
    px("--space-5", "space.l"),
    px("--space-6", "space.xl"),
    px("--space-7", "space.xxl"),
    // Strokes and focus.
    px("--border-width", "border.s"),
    px("--focus-width", "focus.width"),
  ],
});
roleMap.appearance = {
  initial: { navigation: "blended", grouping: "spacing", surface: "flat" },
  navigation: { selector: ".site-nav" },
};
// --text, --primary, --duration and --duration-slow alias Graphical's
// --neutral-10, --color-1 and motion durations in tokens.css, but stay out
// of the role map: @graphical/editor 1.0.4 rewrites, and in development
// overrides with !important, every rule that sets a mapped variable,
// including the dark panels' local --text, the case accents' local
// --primary and the reduced-motion zeros. Map them again once fixed.
roleMap.fixed = [
  "--text", "--primary", "--duration", "--duration-slow",
  "--page-dark", "--text-dark", "--neutral-100", "--neutral-900", "--neutral-1000",
  "--text-muted", "--line", "--surface", "--primary-hover", "--accent", "--accent-soft",
  "--track-caps",
  "--display-1", "--display-2", "--display-2-mobile", "--display-3", "--body", "--body-small",
  "--type-meta",
];

const source = {
  light: {
    "--page-site": "oklch(1 0 0)",
    "--text": "oklch(0 0 0)",
    "--primary": "oklch(.47 .08 153)",
    "--font-primary": serif,
    "--font-mono": mono,
    "--space-1": "12px", "--space-2": "16px", "--space-3": "20px", "--space-4": "36px",
    "--space-5": "54px", "--space-6": "72px", "--space-7": "112px",
    "--border-width": "1px", "--focus-width": "2px",
    "--duration": "150ms", "--duration-slow": "450ms",
  },
  dark: {
    "--page-site": "oklch(.15 0 0)",
    "--text": "oklch(1 0 0)",
    "--primary": "oklch(.8 .04 153)",
  },
};

await writeFile(
  new URL("./import.json", import.meta.url),
  `${JSON.stringify({ document, roleMap, source }, null, 2)}\n`,
);
