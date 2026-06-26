import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  FiHome, 
  FiCheckSquare, 
  FiUser, 
  FiSettings, 
  FiLogOut,
  FiGrid
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';

const Sidebar = ({ isOpen, setIsOpen }) => {
  const { logout } = useAuth();
  const { tasks } = useTasks();

  const menuItems = [
    { path: '/dashboard', icon: FiHome, label: 'Dashboard' },
    { path: '/tasks', icon: FiCheckSquare, label: 'Tasks' },
    { path: '/profile', icon: FiUser, label: 'Profile' },
    { path: '/settings', icon: FiSettings, label: 'Settings' },
  ];

  const pendingTasks = tasks.filter(t => t.status === 'pending').length;

  return (
    <>
      <aside 
        className={`fixed top-0 left-0 h-full bg-[#1E1E1E] border-r border-[#C0C0C0]/10 transition-all duration-300 z-40 ${
          isOpen ? 'w-64' : 'w-20'
        }`}
      >
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-center h-16 border-b border-[#C0C0C0]/10 px-4">
            {isOpen ? (
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#22C55E] to-[#16A34A] flex items-center justify-center">
                  <FiGrid className="text-white" size={18} />
                </div>
                <span className="text-lg font-bold text-gradient">TaskFlow</span>
              </div>
            ) : (
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#22C55E] to-[#16A34A] flex items-center justify-center">
                <FiGrid className="text-white" size={20} />
              </div>
            )}
          </div>

          <nav className="flex-1 py-4 px-3 space-y-1 overflow-y-auto">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(true)}
                  className={({ isActive }) => `
                    flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200
                    ${isActive 
                      ? 'bg-[#22C55E]/10 text-[#22C55E] border border-[#22C55E]/20' 
                      : 'text-[#C0C0C0] hover:bg-[#C0C0C0]/5 hover:text-white'
                    }
                    ${!isOpen && 'justify-center'}
                  `}
                >
                  <Icon size={20} className="flex-shrink-0" />
                  {isOpen && (
                    <motion.span
                      initial={{ opacity: 0, width: 0 }}
                      animate={{ opacity: 1, width: 'auto' }}
                      exit={{ opacity: 0, width: 0 }}
                      className="text-sm font-medium whitespace-nowrap"
                    >
                      {item.label}
                    </motion.span>
                  )}
                </NavLink>
              );
            })}

            {isOpen && (
              <div className="pt-4 mt-4 border-t border-[#C0C0C0]/10">
                <div className="px-3 py-2 bg-[#0F0F0F] rounded-lg border border-[#C0C0C0]/10">
                  <p className="text-xs text-[#C0C0C0]/60">Pending Tasks</p>
                  <p className="text-xl font-bold text-white">{pendingTasks}</p>
                </div>
              </div>
            )}
          </nav>

          <div className="p-3 border-t border-[#C0C0C0]/10">
            <button
              onClick={logout}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-[#C0C0C0] hover:bg-red-500/10 hover:text-red-400 transition-all duration-200 w-full ${
                !isOpen && 'justify-center'
              }`}
            >
              <FiLogOut size={20} className="flex-shrink-0" />
              {isOpen && (
                <motion.span
                  initial={{ opacity: 0, width: 0 }}
                  animate={{ opacity: 1, width: 'auto' }}
                  exit={{ opacity: 0, width: 0 }}
                  className="text-sm font-medium whitespace-nowrap"
                >
                  Logout
                </motion.span>
              )}
            </button>
          </div>
        </div>
      </aside>

      {!isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
};

export default Sidebar;