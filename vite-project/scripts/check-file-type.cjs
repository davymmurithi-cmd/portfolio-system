const fs = require('fs');
const path = require('path');
const p = path.join(__dirname, '../src/assets/portfolio.png');
const b = fs.readFileSync(p);
console.log('size:', b.length);
console.log('hex:', b.slice(0,16).toString('hex'));
console.log('start:', b.slice(0,64).toString('utf8'));
