const fs = require('fs');
const html = fs.readFileSync('index.html', 'utf8');

const regex = /<(section|main|div|footer)[^>]*>/g;
let match;
while ((match = regex.exec(html)) !== null) {
  if (match[0].includes('class=') || match[0].includes('id=')) {
    console.log(match[0].substring(0, 100));
  }
}
