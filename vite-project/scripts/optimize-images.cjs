const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const src = path.join(__dirname, '../src/assets/portfolio.png');
const outWebp = path.join(__dirname, '../src/assets/portfolio.webp');
const outResized = path.join(__dirname, '../src/assets/portfolio-256.png');

(async () => {
  try {
    await sharp(src)
      .resize(256, 256, { fit: 'cover' })
      .webp({ quality: 80 })
      .toFile(outWebp);

    await sharp(src)
      .resize(256, 256, { fit: 'cover' })
      .png()
      .toFile(outResized);

    const webpStat = fs.statSync(outWebp);
    const resizedStat = fs.statSync(outResized);
    console.log('Created:', outWebp, 'size:', webpStat.size);
    console.log('Created:', outResized, 'size:', resizedStat.size);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
})();
