const fs = require('fs');
const path = require('path');

const baseDir = path.join(__dirname, 'Obrazky', 'Galerie');
const categories = [
    { id: 'svatby', name: 'Svatby', title: 'Svatba' },
    { id: 'portrety', name: 'Portrety', title: 'Portrét' },
    { id: 'rodinne', name: 'Rodinne_foto', title: 'Rodinné foto' },
    { id: 'akce', name: 'Akce', title: 'Akce' },
    { id: 'restaurace', name: 'Restaurace', title: 'Restaurace' },
    { id: 'hotely', name: 'Hotely', title: 'Hotely' }
];

let galleryHTML = '\n';

categories.forEach(cat => {
    galleryHTML += `          <!-- ${cat.id.toUpperCase()} -->\n`;
    const catDir = path.join(baseDir, cat.name);
    if (fs.existsSync(catDir)) {
        const files = fs.readdirSync(catDir).filter(f => f.match(/\.(jpg|jpeg|png)$/i));
        files.forEach((file, idx) => {
            const relPath = `Obrazky/Galerie/${cat.name}/${file}`;
            galleryHTML += `          <div class="gallery-item" data-category="${cat.id}" role="listitem" tabindex="0"
               data-src="${relPath}" aria-label="${cat.title} – fotografie ${idx + 1}">
            <img src="${relPath}"
                 alt="${cat.title} fotografie – Anna Bella Foto" loading="lazy" />
            <div class="gallery-item-overlay"><i class="fa-solid fa-magnifying-glass-plus" aria-hidden="true"></i></div>
          </div>\n`;
        });
    }
});

const indexPath = path.join(__dirname, 'index.html');
let content = fs.readFileSync(indexPath, 'utf-8');

// Replace Vše button and Svatby button logic
content = content.replace(
    /<button class="filter-btn active" id="filter-vse"[\s\S]*?aria-controls="gallery-grid">Vše<\/button>\s*<button class="filter-btn" id="filter-svatby"\s*data-filter="svatby" role="tab" aria-selected="false">Svatby<\/button>/,
    `<button class="filter-btn active" id="filter-svatby"
                  data-filter="svatby" role="tab" aria-selected="true" aria-controls="gallery-grid">Svatby</button>`
);

// Remove filter button Vse if it matches slightly differently
content = content.replace(
    /<button class="filter-btn active" id="filter-vse"[\s\S]*?aria-controls="gallery-grid">Vše<\/button>/,
    ""
);
// replace svatby with active
content = content.replace(
    /<button class="filter-btn" id="filter-svatby"\s*data-filter="svatby" role="tab" aria-selected="false">Svatby<\/button>/,
    `<button class="filter-btn active" id="filter-svatby"
                  data-filter="svatby" role="tab" aria-selected="true"
                  aria-controls="gallery-grid">Svatby</button>`
);


// Replace gallery grid items
const galleryStart = '<div class="gallery-grid" id="gallery-grid" role="list" aria-label="Fotografie">';
const galleryEnd = '</div><!-- /.gallery-grid -->';

const startIndex = content.indexOf(galleryStart) + galleryStart.length;
const endIndex = content.indexOf(galleryEnd, startIndex);

if (startIndex > galleryStart.length - 1 && endIndex > -1) {
    content = content.substring(0, startIndex) + '\n' + galleryHTML + '        ' + content.substring(endIndex);
}

fs.writeFileSync(indexPath, content, 'utf-8');
console.log('index.html updated successfully.');
