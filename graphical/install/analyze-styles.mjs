// App-owned style analysis for the Graphical import. Run from the app root:
//   node graphical/install/analyze-styles.mjs
import { analyzeAppStyles } from "@graphical/editor/analyze-styles";
import { writeFile } from "node:fs/promises";

const inventory = await analyzeAppStyles({
  root: process.cwd(),
  roots: ["src"],
  appName: "Erik Drouhard",
  variables: {},
  classify() {
    return {};
  },
});
await writeFile(
  new URL("./style-inventory.json", import.meta.url),
  JSON.stringify(inventory),
);
