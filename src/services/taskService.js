import { v4 as uuidv4 } from 'uuid';

const TASKS_STORAGE_KEY = 'taskflow_tasks';

export const taskService = {
  getTasks: () => {
    try {
      const tasks = localStorage.getItem(TASKS_STORAGE_KEY);
      return tasks ? JSON.parse(tasks) : [];
    } catch (error) {
      console.error('Error fetching tasks:', error);
      return [];
    }
  },

  saveTasks: (tasks) => {
    try {
      localStorage.setItem(TASKS_STORAGE_KEY, JSON.stringify(tasks));
      return true;
    } catch (error) {
      console.error('Error saving tasks:', error);
      return false;
    }
  },

  createTask: (taskData) => {
    const newTask = {
      id: uuidv4(),
      ...taskData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const tasks = taskService.getTasks();
    const updatedTasks = [newTask, ...tasks];
    taskService.saveTasks(updatedTasks);
    return newTask;
  },

  updateTask: (id, updatedData) => {
    const tasks = taskService.getTasks();
    const updatedTasks = tasks.map(task =>
      task.id === id
        ? { ...task, ...updatedData, updatedAt: new Date().toISOString() }
        : task
    );
    taskService.saveTasks(updatedTasks);
    return updatedTasks.find(task => task.id === id);
  },

  deleteTask: (id) => {
    const tasks = taskService.getTasks();
    const updatedTasks = tasks.filter(task => task.id !== id);
    taskService.saveTasks(updatedTasks);
    return true;
  },

  completeTask: (id) => {
    const tasks = taskService.getTasks();
    const updatedTasks = tasks.map(task =>
      task.id === id
        ? { ...task, status: task.status === 'completed' ? 'pending' : 'completed', updatedAt: new Date().toISOString() }
        : task
    );
    taskService.saveTasks(updatedTasks);
    return updatedTasks.find(task => task.id === id);
  },

  getTaskById: (id) => {
    const tasks = taskService.getTasks();
    return tasks.find(task => task.id === id) || null;
  },

  getStatistics: (tasks) => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'completed').length;
    const pending = tasks.filter(t => t.status === 'pending').length;
    const overdue = tasks.filter(t => {
      if (!t.dueDate || t.status === 'completed') return false;
      return new Date(t.dueDate) < new Date();
    }).length;
    const highPriority = tasks.filter(t => t.priority === 'high').length;
    const mediumPriority = tasks.filter(t => t.priority === 'medium').length;
    const lowPriority = tasks.filter(t => t.priority === 'low').length;
    const completionRate = total === 0 ? 0 : Math.round((completed / total) * 100);

    return { total, completed, pending, overdue, highPriority, mediumPriority, lowPriority, completionRate };
  },

  filterTasks: (tasks, filters) => {
    let filtered = [...tasks];

    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(query) ||
        task.description?.toLowerCase().includes(query)
      );
    }

    if (filters.priority && filters.priority !== 'all') {
      filtered = filtered.filter(task => task.priority === filters.priority);
    }

    if (filters.status && filters.status !== 'all') {
      filtered = filtered.filter(task => task.status === filters.status);
    }

    return filtered;
  },
};

export default taskService;