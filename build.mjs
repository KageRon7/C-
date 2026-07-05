// Bundles the React app with esbuild and inlines everything (JS, CSS, fonts)
// into two single-file HTML outputs:
//   dist/index.html    — full standalone document, open directly in a browser
//   dist/artifact.html — body-only fragment for hosts that wrap it in a document
import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const result = await build({
  entryPoints: ["src/main.jsx"],
  bundle: true,
  minify: true,
  format: "iife",
  target: ["es2019"],
  jsx: "automatic",
  define: { "process.env.NODE_ENV": '"production"' },
  write: false,
});

// A literal "</script>" inside the bundle would end the inline script tag early.
const js = result.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
const css = readFileSync("src/fonts.css", "utf8") + readFileSync("src/styles.css", "utf8");

const fragment = `<title>Yegane Natural — Doğal Bakım</title>
<style>
${css}</style>
<div id="root"></div>
<script>
${js}</script>
`;

const standalone = `<!doctype html>
<html lang="tr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${fragment.replace('<div id="root"></div>', '</head>\n<body>\n<div id="root"></div>')}</body>
</html>
`;

mkdirSync("dist", { recursive: true });
writeFileSync("dist/artifact.html", fragment);
writeFileSync("dist/index.html", standalone);
console.log(
  `dist/artifact.html (${(fragment.length / 1024).toFixed(0)} KB), dist/index.html (${(standalone.length / 1024).toFixed(0)} KB)`
);
