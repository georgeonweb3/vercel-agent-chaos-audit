import {copyFileSync, mkdirSync} from 'node:fs';
mkdirSync('dist',{recursive:true});
copyFileSync('index.html','dist/index.html'); copyFileSync('og.png','dist/og.png');
console.log('build ok: dist/index.html + dist/og.png');
