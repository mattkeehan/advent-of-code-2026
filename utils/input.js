import { readFileSync } from 'node:fs';

export const readInput = (dir, file = 'input.txt') =>
  readFileSync(new URL(file, dir), 'utf8').trimEnd();

export const readLines = (dir, file) => readInput(dir, file).split('\n');
