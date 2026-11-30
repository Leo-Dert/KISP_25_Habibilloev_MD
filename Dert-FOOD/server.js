const http = require('http');
const fs = require('fs');
const path = require('path');

const BASE = '/KISP_25_Habibilloev_MD';
const ROOT = path.join(__dirname, 'dist');
const types = {
    '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css',
    '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml',
    '.ico': 'image/x-icon', '.json': 'application/json', '.txt': 'text/plain'
};

http.createServer((req, res) => {
    let url = decodeURIComponent(req.url.split('?')[0]);
    if (url.startsWith(BASE)) url = url.slice(BASE.length) || '/';
    let file = path.join(ROOT, url);
    if (url.endsWith('/')) file = path.join(file, 'index.html');
    fs.readFile(file, (err, data) => {
        if (err) {
            return fs.readFile(path.join(ROOT, 'index.html'), (e2, d2) => {
                if (e2) { res.writeHead(404); return res.end('Not found'); }
                res.writeHead(200, { 'Content-Type': 'text/html' });
                res.end(d2);
            });
        }
        res.writeHead(200, { 'Content-Type': types[path.extname(file).toLowerCase()] || 'application/octet-stream' });
        res.end(data);
    });
}).listen(3000, () => console.log('Serving: http://localhost:3000' + BASE + '/'));
