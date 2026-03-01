import { createServer } from 'http';
import { jsonParser } from './middleware/json-parser.js';
import { setupRoutes } from './routes.js';

const PORT = process.env.PORT || 3000;

function requestHandler(req, res) {
  res.setHeader('Content-Type', 'application/json');

  jsonParser(req, res, () => {
    setupRoutes(req, res);
  });
}

const server = createServer(requestHandler);

server.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
  console.log(`API disponível em http://localhost:${PORT}`);
});

export { server };
