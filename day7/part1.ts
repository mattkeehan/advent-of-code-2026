declare const process: { argv: string[] };

const file = process.argv[2];

const { default: input } = await import(String(new URL(file, import.meta.url)), { with: { type: 'text' } });
const directions: string[] = input.trim().split('\n');

/* test input
A is at 10606,13707
B is +17,-161 from A
C is -91,+60 from D
E is at 10379,13888
G is +0,-0 from H
SHOVEL is between F and C
F is at 9960,13817
D is between E and B
*/

console.log(directions);

// Map directions to letter and instructions
const directionMap = new Map<string, string>();
directions.forEach((direction) => {
  const [letter, instruction] = direction.split(' is ');
  directionMap.set(letter, instruction);
});
console.log(directionMap);

const getCoordinates = (location: string): number[] => {
  console.log(`Getting coordinates for location: ${location}`);
  const instruction = directionMap.get(location);
  if (!instruction) {
    throw new Error(`Unknown location: ${location}`);
  }

  // split the instruction into parts
  if (instruction.startsWith('at ')) {
    return instruction.slice(3).split(',').map(Number);
  }

  if (instruction.includes(' from ')) {
    const [offset, fromLocation] = instruction.split(' from ');
    const [xOffset, yOffset] = offset.split(',').map(Number);
    const [x, y] = getCoordinates(fromLocation);
    return [x + xOffset, y + yOffset];
  }

  if (instruction.startsWith('between ')) {
    const [firstLocation, secondLocation] = instruction.slice(8).split(' and ');
    const [x1, y1] = getCoordinates(firstLocation);
    const [x2, y2] = getCoordinates(secondLocation);
    return [(x1 + x2) / 2, (y1 + y2) / 2];
  }

  throw new Error(`Unknown instruction for ${location}: ${instruction}`);
};

console.log(getCoordinates('SHOVEL').join(','));

export { };