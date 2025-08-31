import { analyzeArray } from './analyseArray';
test('Array of integer', () => {
  const actual = analyzeArray([2, 3, 5, 10]);
  const expected = { average: 5, min: 2, max: 10, length: 4 };
  expect(actual).toEqual(expected);
});

test('Array of zero', () => {
  const actual = analyzeArray([0, 0, 0, 0]);
  const expected = { average: 0, min: 0, max: 0, length: 4 };
  expect(actual).toEqual(expected);
});

test('Array of float numbers', () => {
  const actual = analyzeArray([2.5, 1.8, 0.2, 0.5]);
  const expected = { average: 1.25, min: 0.2, max: 2.5, length: 4 };
  expect(actual).toEqual(expected);
});
