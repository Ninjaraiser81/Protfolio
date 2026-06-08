const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname);
const dist = path.join(root, 'dist');
const files = ['index.html', 'styles.css', 'script.js', 'README.md'];

if (!fs.existsSync(dist)) {
  fs.mkdirSync(dist, { recursive: true });
}

files.forEach(file => {
  const source = path.join(root, file);
  const destination = path.join(dist, file);
  if (fs.existsSync(source)) {
    fs.copyFileSync(source, destination);
    console.log(`Copied ${file} to dist/`);
  } else {
    console.warn(`Skipped missing file: ${file}`);
  }
});

console.log('Build complete. Open dist/index.html or run npm run preview to inspect the site.');
