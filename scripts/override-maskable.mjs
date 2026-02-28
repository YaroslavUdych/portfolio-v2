import fs from 'node:fs'
import path from 'node:path'

const src = path.resolve('public/icon-maskable.png')
const dest = path.resolve('public/maskable-icon-512x512.png')

if (!fs.existsSync(src)) {
  console.error(`Missing ${src}`)
  process.exit(1)
}

fs.copyFileSync(src, dest)
console.log(`✔ maskable icon overridden: ${dest}`)
