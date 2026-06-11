import { expect, test } from "vitest";

import { sum } from "./sum";

// NOTE: This comment block only exists to make this file larger than sum.ts.
// Vitest's BaseSequencer runs larger files first when there is no cache,
// so this guarantees that consumer.test.ts is executed before sum.ts
// inside the single shared worker, which is the condition that triggers the bug.

test("consumer", () => {
  expect(sum(1, 1)).toBe(2);
});
