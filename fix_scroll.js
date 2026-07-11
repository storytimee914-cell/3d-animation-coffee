const fs = require('fs');

let html = fs.readFileSync('index.html', 'utf8');

// 1. Remove the old Foreground Content and Decorative UI Elements
const fgStart = html.indexOf('<!-- Foreground Content -->');
const fgEnd = html.indexOf('<!-- Decorative UI Elements -->');
const decEnd = html.indexOf('</div>', fgEnd) + 6; // roughly the end of decorative UI
if (fgStart > -1 && fgEnd > -1) {
    const endOfDec = html.indexOf('</div>\n</div>', fgEnd) + 13;
    const replacement = `
<!-- Foreground Content -->
<div class="relative z-10 h-full w-full flex flex-col items-center justify-end pb-24 pointer-events-none">
    <div class="animate-bounce flex flex-col items-center gap-2">
        <span class="font-label-caps text-label-caps text-primary tracking-widest text-glow">SCROLL ON</span>
        <span class="material-symbols-outlined text-primary text-3xl">keyboard_double_arrow_down</span>
    </div>
</div>
`;
    // We'll just replace everything from fgStart to the closing main tag
    // Actually let's be more precise
}

// Alternatively, let's use regex to replace the <main> block entirely.
const mainRegex = /<main[^>]*>([\s\S]*?)<\/main>/;
const mainMatch = html.match(mainRegex);

if (mainMatch) {
    const newMainContent = `
<div class="sticky top-0 h-screen w-full overflow-hidden flex items-center justify-center">
    <!-- Ambient Background -->
    <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-on-tertiary-fixed/40 via-surface to-background z-0"></div>
    <div class="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10 z-0 pointer-events-none mix-blend-overlay"></div>
    
    <!-- Background Image/3D Element Placeholder -->
    <div class="absolute inset-0 z-0 flex items-center justify-center pointer-events-auto">
        <canvas id="coffee3d" class="w-full h-full object-cover opacity-60" style="mix-blend-mode: luminosity;"></canvas>
        <div id="loading3d" class="absolute font-label-caps text-label-caps text-primary bg-surface/85 px-4 py-2 rounded-full border border-primary/20 backdrop-blur-md transition-opacity duration-500 z-20">
            Syncing Anti-Gravity Field... 0%
        </div>
    </div>
    
    <!-- Foreground Content -->
    <div class="relative z-10 h-full w-full flex flex-col items-center justify-end pb-12 pointer-events-none">
        <div class="animate-bounce flex flex-col items-center gap-2">
            <span class="font-label-caps text-label-caps text-primary tracking-widest text-glow">SCROLL ON</span>
            <span class="material-symbols-outlined text-primary text-3xl">keyboard_double_arrow_down</span>
        </div>
    </div>
</div>
`;
    // We need to change <main> tag to have height so we can scroll through it.
    let mainTag = mainMatch[0].match(/<main[^>]*>/)[0];
    mainTag = mainTag.replace(/min-h-\[1024px\]/, 'h-[300vh]'); // Make it 300vh tall
    mainTag = mainTag.replace(/flex items-center justify-center/, 'block');
    
    html = html.replace(mainMatch[0], mainTag + newMainContent + '\n</main>');
}

// 2. Update the JavaScript scroll logic
const jsScrollRegex = /window\.addEventListener\('scroll', \(\) => {[\s\S]*?}\);/g;
const newJsScroll = `window.addEventListener('scroll', () => {
                const main = document.querySelector('main');
                const rect = main.getBoundingClientRect();
                
                // Calculate how much we have scrolled PAST the start of <main>
                // We want animation to go from 0 to 100% as we scroll through the 300vh height
                // Scroll fraction should be 0 when top is at 0, and 1 when bottom is at window.innerHeight
                const scrollableDistance = rect.height - window.innerHeight;
                let scrollFraction = -rect.top / scrollableDistance;
                
                // Clamp between 0 and 1
                scrollFraction = Math.max(0, Math.min(1, scrollFraction));
                
                targetFrame = Math.min(frameCount - 1, Math.floor(scrollFraction * frameCount));
            });`;

html = html.replace(jsScrollRegex, newJsScroll);

fs.writeFileSync('index.html', html, 'utf8');
