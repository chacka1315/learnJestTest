export function analyzeArray(array) {
  const length = array.length;
  const average = array.reduce((acc, current) => (acc += current / length), 0);
  const min = Math.min(...array);
  const max = Math.max(...array);
  return { average, min, max, length };
}
