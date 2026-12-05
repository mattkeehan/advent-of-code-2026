declare const process: { argv: string[] };

const file = process.argv[2];

const { default: input } = await import(String(new URL(file, import.meta.url)), { with: { type: 'text' } });
const buttons = input.trim().split(/\s+/)
  .map((button: string | any[]) => button.slice(1, -1));
// console.log(buttons);
// console.log(buttons[0]);

const isNum = (value: string) => /^-?\d+$/.test(value);

const pressButton = (value: number, button: string) => {
  if (isNum(button)) {
    return Number(String(value) + button);
  }

  if (button[0] === '*') {
    return value * Number(button.slice(1));
  }

  if (button[0] === '/') {
    return Math.floor(value / Number(button.slice(1)));
  }

  if (button.includes('->')) {
    const [from, to] = button.split('->');
    return Number(String(value).replaceAll(from, to));
  }

  if (button === 'oct') {
    return Number(value.toString(8));
  }

  if (button === 'bksp') {
    return Number(String(value).slice(0, -1));
  }
};
const visited = new Set<number>();

const explore = (value: number): void => {
  // Stop if we've already explored this number
  if (visited.has(value)) return;

  visited.add(value);

  // Try every possible button from the current value
  for (const button of buttons) {
    const next = pressButton(value, button);

    // Ignore results that exceed the four-digit limit
    if (next > 9999) continue;

    // Recursively explore the new value
    explore(next);
  }
};

// Start with the microwave displaying zero
explore(0);

const total = [...visited].reduce((sum, value) => sum + value, 0);

console.log(total);

export { };

