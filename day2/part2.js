const [file] = process.argv.slice(2);

const { default: input } = await import(new URL(file, import.meta.url), { with: { type: 'text' } });
const task = input.replace(/\s/g, '');
const groups = Map.groupBy(task, x => x);
const colours = 'roygbv';
const order = ['r', ...[...colours.slice(1)].reverse()];

const reordered = [...order].flatMap(x => groups.get(x) ?? []);
const letters = colours.repeat(task.length + 1);

const position = reordered.reduce(
  (pos, letter) => letters.indexOf(letter, pos + 1),
  0
);

console.log(position);//5965