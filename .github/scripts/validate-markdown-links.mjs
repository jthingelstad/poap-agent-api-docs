import { existsSync } from "node:fs";
import { glob, readFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repoRoot = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const markdownLinkPattern = /(?<!!)\[[^\]]+\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
const failures = [];
let checked = 0;

for await (const file of glob("**/*.md", { cwd: repoRoot, exclude: [".git/**"] })) {
  checked += 1;
  const text = await readFile(resolve(repoRoot, file), "utf8");

  for (const match of text.matchAll(markdownLinkPattern)) {
    const rawHref = match[1];
    const hrefWithoutAnchor = rawHref.split("#", 1)[0];
    if (hrefWithoutAnchor === "" || /^[a-z][a-z0-9+.-]*:/i.test(hrefWithoutAnchor)) {
      continue;
    }
    if (hrefWithoutAnchor.startsWith("/")) {
      failures.push(`${file}: absolute internal link is not portable: ${rawHref}`);
      continue;
    }

    const target = resolve(repoRoot, dirname(file), decodeURIComponent(hrefWithoutAnchor));
    if (!existsSync(target)) {
      failures.push(`${file}: missing internal link target: ${rawHref}`);
    }
  }
}

if (failures.length > 0) {
  failures.forEach((failure) => console.error(failure));
  process.exit(1);
}

console.log(`Validated internal links in ${checked} Markdown files.`);
