#!/usr/bin/env node
/**
 * Static checks for the published Jinn site. Run before every push to gh-pages.
 *
 * Fails on missing files, broken local asset references, leftover "Jinn Studio"
 * branding, a missing Google Limited Use sentence, or a landing page that no
 * longer defaults to English. Reports Search Console verification files without
 * modifying them.
 */
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const errors = [];
const notes = [];
const read = (file) => readFileSync(join(root, file), "utf8");

const requiredFiles = [
  "index.html",
  "privacy.html",
  "terms.html",
  "styles.css",
  "site.js",
  ".nojekyll",
  "robots.txt",
  "sitemap.xml",
  "assets/owl.webp",
  "assets/favicon.png",
  "assets/apple-touch-icon.png",
  "assets/og-card.png",
  "assets/screenshots/conversation.png",
  "assets/screenshots/inbox.png",
  "assets/screenshots/goals.png",
  "assets/screenshots/partners.png",
];
for (const file of requiredFiles) {
  if (!existsSync(join(root, file))) errors.push(`missing required file: ${file}`);
}

const pages = ["index.html", "privacy.html", "terms.html"];
const html = Object.fromEntries(pages.map((page) => [page, read(page)]));

const forbiddenBrand = /jinn\s*studio|jinnstudio/iu;
for (const file of [...pages, "styles.css", "site.js"]) {
  if (forbiddenBrand.test(read(file))) errors.push(`forbidden old branding in ${file}`);
}

const limitedUse =
  "Jinn's use and transfer to any other app of information received from Google APIs will adhere to the Google API Services User Data Policy, including the Limited Use requirements.";
if (!html["privacy.html"].includes(limitedUse)) {
  errors.push("privacy.html is missing the exact Google API Limited Use sentence");
}

if (!/<html lang="en">/u.test(html["index.html"])) {
  errors.push("index.html does not declare English as its default language");
}
if (!/<html lang="en">/u.test(html["privacy.html"]) || !/<html lang="en">/u.test(html["terms.html"])) {
  errors.push("legal pages must be English (lang=\"en\")");
}

const siteJs = read("site.js");
if (/navigator\.language/iu.test(siteJs)) {
  errors.push("site.js still auto-detects the browser language; English must be the default");
}
if (!/saved === "zh" \? "zh" : "en"/u.test(siteJs)) {
  errors.push("site.js no longer contains the English-default language selection");
}

for (const page of pages) {
  if (!/<a[^>]+href="mailto:/iu.test(html[page])) errors.push(`${page} has no contact email link`);
}

if (!html["index.html"].includes('href="./privacy.html"') || !html["index.html"].includes('href="./terms.html"')) {
  errors.push("index.html footer is missing prominent privacy.html / terms.html links");
}
if (!html["index.html"].includes('id="limited-use"') && !html["privacy.html"].includes('id="limited-use"')) {
  errors.push("the Google API Limited Use section is missing");
}

const localReference = /\b(?:src|href)="([^"]+)"/giu;
for (const page of pages) {
  for (const match of html[page].matchAll(localReference)) {
    const reference = match[1];
    if (/^(?:https?:|mailto:|#|\/\/|data:)/iu.test(reference)) continue;
    const path = reference.split("#")[0].split("?")[0];
    if (!path) continue;
    const target = resolve(root, path);
    if (!existsSync(target)) errors.push(`${page} references a missing local file: ${reference}`);
  }
}

if (/jinn-(?:conversation|agents|plan)\.webp/iu.test(html["index.html"])) {
  errors.push("index.html still references the retired test-build screenshots");
}

const verificationFiles = readdirSync(root).filter((name) => /^google.*\.html$/iu.test(name));
if (verificationFiles.length > 0) {
  notes.push(`Search Console verification file(s) present: ${verificationFiles.join(", ")}`);
} else {
  notes.push("No google*.html verification file yet. Add it at the repository root before verifying Search Console.");
}

for (const note of notes) console.log(`• ${note}`);
if (errors.length > 0) {
  for (const error of errors) console.error(`✗ ${error}`);
  console.error(`\nSite check failed with ${errors.length} error(s).`);
  process.exit(1);
}
console.log(`\n✓ Site check passed: ${pages.length} pages, ${requiredFiles.length} required files, no old branding, Limited Use sentence present.`);
