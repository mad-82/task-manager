import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiCalendar, FiClock, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import DashboardCards from '../components/DashboardCards';
import Charts from '../components/Charts';

const Dashboard = () => {
  const { user } = useAuth();
  const { tasks, getStatistics, loading } = useTasks();
  const [stats, setStats] = useState({
    total: 0,
    completed: 0,
    pending: 0,
    overdue: 0,
    completionRate: 0,
    highPriority: 0,
    mediumPriority: 0,
    lowPriority: 0,
  });

  useEffect(() => {
    setStats(getStatistics());
  }, [tasks, getStatistics]);

  const recentTasks = tasks
    .slice()
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, 5);

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'text-red-400 bg-red-400/10 border-red-400/20',
      medium: 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20',
      low: 'text-green-400 bg-green-400/10 border-green-400/20',
    };
    return colors[priority] || colors.low;
  };

  const getStatusColor = (status) => {
    return status === 'completed' 
      ? 'text-[#22C55E] bg-[#22C55E]/10 border-[#22C55E]/20'
      : 'text-[#C0C0C0] bg-[#C0C0C0]/10 border-[#C0C0C0]/20';
  };

  const formatDate = (date) => {
    if (!date) return 'No due date';
    return new Date(date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  const getTimeAgo = (date) => {
    const now = new Date();
    const past = new Date(date);
    const diff = Math.floor((now - past) / 1000 / 60);

    if (diff < 1) return 'Just now';
    if (diff < 60) return `${diff}m ago`;
    if (diff < 1440) return `${Math.floor(diff / 60)}h ago`;
    return `${Math.floor(diff / 1440)}d ago`;
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        <div>
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-3xl font-bold text-white"
          >
            Welcome back, {user?.name?.split(' ')[0] || 'User'} 👋
          </motion.h1>
          <p className="text-[#C0C0C0]/60 text-sm mt-1">
            Here's an overview of your task management
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-2 bg-[#1E1E1E] rounded-lg border border-[#C0C0C0]/10">
            <FiCalendar className="text-[#22C55E]" size={16} />
            <span className="text-sm text-[#C0C0C0]">
              {new Date().toLocaleDateString('en-US', {
                weekday: 'short',
                month: 'short',
                day: 'numeric',
                year: 'numeric',
              })}
            </span>
          </div>
        </div>
      </div>

      <DashboardCards stats={stats} />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Charts tasks={tasks} />
        </div>
        <div className="bg-[#1E1E1E] rounded-xl border border-[#C0C0C0]/10 p-6">
          <h3 className="text-sm font-semibold text-white mb-4 flex items-center gap-2">
            <FiClock className="text-[#22C55E]" size={16} />
            Recent Activity
          </h3>
          <div className="space-y-3">
            {loading ? (
              <div className="text-center py-8">
                <div className="w-6 h-6 border-2 border-[#22C55E] border-t-transparent rounded-full animate-spin mx-auto"></div>
                <p className="text-[#C0C0C0]/40 text-sm mt-2">Loading...</p>
              </div>
            ) : recentTasks.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-[#C0C0C0]/40 text-sm">No recent activity</p>
              </div>
            ) : (
              recentTasks.map((task, index) => (
                <motion.div
                  key={task.id}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-start gap-3 p-3 bg-[#0F0F0F] rounded-lg border border-[#C0C0C0]/5 hover:border-[#C0C0C0]/10 transition-colors"
                >
                  <div className="mt-1">
                    {task.status === 'completed' ? (
                      <FiCheckCircle className="text-[#22C55E]" size={16} />
                    ) : task.dueDate && new Date(task.dueDate) < new Date() ? (
                      <FiAlertCircle className="text-red-400" size={16} />
                    ) : (
                      <FiClock className="text-[#C0C0C0]/40" size={16} />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm text-white truncate">{task.title}</p>
                      <span className="text-xs text-[#C0C0C0]/40 flex-shrink-0">
                        {getTimeAgo(task.createdAt)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${getPriorityColor(task.priority)}`}>
                        {task.priority}
                      </span>
                      <span className={`text-xs px-2 py-0.5 rounded-full border ${getStatusColor(task.status)}`}>
                        {task.status}
                      </span>
                      {task.dueDate && (
                        <span className="text-xs text-[#C0C0C0]/40">
                          {formatDate(task.dueDate)}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;