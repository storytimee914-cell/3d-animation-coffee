const fs = require('fs');

const indexHtml = fs.readFileSync('index.html', 'utf8');

const files = [
    { name: 'menu.html', id: 'menu-section' },
    { name: 'experience.html', id: 'experience-section' },
    { name: 'reviews.html', id: 'reviews-section' },
    { name: 'our-story.html', id: 'our-story-section' }
];

let combinedHTML = '';

files.forEach(file => {
    const html = fs.readFileSync(file.name, 'utf8');
    const startIdx = html.indexOf('<main');
    const endIdx = html.indexOf('</main>', startIdx);
    
    if (startIdx > -1 && endIdx > -1) {
        let mainStr = html.substring(startIdx, endIdx + 7);
        // Replace <main with <section id="..."
        mainStr = mainStr.replace(/<main([^>]*)>/, `<section id="${file.id}"$1 style="position: relative; z-index: 10; background: var(--surface);">`);
        mainStr = mainStr.replace('</main>', '</section>');
        combinedHTML += `\n<!-- ${file.name.toUpperCase()} -->\n` + mainStr + '\n';
    }
});

// Replace the Quick Links Section with the combined HTML
const quickLinksStart = indexHtml.indexOf('<!-- Quick Links Section -->');
const quickLinksEnd = indexHtml.indexOf('</section>', quickLinksStart) + 10;

if (quickLinksStart > -1 && quickLinksEnd > -1) {
    const newIndexHtml = indexHtml.substring(0, quickLinksStart) + 
                         '<!-- COMBINED SECTIONS -->\n' + combinedHTML + 
                         indexHtml.substring(quickLinksEnd);
    fs.writeFileSync('index.html', newIndexHtml, 'utf8');
    console.log('Successfully added the 4 whole pages to index.html');
} else {
    console.error('Could not find Quick Links Section in index.html');
}
