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

const results = new Set<number>([0]);

for (const a of buttons) {
  const first = pressButton(0, a);
  results.add(first);

  for (const b of buttons) {
    const second = pressButton(first, b);
    results.add(second);

    for (const c of buttons) {
      const third = pressButton(second, c);
      results.add(third);
    }
  }
}

const total = [...results].reduce((sum, value) => sum + value, 0);

console.log(total);

export { };

