const [file] = process.argv.slice(2);

const { default: input } = await import(new URL(file, import.meta.url), { with: { type: 'text' } });
const task = input.replace(/\s/g, '');

// Group the task by each letter - gives eg., Map(5) { 'b' => ['b', 'b', 'b'], 'r' => ['r', 'r'], ... }
const groups = Map.groupBy(task, x => x);

// Default order of colours 
const colours = 'roygbv';
// create max length 'world'
const letters = colours.repeat(task.length + 1);

// _Greedy algorithm_: maximise the distance of each move
// Travelling to the same colour costs 6 moves, so exhaust
//  each colour before moving to the next furthest colour
// This gives us a predictable reverse circular ordering
const order = ['r', ...[...colours.slice(1)].reverse()];

// Retrieve and flatten the groups in _greedy order_
// Missing colours are represented by empty arrays
const reordered = [...order].flatMap(x => groups.get(x) ?? []);

// Simulate the robot's movements using a _reduction_.
// Start at position 0 (red), always searching strictly
// beyond the current position for the next waypoint.
const position = reordered.reduce(
  (pos, letter) => letters.indexOf(letter, pos + 1),
  0
);

console.log(position);//5965