const fs = require('fs');
const path = require('path');

function renameJsToCjs(dir) {
  const files = fs.readdirSync(dir);
  
  files.forEach(file => {
    const filePath = path.join(dir, file);
    const stat = fs.statSync(filePath);
    
    if (stat.isDirectory()) {
      renameJsToCjs(filePath);
    } else if (file.endsWith('.js')) {
      const newPath = filePath.replace(/\.js$/, '.cjs');
      fs.renameSync(filePath, newPath);
      console.log(`Renamed: ${file} -> ${path.basename(newPath)}`);
    }
  });
}

const cjsDir = path.join(__dirname, '../dist/cjs');
if (fs.existsSync(cjsDir)) {
  renameJsToCjs(cjsDir);
  console.log('All .js files renamed to .cjs in dist/cjs');
} else {
  console.error('dist/cjs directory not found');
  process.exit(1);
}
