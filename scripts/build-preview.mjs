import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import { build, normalizePath } from "vite";
import vue from "@vitejs/plugin-vue";

const root = fileURLToPath(new URL("../", import.meta.url));
const entry = normalizePath(
  fileURLToPath(new URL("./preview-entry.js", import.meta.url)),
);

// Bundle the actual theme as one browser file, including Vue and the theme CSS.
const result = await build({
  root,
  configFile: false,
  mode: "production",
  define: { "process.env.NODE_ENV": JSON.stringify("production") },
  plugins: [
    vue(),
    {
      name: "standalone-preview",
      enforce: "pre",
      resolveId(id) {
        if (id === "vitepress") return "\0vitepress";
      },
      load(id) {
        if (id === "\0vitepress") {
          return "export const useData = () => ({ page: { isNotFound: false } })";
        }
      },
    },
  ],
  build: {
    write: false,
    lib: { entry, formats: ["iife"], name: "FuelPreview" },
    cssCodeSplit: false,
    sourcemap: false,
  },
});

const output = (Array.isArray(result) ? result : [result]).flatMap(
  (build) => build.output,
);
const script = output.find((file) => file.type === "chunk" && file.isEntry);
const css = output
  .filter((file) => file.type === "asset" && file.fileName.endsWith(".css"))
  .map((file) => file.source)
  .join("\n");
if (!script) throw new Error("The preview build produced no entry script.");

const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>FUEL — Student Brand Concept</title>
  <style>${css}</style>
</head>
<body>
  <div id="app"></div>
  <script>${script.code.replace(/<\/script/gi, "<\\/script")}</script>
</body>
</html>
`;
await writeFile(new URL("../FUEL-preview.html", import.meta.url), html);
console.log("Generated FUEL-preview.html from the current theme.");
