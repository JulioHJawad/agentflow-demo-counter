export function createCounter() {
  let value = 0;

  return {
    getValue() {
      return value;
    },
    increment() {
      value += 1;
      return value;
    },
    decrement() {
      value -= 1;
      return value;
    }
  };
}
