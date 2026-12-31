/**
 * Asks every other website that a page links to whether the address still works. Slow, and others can be
 * down, so it runs at night: pnpm links
 */
import { fillVersions } from "../.vitepress/sdks.ts";
import { read, written } from "../tests/site.ts";

/** Addresses of examples, and of the reader's own computer. */
const MADE_UP =
  /^https?:\/\/(localhost|127\.0\.0\.1|[^/]*example\.com|[^/]*example-sites\.com)([:/]|$)/;

const found = new Map<string, string>();
for (const page of written)
  for (const [link] of fillVersions(read(page)).matchAll(/https?:\/\/[^\s)"'`<>\]\\|]+/g)) {
    const url = (link.split("#")[0] ?? link).replace(/[.,:]$/, "");
    // With `$` or `…` it is a pattern.
    if (!MADE_UP.test(url) && !/[$…{]/.test(url)) found.set(url, page);
  }

async function problem(url: string): Promise<string | undefined> {
  for (let left = 2; ; left--) {
    const answer = await fetch(url, { signal: AbortSignal.timeout(20_000) }).then(
      async (response) => {
        await response.body?.cancel();
        // Some sites refuse programs, or ask them to come back later. The address is still right.
        return [401, 403, 429].includes(response.status) || response.ok
          ? undefined
          : `answered ${response.status}`;
      },
      (error: Error) => `did not answer: ${error.message}`,
    );
    if (!answer || !left) return answer;
    await new Promise((done) => setTimeout(done, 3000));
  }
}

const waiting = [...found];
const dead: string[] = [];
async function ask(): Promise<void> {
  for (let next = waiting.pop(); next; next = waiting.pop()) {
    const [url, page] = next;
    const what = await problem(url);
    if (what) dead.push(`${page}: ${url} ${what}`);
  }
}
await Promise.all(Array.from({ length: 8 }, ask));
console.log(`Asked for ${found.size} addresses.`);
for (const line of dead.sort()) console.error(line);
if (dead.length) process.exitCode = 1;
