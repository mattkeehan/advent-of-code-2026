const file = process.argv[2];

const { default: input } = await import(new URL(file, import.meta.url), { with: { type: 'text' } });
const values = input.trimEnd().split(/\r?\n/).map(Number);

const res = [...Map.groupBy(values, x => x)]
    .sort((a, b) => b[1].length - a[1].length)
    .reverse()
    .slice(0, 3)
    .map(([key]) => key)
    .reduce((a, b) => a * b, 1);

console.log(res);