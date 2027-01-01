const http = require('http');
const port = process.env.PORT || 3000;
const started = new Date();
const server = http.createServer((req, res) => {
  if (req.url === '/health') {
    res.writeHead(200, { 'Content-Type': 'application/json; charset=utf-8' });
    res.end(JSON.stringify({ ok: true, uptime_seconds: Math.floor((Date.now() - started) / 1000) }));
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end('<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><title>乌萨奇的小站</title></head><body style="font-family:system-ui;background:#101418;color:#d7dee6;text-align:center;padding-top:20vh"><h1 style="color:#37c8d9">乌萨奇的小站</h1><p>部署成功，机器活着。</p></body></html>');
});
server.listen(port, () => console.log('listening on ' + port));
