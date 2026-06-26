import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiEdit2, FiTrash2, FiCheck, FiClock, FiCalendar } from 'react-icons/fi';
import { useTasks } from '../context/TaskContext';
import PriorityBadge from './PriorityBadge';
import toast from 'react-hot-toast';

const TaskCard = ({ task, onEdit }) => {
  const { deleteTask, completeTask } = useTasks();
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      setIsDeleting(true);
      await deleteTask(task.id);
      setIsDeleting(false);
    }
  };

  const handleComplete = () => {
    completeTask(task.id);
  };

  const formatDate = (date) => {
    if (!date) return 'No due date';
    const d = new Date(date);
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    
    if (d.toDateString() === today.toDateString()) {
      return 'Today';
    } else if (d.toDateString() === tomorrow.toDateString()) {
      return 'Tomorrow';
    } else {
      return d.toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      });
    }
  };

  const isOverdue = () => {
    if (!task.dueDate || task.status === 'completed') return false;
    return new Date(task.dueDate) < new Date();
  };

  const getStatusColor = () => {
    if (task.status === 'completed') return 'border-[#22C55E]/30 bg-[#22C55E]/5';
    if (isOverdue()) return 'border-red-400/30 bg-red-400/5';
    return 'border-[#C0C0C0]/10 bg-[#1E1E1E]';
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      className={`card-gradient rounded-xl border p-4 transition-all duration-300 ${getStatusColor()}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <button
              onClick={handleComplete}
              className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all duration-200 flex-shrink-0 ${
                task.status === 'completed'
                  ? 'bg-[#22C55E] border-[#22C55E]'
                  : 'border-[#C0C0C0]/30 hover:border-[#22C55E]'
              }`}
            >
              {task.status === 'completed' && (
                <FiCheck className="text-white" size={12} />
              )}
            </button>
            <h3 className={`text-sm font-medium truncate ${
              task.status === 'completed' ? 'text-[#C0C0C0]/40 line-through' : 'text-white'
            }`}>
              {task.title}
            </h3>
          </div>
          
          {task.description && (
            <p className={`text-xs mt-1 line-clamp-2 ${
              task.status === 'completed' ? 'text-[#C0C0C0]/30' : 'text-[#C0C0C0]/60'
            }`}>
              {task.description}
            </p>
          )}
        </div>
        
        <div className="flex items-center gap-1 flex-shrink-0">
          <button
            onClick={() => onEdit(task)}
            className="p-1.5 rounded-lg hover:bg-[#C0C0C0]/10 text-[#C0C0C0]/40 hover:text-[#C0C0C0] transition-colors"
          >
            <FiEdit2 size={14} />
          </button>
          <button
            onClick={handleDelete}
            disabled={isDeleting}
            className="p-1.5 rounded-lg hover:bg-red-500/10 text-[#C0C0C0]/40 hover:text-red-400 transition-colors"
          >
            <FiTrash2 size={14} />
          </button>
        </div>
      </div>

      <div className="flex items-center gap-3 mt-3 flex-wrap">
        <PriorityBadge priority={task.priority} />
        
        {task.status === 'completed' ? (
          <span className="text-xs px-2 py-0.5 rounded-full bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/20">
            Completed
          </span>
        ) : isOverdue() ? (
          <span className="text-xs px-2 py-0.5 rounded-full bg-red-400/10 text-red-400 border border-red-400/20 flex items-center gap-1">
            <FiClock size={12} />
            Overdue
          </span>
        ) : (
          <span className="text-xs px-2 py-0.5 rounded-full bg-[#C0C0C0]/10 text-[#C0C0C0]/60 border border-[#C0C0C0]/10">
            Pending
          </span>
        )}

        {task.dueDate && (
          <span className={`text-xs flex items-center gap-1 ${
            isOverdue() && task.status !== 'completed'
              ? 'text-red-400'
              : 'text-[#C0C0C0]/40'
          }`}>
            <FiCalendar size={12} />
            {formatDate(task.dueDate)}
          </span>
        )}
      </div>

      <div className="mt-3 pt-3 border-t border-[#C0C0C0]/5 flex items-center justify-between">
        <span className="text-xs text-[#C0C0C0]/30">
          Created {new Date(task.createdAt).toLocaleDateString()}
        </span>
        {task.updatedAt && task.updatedAt !== task.createdAt && (
          <span className="text-xs text-[#C0C0C0]/20">
            Updated
          </span>
        )}
      </div>
    </motion.div>
  );
};

export default TaskCard;