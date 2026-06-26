import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiPlus, FiSearch, FiFilter, FiArrowUp, FiArrowDown } from 'react-icons/fi';
import { useTasks } from '../context/TaskContext';
import TaskCard from '../components/TaskCard';
import TaskForm from '../components/TaskForm';
import Modal from '../components/Modal';
import SearchBar from '../components/SearchBar';
import FilterBar from '../components/FilterBar';
import Loader from '../components/Loader';

const Tasks = () => {
  const { tasks, loading, getFilteredTasks } = useTasks();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [viewMode, setViewMode] = useState('list');

  const filteredTasks = getFilteredTasks();

  const handleEdit = (task) => {
    setEditingTask(task);
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTask(null);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold text-white">Tasks</h1>
          <p className="text-[#C0C0C0]/60 text-sm mt-1">
            Manage and organize your tasks efficiently
          </p>
        </div>
        <button
          onClick={() => setIsModalOpen(true)}
          className="btn-primary flex items-center gap-2 px-4 py-2.5"
        >
          <FiPlus size={18} />
          Add Task
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <SearchBar />
        </div>
        <div className="flex items-center gap-2">
          <FilterBar />
        </div>
      </div>

      {loading ? (
        <Loader />
      ) : filteredTasks.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-6xl mb-4">📋</div>
          <h3 className="text-xl font-semibold text-white mb-2">No tasks found</h3>
          <p className="text-[#C0C0C0]/60 text-sm">
            {tasks.length === 0 
              ? 'Get started by creating your first task!' 
              : 'Try adjusting your search or filters'}
          </p>
          {tasks.length === 0 && (
            <button
              onClick={() => setIsModalOpen(true)}
              className="btn-primary mt-4 inline-flex items-center gap-2"
            >
              <FiPlus size={18} />
              Create Task
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <AnimatePresence>
            {filteredTasks.map((task, index) => (
              <motion.div
                key={task.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ delay: index * 0.05 }}
              >
                <TaskCard task={task} onEdit={handleEdit} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}

      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingTask ? 'Edit Task' : 'Create New Task'}
      >
        <TaskForm
          task={editingTask}
          onClose={handleCloseModal}
        />
      </Modal>
    </div>
  );
};

export default Tasks;