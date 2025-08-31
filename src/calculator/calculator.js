function calculator() {
  const add = (numb1, numb2) => {
    return numb1 + numb2;
  };

  const subtract = (numb1, numb2) => {
    return numb1 - numb2;
  };

  const divide = (numb1, numb2) => {
    return numb1 / numb2;
  };

  const multiply = (numb1, numb2) => {
    return numb1 * numb2;
  };

  return { add, subtract, divide, multiply };
}

export const calc = calculator();
