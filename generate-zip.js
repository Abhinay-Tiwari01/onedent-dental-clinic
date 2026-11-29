import fs from 'fs';
import path from 'path';
import JSZip from 'jszip';

const zip = new JSZip();

function addDirectoryToZip(zipFolder, localFolderPath) {
  const items = fs.readdirSync(localFolderPath);
  for (const item of items) {
    const fullPath = path.join(localFolderPath, item);
    const stats = fs.statSync(fullPath);
    if (stats.isDirectory()) {
      if (item !== 'node_modules' && item !== 'dist' && item !== '.git') {
        const subFolder = zipFolder.folder(item);
        addDirectoryToZip(subFolder, fullPath);
      }
    } else {
      zipFolder.file(item, fs.readFileSync(fullPath));
    }
  }
}

console.log('Packaging OneDent Dental Clinic project archive...');
addDirectoryToZip(zip, '.');

zip.generateNodeStream({ type: 'nodebuffer', streamFiles: true })
  .pipe(fs.createWriteStream('onedent-dental-clinic.zip'))
  .on('finish', function () {
    console.log('✅ Archive created successfully: onedent-dental-clinic.zip');
  });
