const [file] = process.argv.slice(2);

const { default: input } = await import(new URL(file, import.meta.url), { with: { type: 'text' } });
const task = input.replace(/\s/g, '');
const letters = 'roygbv'.repeat(task.length + 1);

const position = [...task].reduce(
  (pos, letter) => letters.indexOf(letter, pos + 1),
  0
);

console.log(position);