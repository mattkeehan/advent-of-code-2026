declare const process: { argv: string[] };

const file = process.argv[2];

const { default: input } = await import(String(new URL(file, import.meta.url)), { with: { type: 'text' } });
const lights: string[] = input.trim().split(/\s+/);

/* test input, giving 6
7-8
6-9,8
1-4,6
5-7,6,2
9-2,4
3-1
8-3
*/

const lightsMap = new Map<number, Set<number>>();

lights.forEach((light) => {
  const [first, connected] = light.split('-');
  const firstLight = Number(first);
  const connectedLights = connected.split(',').map(Number);

  if (!lightsMap.has(firstLight)) {
    lightsMap.set(firstLight, new Set());
  }

  connectedLights.forEach((connectedLight: number) => {
    if (!lightsMap.has(connectedLight)) {
      lightsMap.set(connectedLight, new Set());
    }

    // add connections each way
    lightsMap.get(firstLight)!.add(connectedLight);
    lightsMap.get(connectedLight)!.add(firstLight);
  });
});
// console.log(lightsMap);

const corners = [...lightsMap.entries()]
  .filter(([_id, connections]) => connections.size === 2)
  .map(([id]) => id);

// console.log(`corners: ${corners}`);

const getDistances = (start: number) => {
    const distances = new Map<number, number>();
    distances.set(start, 0);
    // calculate distances from start using BFS
    const queue: number[] = [start];
    while (queue.length > 0) {
        const current = queue.shift()!;
        const currentDistance = distances.get(current)!;
        
        for (const neighbor of lightsMap.get(current)!) {
            if (!distances.has(neighbor)) {
            distances.set(neighbor, currentDistance + 1);
            queue.push(neighbor);
            }
        }
    }
    return distances;
};

const cornerDistances = corners.reduce((acc, corner) => {
    acc.set(corner, getDistances(corner));
    return acc;
}, new Map<number, Map<number, number>>());


const maps = [...cornerDistances.values()];

const centre = maps[0].entries().find(([id, distance]) =>
  maps.every(map => map.get(id) === distance)
);

// console.log(centre);//854

console.log(getDistances(1).get(2026));
console.log(getDistances(2).get(2026));
console.log(getDistances(3).get(2026));

// console.log(cornerDistances);

export { };

