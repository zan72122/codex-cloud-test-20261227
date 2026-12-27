const fs = require('fs');
const content = fs.readFileSync('dist/result.txt', 'utf8');
if (!content.includes('sum=5050')) { console.error('TEST FAIL: ' + content); process.exit(1); }
console.log('TEST PASS: ' + content.trim());
