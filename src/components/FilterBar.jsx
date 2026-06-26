import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiFilter, FiChevronDown, FiX } from 'react-icons/fi';
import { useTasks } from '../context/TaskContext';

const FilterBar = () => {
  const {
    filterPriority,
    setFilterPriority,
    filterStatus,
    setFilterStatus,
    sortBy,
    setSortBy,
    sortOrder,
    setSortOrder,
  } = useTasks();

  const [isOpen, setIsOpen] = React.useState(false);

  const priorityOptions = [
    { value: 'all', label: 'All Priorities' },
    { value: 'high', label: 'High' },
    { value: 'medium', label: 'Medium' },
    { value: 'low', label: 'Low' },
  ];

  const statusOptions = [
    { value: 'all', label: 'All Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'completed', label: 'Completed' },
  ];

  const sortOptions = [
    { value: 'createdAt', label: 'Date Created' },
    { value: 'dueDate', label: 'Due Date' },
    { value: 'priority', label: 'Priority' },
    { value: 'title', label: 'Title' },
  ];

  const hasActiveFilters = filterPriority !== 'all' || filterStatus !== 'all';

  const clearFilters = () => {
    setFilterPriority('all');
    setFilterStatus('all');
  };

  const toggleSortOrder = () => {
    setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc');
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={`flex items-center gap-2 px-4 py-2.5 rounded-lg border transition-all duration-200 ${
          isOpen || hasActiveFilters
            ? 'border-[#22C55E]/30 bg-[#22C55E]/5 text-white'
            : 'border-[#C0C0C0]/10 bg-[#1E1E1E] text-[#C0C0C0] hover:border-[#C0C0C0]/20'
        }`}
      >
        <FiFilter size={16} />
        <span className="text-sm font-medium">Filters</span>
        {hasActiveFilters && (
          <span className="w-2 h-2 bg-[#22C55E] rounded-full"></span>
        )}
        <FiChevronDown
          size={14}
          className={`transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
        />
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            className="absolute right-0 mt-2 w-72 glassmorphism rounded-xl shadow-premium border border-[#C0C0C0]/10 p-4 z-50"
          >
            <div className="space-y-4">
              <div>
                <label className="block text-xs font-medium text-[#C0C0C0]/60 mb-1.5">
                  Priority
                </label>
                <div className="flex gap-1 flex-wrap">
                  {priorityOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setFilterPriority(option.value)}
                      className={`px-3 py-1 rounded-full text-xs transition-all duration-200 ${
                        filterPriority === option.value
                          ? 'bg-[#22C55E] text-white'
                          : 'bg-[#0F0F0F] text-[#C0C0C0]/60 hover:text-white border border-[#C0C0C0]/10'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C0C0C0]/60 mb-1.5">
                  Status
                </label>
                <div className="flex gap-1 flex-wrap">
                  {statusOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setFilterStatus(option.value)}
                      className={`px-3 py-1 rounded-full text-xs transition-all duration-200 ${
                        filterStatus === option.value
                          ? 'bg-[#22C55E] text-white'
                          : 'bg-[#0F0F0F] text-[#C0C0C0]/60 hover:text-white border border-[#C0C0C0]/10'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-[#C0C0C0]/60 mb-1.5">
                  Sort By
                </label>
                <div className="flex gap-1 flex-wrap">
                  {sortOptions.map((option) => (
                    <button
                      key={option.value}
                      onClick={() => setSortBy(option.value)}
                      className={`px-3 py-1 rounded-full text-xs transition-all duration-200 ${
                        sortBy === option.value
                          ? 'bg-[#22C55E] text-white'
                          : 'bg-[#0F0F0F] text-[#C0C0C0]/60 hover:text-white border border-[#C0C0C0]/10'
                      }`}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-[#C0C0C0]/10">
                <button
                  onClick={toggleSortOrder}
                  className="text-xs text-[#C0C0C0]/60 hover:text-white transition-colors flex items-center gap-1"
                >
                  {sortOrder === 'asc' ? '↑ Ascending' : '↓ Descending'}
                </button>
                {hasActiveFilters && (
                  <button
                    onClick={clearFilters}
                    className="text-xs text-[#22C55E] hover:text-[#16A34A] transition-colors flex items-center gap-1"
                  >
                    <FiX size={12} />
                    Clear filters
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default FilterBar;