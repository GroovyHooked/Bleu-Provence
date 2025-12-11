import { generate } from 'critical';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const generateCritical = async () => {
  try {
    const distDir = path.join(process.cwd(), 'dist');
    
    console.log('Starting Critical CSS generation...');

    const { css, html, uncritical } = await generate({
      base: distDir,
      src: 'index.html',
      target: {
        html: 'index.html',
        css: 'critical.css',
      },
      inline: true,
      dimensions: [
        {
          height: 667,
          width: 375, // Mobile
        },
        {
          height: 900,
          width: 1300, // Desktop
        },
      ],
      extract: true,
    });

    console.log('✅ Critical CSS generated and inlined successfully!');
  } catch (err) {
    console.error('❌ Error generating critical CSS:', err);
    process.exit(1);
  }
};

generateCritical();
