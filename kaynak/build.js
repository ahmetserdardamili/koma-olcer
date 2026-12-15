// index.html'i kaynaklardan üretir: node kaynak/build.js
const fs = require('fs'), path = require('path'), k = p => path.join(__dirname, p);
const html = fs.readFileSync(k('page.html'), 'utf8')
  .replace('/*SOUNDTOUCH*/', () => fs.readFileSync(k('vendor/st_bundle.js'), 'utf8'))
  .replace('/*MP3*/', () => fs.readFileSync(k('vendor/mp3_bundle.js'), 'utf8'))
  .replace('/*CORE*/', () => fs.readFileSync(k('core.js'), 'utf8'));
fs.writeFileSync(path.join(__dirname, '..', 'index.html'), html);
console.log('index.html güncellendi');
