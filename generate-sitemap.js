import { SitemapStream } from 'sitemap'
import { createWriteStream } from 'node:fs'

// 1️⃣ Replace with your actual domain
const hostname = 'https://www.lekninhouse.com'

// Create the SitemapStream
const sitemap = new SitemapStream({ hostname })

// 2️⃣ Pipe the stream to your file
const writeStream = createWriteStream('./dist/sitemap.xml')
sitemap.pipe(writeStream)

// 3️⃣ Your defined routes
const links = [
  { url: '/', changefreq: 'daily', priority: 1.0 },
  { url: '/about', changefreq: 'monthly', priority: 0.7 },
]

// 4️⃣ Write each link
links.forEach(link => sitemap.write(link))

// 5️⃣ End the stream
sitemap.end()

writeStream.on('finish', () => {
  console.log('✅ Sitemap generated at dist/sitemap.xml')
})
