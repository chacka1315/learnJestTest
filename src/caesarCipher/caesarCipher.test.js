import { caesarCipher } from './caesarCipher';
test('Aplly simple string', () => {
  expect(caesarCipher('xyz', 3)).toBe('abc');
});
test('Case preservation test', () => {
  expect(caesarCipher('heLLo', 2)).toBe('jgNNq');
});

test('Ponctuation preservation test', () => {
  expect(caesarCipher('Hello, World!', 3)).toBe('Khoor, Zruog!');
});

test('Test with big shift factor', () => {
  expect(caesarCipher('abc', 30)).toBe('efg');
});

test('Test with negative shif factor', () => {
  expect(caesarCipher('def:)', -2)).toBe('bcd:)');
});

test('Test with string that contains numbers', () => {
  expect(caesarCipher('siaka13', 2)).toBe('ukcmc13');
});
