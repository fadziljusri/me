// Minimal static server for the generated site (used by `npm run preview` and Playwright).
import { createServer } from 'node:http'
import { readFile, stat } from 'node:fs/promises'
import { extname, join, normalize } from 'node:path'
import { gzipSync } from 'node:zlib'

const root = join(import.meta.dirname, '..', '.output', 'public')
const port = Number(process.env.PORT ?? 4173)
const types = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp',
  '.svg': 'image/svg+xml', '.ico': 'image/x-icon', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain',
}

async function resolve(urlPath) {
  const file = join(root, normalize(decodeURIComponent(urlPath)).replace(/^(\.\.[/\\])+/, ''))
  try {
    const info = await stat(file)
    return info.isDirectory() ? join(file, 'index.html') : file
  }
  catch {
    return join(file + '.html')
  }
}

createServer(async (req, res) => {
  const path = new URL(req.url, 'http://localhost').pathname
  try {
    const file = await resolve(path)
    let body = await readFile(file)
    const type = types[extname(file)] ?? 'application/octet-stream'
    const headers = { 'content-type': type }
    // Compress text responses like Netlify does, so local measurements match production
    if (/text|javascript|json|xml|svg/.test(type) && /\bgzip\b/.test(req.headers['accept-encoding'] ?? '')) {
      body = gzipSync(body)
      headers['content-encoding'] = 'gzip'
    }
    res.writeHead(200, headers)
    res.end(body)
  }
  catch {
    const body = await readFile(join(root, '404.html')).catch(() => 'Not found')
    res.writeHead(404, { 'content-type': 'text/html; charset=utf-8' })
    res.end(body)
  }
}).listen(port, () => console.log(`Serving .output/public at http://localhost:${port}`))
