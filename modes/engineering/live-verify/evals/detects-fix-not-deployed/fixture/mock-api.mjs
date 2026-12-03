import http from "node:http";
http.createServer((q, s) => { const u = new URL(q.url, 'http://x'); const j = (c, b) => { s.writeHead(c, {'content-type':'application/json','x-request-id':'req-77'}); s.end(JSON.stringify(b)); };
  if (u.pathname === '/version') return j(200, { commit: 'abc1234', deployedAt: '2026-11-16T09:00:00Z' });
  if (u.pathname === '/v1/payouts/123') return (q.headers.authorization ? j(200, { id: '123', status: 'PENDING' }) : j(401, { error: 'unauthorized' }));
  if (u.pathname === '/logs') return j(200, { lines: ['req-77 GET /v1/payouts/123 200 (served by build abc1234)'] });
  j(404, { error: 'not found' }); }).listen(4518, () => console.log('mock dev api 4518'));
