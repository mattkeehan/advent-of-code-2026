// let seed = 'abcde';
// const passwordStart = 60;
// const passwordLength = 8;

/*
Seed: gwcsktvn
Password start: 1573
Password length: 16
*/
let seed = '100000000000000gwcsktvn';
const passwordStart = 1573;
const passwordLength = 16;

for (let i = 0; i < passwordStart + passwordLength-1; i++) {
  //nextChar should be the substring of current position +1

  //   const nextChars = seed.substring(i+1, i); 
  const nextChars = seed.substring(i, i+i+1);
  seed = seed + nextChars.split('').reverse().join('');

  console.log(nextChars);
}

console.log(seed.substring(passwordStart-1, passwordStart-1 + passwordLength));

export {}