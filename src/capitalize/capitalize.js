export function capitalize(str) {
  const firstLetter = str.at(0).toUpperCase();
  return firstLetter + str.slice(1, str.length);
}
