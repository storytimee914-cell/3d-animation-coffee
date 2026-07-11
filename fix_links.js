const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');
html = html.replace(/href="menu\.html"/g, 'href="#menu-section"');
html = html.replace(/href="experience\.html"/g, 'href="#experience-section"');
html = html.replace(/href="reviews\.html"/g, 'href="#reviews-section"');
html = html.replace(/href="our-story\.html"/g, 'href="#our-story-section"');
fs.writeFileSync('index.html', html, 'utf8');
