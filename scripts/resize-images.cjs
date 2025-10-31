const sharp = require('sharp');

async function resizeImages(width, imageName, target) {
    console.log('🔄 Resizing escargot images for responsive loading...');
    // const regex = /[^/]+(?=\.jpg$)/;
    // const match = path.match(regex);
  
  try {
    // Create small version (564px width - 2x for retina displays)
      await sharp(`client/assets/images/${imageName}.jpg`)
        .resize(width)
      .jpeg({ quality: 80 })
        .toFile(`client/assets/images/${imageName}-${target}.jpg`);
    
      console.log(`✅ Created ${imageName}-${target}.jpg (${width} width)`);
    
    // Create WebP version of small image
      await sharp(`client/assets/images/${imageName}.jpg`)
        .resize(width)
      .webp({ quality: 80 })
        .toFile(`client/assets/images/${imageName}-${target}.webp`);
    
      console.log(`✅ Created ${imageName}-${target}.webp (${width} width)`);
    
    console.log('🎉 All resized images created successfully!');
  } catch (error) {
    console.error('❌ Error resizing images:', error);
  }
}

resizeImages(409, "Kevin_Clement_2", "desktop");

// 564px width 