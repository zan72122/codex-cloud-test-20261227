const fs = require('fs');
let sum = 0;
for (let i = 1; i <= 100; i++) sum += i;
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/result.txt', 'CLOUD BUILD OK sum=' + sum + '\n');
console.log('build done: sum=' + sum);
