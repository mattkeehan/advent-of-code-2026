declare const process: { argv: string[] };

const file = process.argv[2];

const { default: input } = await import(
  String(new URL(file, import.meta.url)),
  { with: { type: 'text' } }
);

const grid: string[][] = input.trim().split('\n')
  .map((row: string) => row.split(''));

const shapes = [
  { character: 'F', connections: ['down', 'right'], cost: 5 },
  { character: 'J', connections: ['up', 'left'], cost: 13 },
  { character: '7', connections: ['down', 'left'], cost: 7 },
  { character: 'L', connections: ['up', 'right'], cost: 11 },
  { character: '|', connections: ['up', 'down'], cost: 2 },
  { character: '-', connections: ['left', 'right'], cost: 3 }
];

const opposites: Record<string, string> = {
  up: 'down',
  down: 'up',
  left: 'right',
  right: 'left'
};

let changed = true;

// Keep repairing until an entire pass makes no changes
while (changed) {
  changed = false;

  grid.forEach((line, y) => {
    line.forEach((character, x) => {
      if (character !== '.') return;

      const neighbours = {
        up: grid[y - 1]?.[x],
        down: grid[y + 1]?.[x],
        left: grid[y]?.[x - 1],
        right: grid[y]?.[x + 1]
      };

      // Keep only shapes compatible with every neighbour
      const possibleShapes = shapes.filter(shape =>
        Object.entries(neighbours).every(([direction, tile]) => {
          const connects = shape.connections.includes(direction);

          // Edges and obstructions must not be connected
          if (tile === undefined || tile === '#') {
            return !connects;
          }

          // Damaged neighbours impose no immediate restriction
          if (tile === '.') {
            return true;
          }

          // Known neighbours must agree on the connection
          const neighbourShape = shapes.find(s => s.character === tile)!;
          const connectsBack = neighbourShape.connections.includes(
            opposites[direction]
          );

          return connects === connectsBack;
        })
      );

      // Repair if exactly one shape is possible
      if (possibleShapes.length === 1) {
        grid[y][x] = possibleShapes[0].character;
        changed = true;
      }
    });
  });
}

// Calculate total print time
let total = 0;

grid.forEach((line, y) => {
  line.forEach((character, x) => {
    const shape = shapes.find(s => s.character === character);

    if (shape) {
      const positionFactor = 1 + y + (1000 * x);
      total += shape.cost * positionFactor;
    }
  });
});

console.log(total);

export {};