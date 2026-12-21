// Named export: a file can have many, each one is imported by its name
export const taxRate = 0.07;

export function add(a, b) {
  return a + b;
}

export function addTax(price) {
  return price + price * taxRate;
}

// No export: can only be used inside this file
const secret = "hidden";
