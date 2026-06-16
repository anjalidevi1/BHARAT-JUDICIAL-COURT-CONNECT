const sharp = require('sharp');
const path = require('path');
const fs = require('fs');

const SOURCE = path.join(__dirname, 'assets', 'new-app-logo.png');
const ANDROID_RES = path.join(__dirname, 'android', 'app', 'src', 'main', 'res');

async function generateIcons() {
  console.log('🎨 Generating app icons from hall-of-justice.png...\n');

  // ── 1. Expo assets (PNG) ──────────────────────────────────────────
  const expoTargets = [
    { name: 'icon.png',          size: 1024 },  // Main app icon (Expo)
    { name: 'adaptive-icon.png', size: 1024 },  // Android adaptive foreground (Expo)
    { name: 'splash-icon.png',   size: 1024 },  // Splash screen icon (Expo)
    { name: 'favicon.png',       size: 48   },   // Web favicon (Expo)
  ];

  for (const target of expoTargets) {
    const outPath = path.join(__dirname, 'assets', target.name);
    await sharp(SOURCE)
      .resize(target.size, target.size, {
        fit: 'contain',
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      })
      .png()
      .toFile(outPath);
    console.log(`  ✅ assets/${target.name}  (${target.size}x${target.size})`);
  }

  // ── 2. Android mipmap ic_launcher.webp (legacy square icon) ──────
  const mipmapSizes = {
    'mipmap-mdpi':    48,
    'mipmap-hdpi':    72,
    'mipmap-xhdpi':   96,
    'mipmap-xxhdpi':  144,
    'mipmap-xxxhdpi': 192,
  };

  for (const [folder, size] of Object.entries(mipmapSizes)) {
    const dir = path.join(ANDROID_RES, folder);

    // ic_launcher.webp — square icon with background
    await sharp(SOURCE)
      .resize(size, size, {
        fit: 'contain',
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      })
      .webp({ quality: 90 })
      .toFile(path.join(dir, 'ic_launcher.webp'));

    // ic_launcher_round.webp — round icon with background
    // Create a circular mask
    const roundMask = Buffer.from(
      `<svg width="${size}" height="${size}">
        <circle cx="${size/2}" cy="${size/2}" r="${size/2}" fill="white"/>
      </svg>`
    );

    await sharp(SOURCE)
      .resize(size, size, {
        fit: 'contain',
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      })
      .composite([{ input: roundMask, blend: 'dest-in' }])
      .webp({ quality: 90 })
      .toFile(path.join(dir, 'ic_launcher_round.webp'));

    // ic_launcher_foreground.webp — foreground layer for adaptive icon
    // Adaptive icons use 108dp with 72dp safe zone, so add padding
    const fgSize = size;  // same density bucket
    const innerSize = Math.round(fgSize * 0.6); // ~60% to stay in safe zone
    const padding = Math.round((fgSize - innerSize) / 2);

    const emblemResized = await sharp(SOURCE)
      .resize(innerSize, innerSize, {
        fit: 'contain',
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      })
      .png()
      .toBuffer();

    await sharp({
      create: {
        width: fgSize,
        height: fgSize,
        channels: 4,
        background: { r: 255, g: 255, b: 255, alpha: 1 }
      }
    })
      .composite([{ input: emblemResized, top: padding, left: padding }])
      .webp({ quality: 90 })
      .toFile(path.join(dir, 'ic_launcher_foreground.webp'));

    console.log(`  ✅ ${folder}/ic_launcher*.webp  (${size}x${size})`);
  }

  // ── 3. Drawable splash icon ──────────────────────────────────────
  const drawableSizes = {
    'drawable-mdpi':    128,
    'drawable-hdpi':    192,
    'drawable-xhdpi':   256,
    'drawable-xxhdpi':  384,
    'drawable-xxxhdpi': 512,
  };

  for (const [folder, size] of Object.entries(drawableSizes)) {
    const dir = path.join(ANDROID_RES, folder);
    if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });

    // Check if there's a splashscreen_logo file
    const existingFiles = fs.readdirSync(dir);
    const splashFile = existingFiles.find(f => f.startsWith('splashscreen_logo'));
    
    if (splashFile) {
      await sharp(SOURCE)
        .resize(size, size, {
          fit: 'contain',
          background: { r: 255, g: 255, b: 255, alpha: 1 }
        })
        .webp({ quality: 90 })
        .toFile(path.join(dir, splashFile));
      console.log(`  ✅ ${folder}/${splashFile}  (${size}x${size})`);
    }
  }

  console.log('\n🎉 All icons generated successfully!');
  console.log('📱 The new Lady Justice logo is now your app logo.');
  console.log('🔄 Run "npx expo prebuild --clean" then rebuild the APK to see changes.');
}

generateIcons().catch(err => {
  console.error('❌ Error:', err.message);
  process.exit(1);
});
