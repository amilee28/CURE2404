// Paper Everything — optional local submission inbox.
// Serves the self-contained index.html and accepts /ideas POSTs into 投稿箱/.
//
// Run:  node server.cjs
// Open: http://127.0.0.1:4311/
//
// If you simply open index.html directly (file://), the game still works;
// the submission form falls back to downloading a .txt file instead.
const http = require('node:http')
const fs = require('node:fs')
const path = require('node:path')

const PORT = Number(process.env.PORT) || 4311
const ROOT = __dirname
const INBOX = path.join(ROOT, '投稿箱')
if (!fs.existsSync(INBOX)) fs.mkdirSync(INBOX, { recursive: true })

http.createServer(async (req, res) => {
  const host = req.headers.host
  const expected = '127.0.0.1:' + PORT
  const end = (status, body = '', type = 'text/plain') => {
    res.writeHead(status, {
      'Content-Type': type + '; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY'
    })
    res.end(body)
  }
  try {
    if (host !== expected) return end(403)

    if (req.url === '/' && req.method === 'GET') {
      const page = await fs.promises.readFile(path.join(ROOT, 'index.html'), 'utf8')
      return end(200, page.replace('<head>', '<head><meta name="paper-inbox">'), 'text/html')
    }

    if (req.method !== 'POST' || req.url !== '/ideas') return end(404)
    if (req.headers.origin !== 'http://' + expected ||
        req.headers['content-type'] !== 'application/json') return end(403)

    let size = 0
    const bytes = []
    for await (const part of req) {
      size += part.length
      if (size > 12000) return end(413)
      bytes.push(part)
    }

    let data
    try { data = JSON.parse(Buffer.concat(bytes)) } catch { return end(400) }
    for (const [key, max] of [['object', 60], ['story', 1200]]) {
      if (typeof data?.[key] !== 'string' || !data[key].trim() || data[key].length > max) {
        return end(400)
      }
    }

    const crypto = require('node:crypto')
    const name = Date.now() + '-' + crypto.randomUUID() + '.txt'
    await fs.promises.writeFile(
      path.join(INBOX, name),
      data.object.trim() + '\n\n' + data.story.trim() + '\n',
      { flag: 'wx', mode: 0o600 }
    )
    end(201, '{"ok":true}', 'application/json')
  } catch {
    if (!res.headersSent) end(500)
  }
}).listen(PORT, '127.0.0.1', () => {
  console.log('Paper Everything  http://127.0.0.1:' + PORT + '/  -> 投稿箱/')
})
