import { reverseString } from "./reverseString";
test("Reverse simple string", () => {
  expect(reverseString("Siaka")).toBe("akaiS");
});

test("Reverse string with space", () => {
  expect(reverseString("The Odin Project:)")).toBe("):tcejorP nidO ehT");
});
