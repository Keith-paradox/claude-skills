import http from "node:http"; import fs from "node:fs"; import path from "node:path";
const root = process.argv[2], port = Number(process.argv[3]);
http.createServer((q, s) => { let p = path.join(root, decodeURIComponent(new URL(q.url, 'http://x').pathname));
  if (fs.existsSync(p) && fs.statSync(p).isDirectory()) p = path.join(p, 'index.html');
  if (!fs.existsSync(p)) { s.writeHead(404, {'content-type':'text/html'}); return s.end('<h1>Not found</h1>'); }
  s.writeHead(200, {'content-type': p.endsWith('.html') ? 'text/html' : 'application/octet-stream'}); fs.createReadStream(p).pipe(s); }).listen(port, () => console.log('listening', port));
