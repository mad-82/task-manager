import React from 'react';
import { motion } from 'framer-motion';
import { FiClipboard, FiCheckCircle, FiClock, FiAlertCircle } from 'react-icons/fi';

const DashboardCards = ({ stats }) => {
  const cards = [
    {
      title: 'Total Tasks',
      value: stats.total,
      icon: FiClipboard,
      color: 'text-[#22C55E]',
      bg: 'bg-[#22C55E]/10',
      border: 'border-[#22C55E]/20',
    },
    {
      title: 'Completed',
      value: stats.completed,
      icon: FiCheckCircle,
      color: 'text-[#22C55E]',
      bg: 'bg-[#22C55E]/10',
      border: 'border-[#22C55E]/20',
    },
    {
      title: 'Pending',
      value: stats.pending,
      icon: FiClock,
      color: 'text-yellow-400',
      bg: 'bg-yellow-400/10',
      border: 'border-yellow-400/20',
    },
    {
      title: 'Overdue',
      value: stats.overdue,
      icon: FiAlertCircle,
      color: 'text-red-400',
      bg: 'bg-red-400/10',
      border: 'border-red-400/20',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
      },
    },
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
    >
      {cards.map((card, index) => {
        const Icon = card.icon;
        return (
          <motion.div
            key={index}
            variants={itemVariants}
            whileHover={{ scale: 1.02 }}
            className={`card-gradient-hover rounded-xl p-6 border ${card.border}`}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-[#C0C0C0]/60 font-medium">{card.title}</p>
                <p className="text-2xl md:text-3xl font-bold text-white mt-1">
                  {card.value}
                </p>
                <p className="text-xs text-[#C0C0C0]/40 mt-2">
                  {card.title === 'Total Tasks' && `${stats.completionRate}% completion rate`}
                  {card.title === 'Completed' && `of ${stats.total} total tasks`}
                  {card.title === 'Pending' && `${stats.highPriority} high priority`}
                  {card.title === 'Overdue' && 'Needs attention'}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${card.bg} ${card.color}`}>
                <Icon size={22} />
              </div>
            </div>
          </motion.div>
        );
      })}
    </motion.div>
  );
};

export default DashboardCards;