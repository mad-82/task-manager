import React, { createContext, useState, useContext, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid';
import toast from 'react-hot-toast';

const TaskContext = createContext();

export const useTasks = () => {
  const context = useContext(TaskContext);

  if (!context) {
    throw new Error('useTasks must be used within a TaskProvider');
  }

  return context;
};

export const TaskProvider = ({ children }) => {

  // LocalStorage se pehle hi data load hoga
  const [tasks, setTasks] = useState(() => {
    try {
      const storedTasks = localStorage.getItem('taskflow_tasks');
      return storedTasks ? JSON.parse(storedTasks) : [];
    } catch (error) {
      console.error('Error loading tasks:', error);
      return [];
    }
  });

  const [loading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [sortBy, setSortBy] = useState('createdAt');
  const [sortOrder, setSortOrder] = useState('desc');

  // Har change par data save hoga
  useEffect(() => {
    localStorage.setItem(
      'taskflow_tasks',
      JSON.stringify(tasks)
    );
  }, [tasks]);

  const addTask = (taskData) => {
    const newTask = {
      id: uuidv4(),
      ...taskData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setTasks(prev => [newTask, ...prev]);
    toast.success('Task created successfully!');
    return newTask;
  };

  const editTask = (id, updatedData) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? {
              ...task,
              ...updatedData,
              updatedAt: new Date().toISOString(),
            }
          : task
      )
    );

    toast.success('Task updated successfully!');
  };

  const deleteTask = (id) => {
    setTasks(prev =>
      prev.filter(task => task.id !== id)
    );

    toast.success('Task deleted successfully!');
  };

  const completeTask = (id) => {
    setTasks(prev =>
      prev.map(task =>
        task.id === id
          ? {
              ...task,
              status:
                task.status === 'completed'
                  ? 'pending'
                  : 'completed',
              updatedAt: new Date().toISOString(),
            }
          : task
      )
    );

    toast.success('Task status updated!');
  };

  const getTaskById = (id) => {
    return tasks.find(task => task.id === id);
  };

  const getFilteredTasks = () => {
    let filtered = [...tasks];

    if (searchQuery) {
      const query = searchQuery.toLowerCase();

      filtered = filtered.filter(task =>
        task.title.toLowerCase().includes(query) ||
        task.description?.toLowerCase().includes(query)
      );
    }

    if (filterPriority !== 'all') {
      filtered = filtered.filter(
        task => task.priority === filterPriority
      );
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(
        task => task.status === filterStatus
      );
    }

    filtered.sort((a, b) => {
      let compareA = a[sortBy];
      let compareB = b[sortBy];

      if (sortBy === 'dueDate') {
        compareA = compareA
          ? new Date(compareA).getTime()
          : 0;

        compareB = compareB
          ? new Date(compareB).getTime()
          : 0;
      } else if (sortBy === 'priority') {
        const priorityOrder = {
          high: 3,
          medium: 2,
          low: 1,
        };

        compareA = priorityOrder[compareA] || 0;
        compareB = priorityOrder[compareB] || 0;
      }

      return sortOrder === 'asc'
        ? compareA > compareB
          ? 1
          : -1
        : compareA < compareB
        ? 1
        : -1;
    });

    return filtered;
  };

  const getStatistics = () => {
    const total = tasks.length;
    const completed = tasks.filter(
      t => t.status === 'completed'
    ).length;

    const pending = tasks.filter(
      t => t.status === 'pending'
    ).length;

    const overdue = tasks.filter(t => {
      if (!t.dueDate || t.status === 'completed') {
        return false;
      }

      return new Date(t.dueDate) < new Date();
    }).length;

    const highPriority = tasks.filter(
      t => t.priority === 'high'
    ).length;

    const mediumPriority = tasks.filter(
      t => t.priority === 'medium'
    ).length;

    const lowPriority = tasks.filter(
      t => t.priority === 'low'
    ).length;

    const completionRate =
      total === 0
        ? 0
        : Math.round((completed / total) * 100);

    return {
      total,
      completed,
      pending,
      overdue,
      highPriority,
      mediumPriority,
      lowPriority,
      completionRate,
    };
  };

  const value = {
    tasks,
    loading,
    searchQuery,
    setSearchQuery,
    filterPriority,
    setFilterPriority,
    filterStatus,
    setFilterStatus,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
    addTask,
    editTask,
    deleteTask,
    completeTask,
    getTaskById,
    getFilteredTasks,
    getStatistics,
  };

  return (
    <TaskContext.Provider value={value}>
      {children}
    </TaskContext.Provider>
  );
};