import { calc } from "./calculator";

//addition tests
test("add two positives numb", () => {
  expect(calc.add(4, 5)).toEqual(9);
});

test("add two negatives numb", () => {
  expect(calc.add(-4, -5)).toEqual(-9);
});

test("add two floating numb", () => {
  expect(calc.add(1.2, 2.8)).toBeCloseTo(4);
});
//subtract tests
test("subtract two positives numb", () => {
  expect(calc.subtract(4, 5)).toEqual(-1);
});

test("subtract two negatives numb", () => {
  expect(calc.subtract(-4, -5)).toEqual(1);
});

//devision test
test("Divide an integer by itself", () => {
  expect(calc.divide(5, 5)).toEqual(1);
});

test("Divide an integer with negative numb", () => {
  expect(calc.divide(4, -2)).toEqual(-2);
});

test("Divide an odd num by even numb", () => {
  expect(calc.divide(5, 2)).toBeCloseTo(2.5);
});

//multiplication test
test("Multiply two integer", () => {
  expect(calc.multiply(5, 5)).toEqual(25);
});

test("Multiply two negatives numb", () => {
  expect(calc.multiply(-3, -2)).toEqual(6);
});

test("Multiply an integer with float", () => {
  expect(calc.multiply(2, 0.33)).toBeCloseTo(0.66);
});
