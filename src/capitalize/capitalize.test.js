import { capitalize } from "./capitalize";
test("Uppercase the first letter", () => {
  expect(capitalize("siaka")).toBe("Siaka");
});

test("Capitalize string with space", () => {
  expect(capitalize("i'm a grood developper.")).toEqual(
    "I'm a grood developper."
  );
});

test("Capitalize string alredy capitalized", () => {
  expect(capitalize("A young man.")).toMatch(/^A young man.$/);
});
