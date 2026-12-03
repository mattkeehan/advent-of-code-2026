const file = process.argv[2];

const { default: input } = await import(new URL(file, import.meta.url), { with: { type: 'text' } });
const grid = input.trimEnd().split(/\r?\n/);

let squares = 0;

grid.forEach((row, rowIndex) => {
  row.split('').forEach((cell, colIndex) => {
    if (cell === '#') {
      for (let i = 1; colIndex + i < row.length; i++) {
        if (row[colIndex + i] === '#') {
          // We've found a potential top-right corner, now check matching coords for bottom
          if (grid[rowIndex + i] && grid[rowIndex + i][colIndex] === '#' && grid[rowIndex + i][colIndex + i] === '#') {
            squares++;
          }
        }
      }
    }
  });
});

console.log(`Total squares found: ${squares}`);