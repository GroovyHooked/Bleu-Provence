const fs = require('fs');
const path = require('path');
const { promisify } = require('util');
const { exec } = require('child_process');

const execAsync = promisify(exec);

// Configuration
const IMAGE_DIRS = [
  'public/images/blog',
  // 'client/assets/images',
  // 'public'
];

const SUPPORTED_EXTENSIONS = ['.jpg', '.jpeg', '.png'];
const QUALITY = 80; // WebP quality (0-100)

/**
 * Convert an image to WebP format using sharp (if available) or ImageMagick
 */
async function convertToWebP(inputPath, outputPath) {
  try {
    // Try using sharp first (faster and more reliable)
    try {
      const sharp = require('sharp');
      await sharp(inputPath)
        .webp({ quality: QUALITY })
        .toFile(outputPath);
      console.log(`✓ Converted ${inputPath} to WebP using sharp`);
      return true;
    } catch (sharpError) {
      console.log(`Sharp not available, trying ImageMagick for ${inputPath}`);
    }

    // Fallback to ImageMagick
    const { stdout, stderr } = await execAsync(`convert "${inputPath}" -quality ${QUALITY} "${outputPath}"`);
    if (stderr && !stderr.includes('warning')) {
      throw new Error(stderr);
    }
    console.log(`✓ Converted ${inputPath} to WebP using ImageMagick`);
    return true;
  } catch (error) {
    console.error(`✗ Failed to convert ${inputPath}:`, error.message);
    return false;
  }
}

/**
 * Check if WebP version already exists and is newer than source
 */
function needsConversion(sourcePath, webpPath) {
  if (!fs.existsSync(webpPath)) return true;
  
  const sourceStats = fs.statSync(sourcePath);
  const webpStats = fs.statSync(webpPath);
  
  return sourceStats.mtime > webpStats.mtime;
}

/**
 * Find all image files in a directory
 */
function findImageFiles(dir) {
  const files = [];
  
  function walkDirectory(currentPath) {
    const items = fs.readdirSync(currentPath);
    
    for (const item of items) {
      const fullPath = path.join(currentPath, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        walkDirectory(fullPath);
      } else {
        const ext = path.extname(item).toLowerCase();
        if (SUPPORTED_EXTENSIONS.includes(ext)) {
          files.push(fullPath);
        }
      }
    }
  }
  
  walkDirectory(dir);
  return files;
}

/**
 * Main conversion function
 */
async function convertImages() {
  console.log('🔄 Starting image conversion to WebP...\n');
  
  let totalConverted = 0;
  let totalFailed = 0;
  
  for (const imageDir of IMAGE_DIRS) {
    if (!fs.existsSync(imageDir)) {
      console.log(`⚠️  Directory not found: ${imageDir}`);
      continue;
    }
    
    console.log(`📁 Processing directory: ${imageDir}`);
    const imageFiles = findImageFiles(imageDir);
    
    for (const imageFile of imageFiles) {
      const ext = path.extname(imageFile);
      const baseName = path.basename(imageFile, ext);
      const dirName = path.dirname(imageFile);
      const webpPath = path.join(dirName, `${baseName}.webp`);
      
      if (needsConversion(imageFile, webpPath)) {
        const success = await convertToWebP(imageFile, webpPath);
        if (success) {
          totalConverted++;
        } else {
          totalFailed++;
        }
      } else {
        console.log(`⏭️  WebP already exists and is up to date: ${webpPath}`);
      }
    }
  }
  
  console.log('\n📊 Conversion Summary:');
  console.log(`✅ Successfully converted: ${totalConverted} images`);
  console.log(`❌ Failed conversions: ${totalFailed} images`);
  console.log(`🎯 Total processed directories: ${IMAGE_DIRS.length}`);
  
  if (totalFailed > 0) {
    console.log('\n💡 Tip: Install sharp for better performance: npm install sharp');
  }
}

// Check if sharp is available
async function checkDependencies() {
  try {
    require('sharp');
    console.log('✅ Sharp found - using for image conversion');
    return true;
  } catch (error) {
    console.log('⚠️  Sharp not found - falling back to ImageMagick');
    console.log('💡 Install sharp for better performance: npm install sharp');
    
    // Check if ImageMagick is available
    try {
      await execAsync('convert -version');
      console.log('✅ ImageMagick found');
      return true;
    } catch (magickError) {
      console.error('❌ Neither sharp nor ImageMagick found!');
      console.error('Please install one of the following:');
      console.error('  - sharp: npm install sharp');
      console.error('  - ImageMagick: https://imagemagick.org/script/download.php');
      return false;
    }
  }
}

// Run the conversion
async function main() {
  const depsAvailable = await checkDependencies();
  if (!depsAvailable) {
    process.exit(1);
  }
  
  await convertImages();
}

main().catch(console.error);