import { Database } from './database.js';
import { extractRouteParams } from './utils/route-params.js';
import { parseQueryParams } from './utils/query-params.js';

const database = new Database();

const routes = [
  {
    method: 'POST',
    pattern: '/tasks',
    handler: async (req, res) => {
      try {
        const { title, description } = req.body;

        if (!title || !description) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ 
            error: 'Campos title e description são obrigatórios' 
          }));
        }

        const newTask = await database.createTask({ title, description });
        res.writeHead(201, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(newTask));
      } catch (error) {
        console.error('Erro ao criar tarefa:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Erro interno do servidor' }));
      }
    }
  },
  {
    method: 'GET',
    pattern: '/tasks',
    handler: async (req, res) => {
      try {
        const queryParams = parseQueryParams(req.url);
        let tasks;

        if (queryParams.search) {
          tasks = await database.searchTasks(queryParams.search);
        } else {
          tasks = await database.getAllTasks();
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(tasks));
      } catch (error) {
        console.error('Erro ao listar tarefas:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Erro interno do servidor' }));
      }
    }
  },
  {
    method: 'PUT',
    pattern: '/tasks/:id',
    handler: async (req, res) => {
      try {
        const routeParams = extractRouteParams(req.url, '/tasks/:id');
        const { id } = routeParams;
        const { title, description } = req.body;

        if (!title || !description) {
          res.writeHead(400, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ 
            error: 'Campos title e description são obrigatórios' 
          }));
        }

        const updatedTask = await database.updateTask(id, { title, description });
        
        if (!updatedTask) {
          res.writeHead(404, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ error: 'Tarefa não encontrada' }));
        }

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(updatedTask));
      } catch (error) {
        console.error('Erro ao atualizar tarefa:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Erro interno do servidor' }));
      }
    }
  },
  {
    method: 'DELETE',
    pattern: '/tasks/:id',
    handler: async (req, res) => {
      try {
        const routeParams = extractRouteParams(req.url, '/tasks/:id');
        const { id } = routeParams;

        const deleted = await database.deleteTask(id);
        
        if (!deleted) {
          res.writeHead(404, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ error: 'Tarefa não encontrada' }));
        }

        res.writeHead(204);
        res.end();
      } catch (error) {
        console.error('Erro ao deletar tarefa:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Erro interno do servidor' }));
      }
    }
  },
  {
    method: 'PATCH',
    pattern: '/tasks/:id/complete',
    handler: async (req, res) => {
      try {
        const routeParams = extractRouteParams(req.url, '/tasks/:id/complete');
        const { id } = routeParams;

        const existingTask = await database.getTaskById(id);
        
        if (!existingTask) {
          res.writeHead(404, { 'Content-Type': 'application/json' });
          return res.end(JSON.stringify({ error: 'Tarefa não encontrada' }));
        }

        const updatedTask = await database.updateTask(id, {
          completed_at: existingTask.completed_at ? null : new Date().toISOString()
        });

        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(updatedTask));
      } catch (error) {
        console.error('Erro ao alternar status da tarefa:', error);
        res.writeHead(500, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: 'Erro interno do servidor' }));
      }
    }
  }
];

export function setupRoutes(req, res) {
  const { method, url } = req;
  const parsedUrl = new URL(url, 'http://localhost');
  const pathname = parsedUrl.pathname;

  const route = routes.find(r => 
    r.method === method && extractRouteParams(pathname, r.pattern)
  );

  if (!route) {
    res.writeHead(404, { 'Content-Type': 'application/json' });
    res.end(JSON.stringify({ error: 'Rota não encontrada' }));
    return;
  }

  route.handler(req, res);
}
