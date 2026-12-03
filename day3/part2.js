const file = process.argv[2];

const { default: input } = await import(new URL(file, import.meta.url), { with: { type: 'text' } });
const grid = input.trimEnd().split(/\r?\n/);

// Use vector geometry (dx, dy) to detect squares at any rotation.
// Preprocess the grid into a list of tree coordinates to avoid
// repeatedly scanning empty cells (exploiting *sparsity*).
// Compare pairs of trees and calculate the remaining two corners
// by rotating their displacement vector by 90 degrees.

let squares = 0;
const trees = [];

// first create list of trees with coordinates
grid.forEach((row, y) => {
  row.split('').forEach((cell, x) => {
    if (cell === '#') {
      trees.push({ x, y });
    }
  });
});

trees.forEach(a => {
  trees.forEach(b => {
    const dx = b.x - a.x;
    const dy = b.y - a.y;

    // Ignore pairs containing the same tree
    if (dx === 0 && dy === 0) return;

    // Rotate the vector by 90 degrees
    const rotatedDx = -dy;
    const rotatedDy = dx;

    // Calculate the remaining two corners
    const c = {
      x: a.x + rotatedDx,
      y: a.y + rotatedDy
    };

    const d = {
      x: b.x + rotatedDx,
      y: b.y + rotatedDy
    };

    // Check whether both remaining corners contain trees
    if (grid[c.y]?.[c.x] === '#' &&
        grid[d.y]?.[d.x] === '#') {
      squares++;
    }
  });
});

console.log(`Total squares found: ${squares / 4}`);
