import http from 'node:http';

const server = http.createServer(async (req, res) => {
  if (req.method === 'POST' && req.url === '/export') {
    let body = '';
    for await (const chunk of req) body += chunk;
    const payload = body ? JSON.parse(body) : {};
    console.log('SF payload:', payload);

    const response = { ok: true, received: payload, at: new Date().toISOString() };
    res.writeHead(200, { 'content-type': 'application/json' });
    res.end(JSON.stringify(response));
  } else if (req.method === 'GET' && req.url === '/') {
    res.writeHead(200, { 'content-type': 'text/plain' });
    res.end('kb-export-webhook up');
  } else {
    res.writeHead(404).end();
  }
});

const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`Webhook ready on :${port}`));
