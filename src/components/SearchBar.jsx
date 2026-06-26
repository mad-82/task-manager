import React, { useState, useEffect } from 'react';
import { FiSearch, FiX } from 'react-icons/fi';
import { useTasks } from '../context/TaskContext';

const SearchBar = () => {
  const { searchQuery, setSearchQuery } = useTasks();
  const [localQuery, setLocalQuery] = useState(searchQuery);

  useEffect(() => {
    const timer = setTimeout(() => {
      setSearchQuery(localQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [localQuery, setSearchQuery]);

  const handleClear = () => {
    setLocalQuery('');
    setSearchQuery('');
  };

  return (
    <div className="relative w-full">
      <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C0C0C0]/40" size={18} />
      <input
        type="text"
        value={localQuery}
        onChange={(e) => setLocalQuery(e.target.value)}
        placeholder="Search tasks by title or description..."
        className="input-premium w-full pl-10 pr-10 py-2.5 rounded-lg text-sm"
      />
      {localQuery && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#C0C0C0]/40 hover:text-[#C0C0C0] transition-colors"
        >
          <FiX size={18} />
        </button>
      )}
    </div>
  );
};

export default SearchBar;