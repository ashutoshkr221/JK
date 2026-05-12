const http = require('node:http');

function greeting(name = 'world') {
  return `Hello, ${name}!`;
}

const port = Number(process.env.PORT) || 3000;

if (require.main === module) {
  const server = http.createServer((_req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(greeting('JK'));
  });
  server.listen(port, () => console.log(`JK listening on ${port}`));
}

module.exports = { greeting };
