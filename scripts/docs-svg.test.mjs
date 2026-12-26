import assert from "node:assert/strict";
import { createRequire } from "node:module";
import test from "node:test";

test("Astro's SVG optimizer applies styles only to matching paths", () => {
  const docs = createRequire(
    new URL("../docs-site/package.json", import.meta.url),
  );
  const { optimize } = createRequire(docs.resolve("astro"))("svgo");
  const { data } = optimize(
    '<svg xmlns="http://www.w3.org/2000/svg"><style>g > path.hot{fill:red}.cold{fill:blue}</style><g><path class="hot" d="M1 1h2v3Z"/><path class="cold" d="M9 9h3v5Z"/></g></svg>',
    { plugins: ["inlineStyles"] },
  );
  assert.match(data, /<path [^>]*d="M1 1h2v3Z"[^>]*style="fill:red"/);
  assert.match(data, /<path [^>]*d="M9 9h3v5Z"[^>]*style="fill:blue"/);
});
