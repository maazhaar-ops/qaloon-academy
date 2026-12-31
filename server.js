const http = require('node:http');
const next = require('next');

const port = Number(process.env.PORT || 8080);
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
const dev = process.env.NODE_ENV === 'development';

const app = next({ dev, hostname: host, port });
const handle = app.getRequestHandler();

app
  .prepare()
  .then(() => {
    const server = http.createServer((req, res) => {
      handle(req, res).catch((err) => {
        console.error('Error handling request:', err);
        res.statusCode = 500;
        res.end('Internal Server Error');
      });
    });

    server.listen(port, host, () => {
      console.log(`Qaloon Academy listening on http://localhost:${port}`);
    });
  })
  .catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
