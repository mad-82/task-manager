import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiX, FiCalendar, FiFlag, FiAlignLeft, FiType } from 'react-icons/fi';
import { useTasks } from '../context/TaskContext';

const TaskForm = ({ task, onClose }) => {
  const { addTask, editTask } = useTasks();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title || '',
        description: task.description || '',
        priority: task.priority || 'medium',
        dueDate: task.dueDate || '',
      });
    }
  }, [task]);

  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) {
      newErrors.title = 'Title is required';
    }
    if (formData.title.length > 100) {
      newErrors.title = 'Title must be less than 100 characters';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    const data = {
      title: formData.title.trim(),
      description: formData.description.trim(),
      priority: formData.priority,
      dueDate: formData.dueDate || null,
    };

    if (task) {
      await editTask(task.id, data);
    } else {
      await addTask(data);
    }
    setLoading(false);
    onClose();
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <label className="block text-sm font-medium text-[#C0C0C0]/80 mb-1.5">
          Task Title *
        </label>
        <div className="relative">
          <FiType className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C0C0C0]/40" size={18} />
          <input
            type="text"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter task title..."
            className={`input-premium w-full pl-10 pr-4 py-3 rounded-lg ${
              errors.title ? 'border-red-500/50' : ''
            }`}
          />
        </div>
        {errors.title && (
          <p className="text-red-400 text-xs mt-1">{errors.title}</p>
        )}
      </div>

      <div>
        <label className="block text-sm font-medium text-[#C0C0C0]/80 mb-1.5">
          Description
        </label>
        <div className="relative">
          <FiAlignLeft className="absolute left-3 top-3 text-[#C0C0C0]/40" size={18} />
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Add a description..."
            rows="3"
            className="input-premium w-full pl-10 pr-4 py-3 rounded-lg resize-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-[#C0C0C0]/80 mb-1.5">
            Priority
          </label>
          <div className="relative">
            <FiFlag className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C0C0C0]/40" size={18} />
            <select
              name="priority"
              value={formData.priority}
              onChange={handleChange}
              className="input-premium w-full pl-10 pr-4 py-3 rounded-lg appearance-none cursor-pointer"
            >
              <option value="low">Low</option>
              <option value="medium">Medium</option>
              <option value="high">High</option>
            </select>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-[#C0C0C0]/80 mb-1.5">
            Due Date
          </label>
          <div className="relative">
            <FiCalendar className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C0C0C0]/40" size={18} />
            <input
              type="date"
              name="dueDate"
              value={formData.dueDate}
              onChange={handleChange}
              className="input-premium w-full pl-10 pr-4 py-3 rounded-lg"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-3 pt-2">
        <button
          type="submit"
          disabled={loading}
          className="btn-primary flex-1 py-3 flex items-center justify-center gap-2"
        >
          {loading ? (
            <>
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              {task ? 'Updating...' : 'Creating...'}
            </>
          ) : (
            <>{task ? 'Update Task' : 'Create Task'}</>
          )}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="btn-secondary flex-1 py-3"
        >
          Cancel
        </button>
      </div>
    </form>
  );
};

export default TaskForm;