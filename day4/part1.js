const file = process.argv[2];

const { default: input } = await import(new URL(file, import.meta.url), { with: { type: 'text' } });
// const grid = input.trimEnd().split(/\r?\n/); // part 1
const grid = [input.replace(/\s/g, '')]; // part 2 - a single string

const total = grid.reduce((total, barcode) => {
    // try every possible pattern length, starting with the shortest
  for (let size = 1; size <= barcode.length; size++) {  
    const pattern = [];
    let valid = true;
    // loop through each character in the barcode
    for (let i=0; i < barcode.length; i++) {
      // Take the remainder of the character index divided by the pattern length,
      // so the index cycles back to zero each time we reach the end of the pattern.
      const existing = pattern[i % size];
      const current = barcode[i];

      // ignore unknown colouurs
      if (current === '?') continue;

      // If two known colours disagree at the same pattern position,
      // this pattern length cannot work
      if (existing && existing !== current) {
        valid = false;
        break;
      }
      pattern[i % size] = barcode[i];
    }

    // The first valid pattern is guaranteed to be the shortest,
    // because we're testing lengths in ascending order
    if (valid) {
      return total + size;
    }
  }
}, 0);

console.log(total);

//part 1 - 8132
//part 2 - 1642