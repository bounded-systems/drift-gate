import { assertEquals, assertStringIncludes } from "@std/assert";
import { checkDescriptor } from "./descriptor.ts";

Deno.test("checkDescriptor: no trellis.json is skipped", async () => {
  const root = await Deno.makeTempDir();
  const r = await checkDescriptor({ root });
  assertEquals([r.ok, r.skipped], [true, true]);
});

Deno.test("checkDescriptor: a trellis.json without proof claims is skipped", async () => {
  const root = await Deno.makeTempDir();
  await Deno.writeTextFile(`${root}/trellis.json`, `{ "node": "example" }`);
  const r = await checkDescriptor({ root });
  assertEquals([r.ok, r.skipped], [true, true]);
});

Deno.test("checkDescriptor: a trellis.json that does not parse fails", async () => {
  const root = await Deno.makeTempDir();
  await Deno.writeTextFile(`${root}/trellis.json`, `{ "descriptor": {`);
  const r = await checkDescriptor({ root });
  assertEquals([r.ok, Boolean(r.skipped)], [false, false]);
  assertStringIncludes(r.failures[0], "trellis.json");
});

Deno.test("checkDescriptor: a trellis.json that cannot be read fails", async () => {
  const root = await Deno.makeTempDir();
  await Deno.mkdir(`${root}/trellis.json`);
  const r = await checkDescriptor({ root });
  assertEquals([r.ok, Boolean(r.skipped)], [false, false]);
  assertStringIncludes(r.failures[0], "trellis.json");
});
