export const sum = (a: number, b: number) => a + b;

if (import.meta.vitest) {
  const { test, expect } = import.meta.vitest;

  test("sum", () => {
    expect(sum(1, 2)).toBe(3);
  });
}
