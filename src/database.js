import fs from 'fs/promises';
import { randomUUID } from 'crypto';

export class Database {
  constructor(filePath = './db.json') {
    this.filePath = filePath;
  }

  async read() {
    try {
      const data = await fs.readFile(this.filePath, 'utf-8');
      return JSON.parse(data);
    } catch (error) {
      if (error.code === 'ENOENT') {
        return { tasks: [] };
      }
      throw error;
    }
  }

  async write(data) {
    await fs.writeFile(this.filePath, JSON.stringify(data, null, 2));
  }

  async createTask(taskData) {
    const db = await this.read();
    const newTask = {
      id: randomUUID(),
      title: taskData.title,
      description: taskData.description,
      completed_at: null,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    };
    
    db.tasks.push(newTask);
    await this.write(db);
    return newTask;
  }

  async getAllTasks() {
    const db = await this.read();
    return db.tasks;
  }

  async getTaskById(id) {
    const db = await this.read();
    return db.tasks.find(task => task.id === id);
  }

  async updateTask(id, updateData) {
    const db = await this.read();
    const taskIndex = db.tasks.findIndex(task => task.id === id);
    
    if (taskIndex === -1) {
      return null;
    }

    db.tasks[taskIndex] = {
      ...db.tasks[taskIndex],
      ...updateData,
      updated_at: new Date().toISOString()
    };

    await this.write(db);
    return db.tasks[taskIndex];
  }

  async deleteTask(id) {
    const db = await this.read();
    const taskIndex = db.tasks.findIndex(task => task.id === id);
    
    if (taskIndex === -1) {
      return false;
    }

    db.tasks.splice(taskIndex, 1);
    await this.write(db);
    return true;
  }

  async searchTasks(query) {
    const db = await this.read();
    return db.tasks.filter(task => {
      const titleMatch = task.title.toLowerCase().includes(query.toLowerCase());
      const descriptionMatch = task.description.toLowerCase().includes(query.toLowerCase());
      return titleMatch || descriptionMatch;
    });
  }
}
