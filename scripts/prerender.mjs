// Roda depois do "vite build": grava o conteúdo dentro de dist/index.html, para
// que buscadores e navegadores sem JavaScript vejam a página completa.
import fs from "node:fs";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { createServer } from "vite";

const vite = await createServer({ server: { middlewareMode: true, ws: false }, appType: "custom", logLevel: "error" });
const { default: App } = await vite.ssrLoadModule("/src/App.jsx");
const data = await vite.ssrLoadModule("/src/data/siteData.js");
// Sem siteUrl preenchido, usa o endereço de produção que a Vercel informa no build
const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL;
const siteUrl = (data.siteUrl || (vercelHost ? `https://${vercelHost}` : "")).replace(/\/+$/, "");
let html = fs.readFileSync("dist/index.html", "utf8");
html = html.replace('<div id="root"></div>', () => `<div id="root">${renderToString(createElement(App))}</div>`);

if (siteUrl) {
  const tags = `<link rel="canonical" href="${siteUrl}/" /><meta property="og:url" content="${siteUrl}/" /><meta property="og:image" content="${siteUrl}/assets/images/compartilhar.jpg" /><meta property="og:image:width" content="1200" /><meta property="og:image:height" content="630" />`;
  html = html.replace("</head>", `${tags}</head>`);
  fs.writeFileSync("dist/sitemap.xml", `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${siteUrl}/</loc></url></urlset>`);
}
fs.writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\n${siteUrl ? `Sitemap: ${siteUrl}/sitemap.xml\n` : ""}`);
fs.writeFileSync("dist/index.html", html);
await vite.close();
process.exit(0);
