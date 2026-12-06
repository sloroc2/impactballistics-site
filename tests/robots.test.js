import test from "node:test";
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";

test("robots policy allows public pages and excludes API and private route prefixes",()=>{
  const lines=readFileSync(new URL("../robots.txt",import.meta.url),"utf8").trim().split(/\r?\n/);
  assert.deepEqual(lines,[
    "User-agent: *",
    "Allow: /",
    "Disallow: /api/",
    "Disallow: /admin/",
    "Disallow: /private/",
    "Disallow: /account/"
  ]);
});
