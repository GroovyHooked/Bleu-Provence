const sharp = require("sharp");
const glob = require("glob");
const fs = require("fs");
const path = require("path");

const SIZES = [480, 768, 1024, 1440, 1920];
const QUALITY = {
  jpeg: 75,
  webp: 70,
};

async function resizeImage(imagePath, size) {
  const ext = path.extname(imagePath);
  const baseName = path.basename(imagePath, ext);
  const dirName = path.dirname(imagePath);
  const targetName = `${baseName}-${size}`;

  try {
    const image = sharp(imagePath);

    // Generate JPEG
    const jpegPath = path.join(dirName, `${targetName}.jpg`);
    await image
      .resize(size)
      .jpeg({ quality: QUALITY.jpeg })
      .toFile(jpegPath);
    console.log(`✅ Created ${path.basename(jpegPath)}`);

    // Generate WebP
    const webpPath = path.join(dirName, `${targetName}.webp`);
    await image
      .resize(size)
      .webp({ quality: QUALITY.webp })
      .toFile(webpPath);
    console.log(`✅ Created ${path.basename(webpPath)}`);
  } catch (error) {
    console.error(
      `❌ Error resizing ${path.basename(imagePath)} to ${size}:`,
      error
    );
  }
}

async function processImages(imagePaths) {
  for (const imagePath of imagePaths) {
    console.log(`
Processing ${imagePath}...`);
    for (const size of SIZES) {
      await resizeImage(imagePath, size);
    }
  }
}

function main() {
  const args = process.argv.slice(2);
  if (args.length === 0) {
    console.error("❌ Please provide at least one image path or glob pattern.");
    console.error(
      "Usage: node scripts/generate-responsive-images.cjs 'path/to/image.jpg' 'client/assets/images/**/*.jpg'"
    );
    process.exit(1);
  }

  const imagePaths = args.flatMap((pattern) => {
    const files = glob.sync(pattern);
    if (files.length === 0) {
      console.warn(`⚠️ No files found for pattern: ${pattern}`);
    }
    return files;
  });

  if (imagePaths.length > 0) {
    processImages(imagePaths);
  } else {
    console.log("No images to process.");
  }
}

main();
