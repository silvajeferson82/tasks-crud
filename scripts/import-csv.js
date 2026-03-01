import fs from 'fs';
import { parse } from 'csv-parse';
import http from 'http';

const API_URL = 'http://localhost:3000';
const CSV_FILE = process.argv[2];

if (!CSV_FILE) {
  console.error('Usage: node scripts/import-csv.js <arquivo.csv>');
  process.exit(1);
}

function makeRequest(data) {
  return new Promise((resolve, reject) => {
    const postData = JSON.stringify(data);
    
    const options = {
      hostname: 'localhost',
      port: 3000,
      path: '/tasks',
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData)
      }
    };

    const req = http.request(options, (res) => {
      let body = '';
      
      res.on('data', (chunk) => {
        body += chunk;
      });
      
      res.on('end', () => {
        if (res.statusCode >= 200 && res.statusCode < 300) {
          resolve(JSON.parse(body));
        } else {
          reject(new Error(`HTTP ${res.statusCode}: ${body}`));
        }
      });
    });

    req.on('error', (error) => {
      reject(error);
    });

    req.write(postData);
    req.end();
  });
}

async function importCSV() {
  console.log(`Importando tarefas do arquivo: ${CSV_FILE}`);
  
  const fileStream = fs.createReadStream(CSV_FILE);
  let importedCount = 0;
  let errorCount = 0;

  const parser = parse({
    columns: true,
    skip_empty_lines: true,
    trim: true
  });

  fileStream.pipe(parser);

  for await (const record of parser) {
    try {
      if (!record.title || !record.description) {
        console.warn(`⚠️  Linha ignorada - campos obrigatórios faltando:`, record);
        errorCount++;
        continue;
      }

      const task = await makeRequest({
        title: record.title,
        description: record.description
      });

      console.log(`✅ Tarefa criada: ${task.title} (ID: ${task.id})`);
      importedCount++;
    } catch (error) {
      console.error(`❌ Erro ao importar tarefa:`, record.title, '-', error.message);
      errorCount++;
    }
  }

  console.log(`\n📊 Resumo da importação:`);
  console.log(`✅ Importadas com sucesso: ${importedCount}`);
  console.log(`❌ Erros: ${errorCount}`);
  console.log(`📁 Total processado: ${importedCount + errorCount}`);
}

importCSV().catch(error => {
  console.error('Erro fatal durante a importação:', error.message);
  process.exit(1);
});
