// The seam claim: which packages the shipped code may import, and that it starts
// no process and reads no environment variable. The name ends in `.test.ts`, not
// `_test.ts` like the others, because the org coverage check looks for the seam
// harness only in `*.test.ts` files.

import { assertSeam } from "@bounded-systems/seam-check";

Deno.test("@bounded-systems/drift-gate upholds its seam claim", () => {
  assertSeam({
    root: import.meta.dirname!,
    prod: ["ts-morph", "verbspec", "zod"],
    test: ["@bounded-systems/seam-check", "@std/assert"],
    isTestFile: (file) => /[._]test\.ts$/.test(file),
  });
});
