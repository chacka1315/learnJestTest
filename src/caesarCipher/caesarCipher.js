import { alphabet } from './alphabetData';
export function caesarCipher(str, shiftFactor) {
  const capitalLetterRegex = new RegExp('[A-Z]');
  let shiftedStr = '';
  for (const character of str) {
    const index = alphabet.indexOf(character.toLowerCase());
    if (index !== -1) {
      const isCapitalLetter = capitalLetterRegex.test(character);
      const newIndex = (index + shiftFactor) % 26;
      const shiftedCharacter = isCapitalLetter
        ? alphabet[newIndex].toUpperCase()
        : alphabet[newIndex];
      shiftedStr += shiftedCharacter;
    } else {
      shiftedStr += character;
    }
  }
  return shiftedStr;
}
