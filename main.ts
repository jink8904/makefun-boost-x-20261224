// A tiny ledger for the posts entered in today's Boost X round.
// It reads POSTS.json sitting next to this file, sanity-checks the
// list, and prints it back numbered so a human can eyeball it.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const ledgerPath = join(here, "POSTS.json");

function fail(reason: string): never {
  console.error(`POSTS.json rejected: ${reason}`);
  process.exit(1);
}

let raw: string;
try {
  raw = readFileSync(ledgerPath, "utf8");
} catch {
  fail("file could not be read");
}

let parsed: unknown;
try {
  parsed = JSON.parse(raw);
} catch {
  fail("contents are not valid JSON");
}

if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
  fail('expected an object shaped like {"posts": [...]}');
}

const posts = (parsed as { posts?: unknown }).posts;
if (!Array.isArray(posts)) {
  fail('"posts" must be an array');
}
if (posts.length < 1 || posts.length > 4) {
  fail(`expected between 1 and 4 posts, found ${posts.length}`);
}

const seen = new Set<string>();
const cleaned: string[] = [];

for (const entry of posts) {
  if (typeof entry !== "string" || entry.trim() === "") {
    fail("every post must be a non-empty string");
  }
  const link = entry.trim();
  let url: URL;
  try {
    url = new URL(link);
  } catch {
    fail(`not a valid URL: ${link}`);
  }
  if (url.protocol !== "https:" && url.protocol !== "http:") {
    fail(`URL must use http or https: ${link}`);
  }
  if (seen.has(link)) {
    fail(`duplicate post: ${link}`);
  }
  seen.add(link);
  cleaned.push(link);
}

console.log("Boost X posts for this round:");
cleaned.forEach((link, index) => {
  console.log(`${index + 1}. ${link}`);
});
console.log(`Progress: ${cleaned.length}/4 posts entered in this round.`);
const slotsLeft = 4 - cleaned.length;
console.log(
  slotsLeft === 0
    ? "Complete: all 4/4 slots are filled, so this round is ready to submit as a full entry."
    : `Slots still open: ${slotsLeft} of 4 — add the next post when it is ready.`,
);
