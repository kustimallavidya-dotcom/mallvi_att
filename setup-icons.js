const fs = require('fs')
const path = require('path')

// This script copies the generated icon to the public/icons folder.
// Run it ONCE after npm install: node setup-icons.js

const iconSrc = path.join(__dirname, '..', '..', '..', '..', '.gemini', 'antigravity-ide', 'brain', '42f34fc4-7ff3-456b-ac81-6d371dc81479', 'akhada_icon_512_1784306131180.png')

const dest512 = path.join(__dirname, 'public', 'icons', 'icon-512.png')
const dest192 = path.join(__dirname, 'public', 'icons', 'icon-192.png')

// Ensure icons dir exists
fs.mkdirSync(path.join(__dirname, 'public', 'icons'), { recursive: true })

if (fs.existsSync(iconSrc)) {
  fs.copyFileSync(iconSrc, dest512)
  fs.copyFileSync(iconSrc, dest192)
  console.log('✅ Icons copied successfully!')
} else {
  // Create a minimal placeholder PNG (1x1 transparent pixel) so the build doesn't fail
  // The user should replace these with real icons.
  const minimalPng = Buffer.from(
    'iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==',
    'base64'
  )
  fs.writeFileSync(dest512, minimalPng)
  fs.writeFileSync(dest192, minimalPng)
  console.log('⚠️  Icon source not found. Placeholder icons written. Replace public/icons/icon-192.png and icon-512.png with real icons.')
}
