const http = require('http');
const fs = require('fs');
const path = require('path');

let jsonArray = []; // In-memory storage

const server = http.createServer((req, res) => {
  if (req.method === 'GET') {
    if (req.url === '/') {
      fs.readFile('./public/index.html', (err, data) => {
        if (err) {
          res.writeHead(500);
          return res.end('Error loading index.html');
        }
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(data);
      });
    } else if (req.url === '/script.js') {
      fs.readFile('./public/script.js', (err, data) => {
        res.writeHead(200, { 'Content-Type': 'application/javascript' });
        res.end(data);
      });
    } else if (req.url === '/data') {
      res.writeHead(200, { 'Content-Type': 'application/json' });
      res.end(JSON.stringify(jsonArray));
    } else {
      res.writeHead(404);
      res.end('Not found');
    }
  }

  // Handle POST
  else if (req.method === 'POST' && req.url === '/submit') {
    let body = '';
    req.on('data', chunk => {
      body += chunk.toString();
    });

    req.on('end', () => {
      const { firstName, lastName } = JSON.parse(body);
      if (firstName && lastName) {
        jsonArray.push({ FirstName: firstName, LastName: lastName });
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ message: 'Saved' }));
      } else {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Missing name' }));
      }
    });
  }
});

server.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
