import { SitemapStream, streamToPromise } from 'sitemap'
import { existsSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'

// 1️⃣ Replace with your actual domain
const hostname = 'https://www.theehela.com'

// 3️⃣ Your defined routes
const links = [
  { url: '/', changefreq: 'daily', priority: 1.0 },
  { url: '/about', changefreq: 'monthly', priority: 0.7 },
]

// Create the SitemapStream
const sitemap = new SitemapStream({ hostname })

// Write each link
links.forEach(link => sitemap.write(link))
sitemap.end()

const xml = await streamToPromise(sitemap).then(data => data.toString())

// Always write to /public so Vite copies it to /dist during build
const publicPath = resolve('public', 'sitemap.xml')
writeFileSync(publicPath, xml)

// If /dist exists (e.g. post-build), also write there for convenience
const distDir = resolve('dist')
if (existsSync(distDir)) {
  const distPath = resolve('dist', 'sitemap.xml')
  writeFileSync(distPath, xml)
}

console.log('✅ Sitemap generated at public/sitemap.xml')
