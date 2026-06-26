import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FiSearch, 
  FiBell, 
  FiUser, 
  FiMenu, 
  FiX,
  FiLogOut,
  FiSettings,
  FiUser as FiUserIcon,
  FiGrid
} from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';
import { useTasks } from '../context/TaskContext';
import toast from 'react-hot-toast';

const Navbar = ({ sidebarOpen, setSidebarOpen }) => {
  const { user, logout } = useAuth();
  const { tasks } = useTasks();
  const [searchOpen, setSearchOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);

  const pendingTasks = tasks.filter(t => t.status === 'pending').length;
  const overdueTasks = tasks.filter(t => {
    if (!t.dueDate || t.status === 'completed') return false;
    return new Date(t.dueDate) < new Date();
  }).length;

  const notifications = [
    { id: 1, title: `${pendingTasks} tasks pending`, time: 'Now', type: 'info' },
    { id: 2, title: `${overdueTasks} tasks overdue`, time: 'Now', type: 'warning' },
    ...(pendingTasks > 0 ? [{ id: 3, title: 'You have pending tasks to complete', time: 'Today', type: 'info' }] : []),
  ];

  const handleLogout = () => {
    setProfileOpen(false);
    logout();
  };

  return (
    <nav className="fixed top-0 right-0 z-50 h-16 bg-[#1E1E1E]/80 backdrop-blur-xl border-b border-[#C0C0C0]/10">
      <div className="h-full px-4 md:px-6 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-2 rounded-lg hover:bg-[#C0C0C0]/10 transition-colors text-[#C0C0C0] hover:text-white"
          >
            {sidebarOpen ? <FiX size={20} /> : <FiMenu size={20} />}
          </button>

          <div className="hidden md:block">
            <h1 className="text-lg font-semibold text-gradient">TaskFlow Pro</h1>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative hidden lg:block">
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C0C0C0]/40" size={18} />
              <input
                type="text"
                placeholder="Search tasks..."
                className="w-64 pl-10 pr-4 py-2 bg-[#0F0F0F] border border-[#C0C0C0]/10 rounded-lg text-sm text-white placeholder-[#C0C0C0]/40 focus:border-[#22C55E] focus:outline-none transition-colors"
              />
            </div>
          </div>

          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="lg:hidden p-2 rounded-lg hover:bg-[#C0C0C0]/10 transition-colors text-[#C0C0C0] hover:text-white"
          >
            <FiSearch size={20} />
          </button>

          <div className="relative">
            <button
              onClick={() => setNotificationsOpen(!notificationsOpen)}
              className="relative p-2 rounded-lg hover:bg-[#C0C0C0]/10 transition-colors text-[#C0C0C0] hover:text-white"
            >
              <FiBell size={20} />
              {(pendingTasks > 0 || overdueTasks > 0) && (
                <span className="absolute top-1 right-1 w-2 h-2 bg-[#22C55E] rounded-full animate-pulse"></span>
              )}
            </button>

            <AnimatePresence>
              {notificationsOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-80 glassmorphism rounded-xl shadow-premium border border-[#C0C0C0]/10 overflow-hidden"
                >
                  <div className="p-4 border-b border-[#C0C0C0]/10">
                    <h3 className="font-semibold text-white">Notifications</h3>
                  </div>
                  <div className="max-h-64 overflow-y-auto">
                    {notifications.length === 0 ? (
                      <div className="p-4 text-center text-[#C0C0C0]/60 text-sm">
                        No notifications
                      </div>
                    ) : (
                      notifications.map(notif => (
                        <div key={notif.id} className="p-3 hover:bg-[#C0C0C0]/5 transition-colors border-b border-[#C0C0C0]/5 last:border-0">
                          <p className="text-sm text-white">{notif.title}</p>
                          <span className="text-xs text-[#C0C0C0]/40">{notif.time}</span>
                        </div>
                      ))
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="relative">
            <button
              onClick={() => setProfileOpen(!profileOpen)}
              className="flex items-center gap-2 p-1.5 rounded-lg hover:bg-[#C0C0C0]/10 transition-colors group"
            >
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#22C55E] to-[#16A34A] flex items-center justify-center text-white font-semibold text-sm ring-2 ring-[#22C55E]/20 group-hover:ring-[#22C55E]/40 transition-all">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <span className="hidden md:block text-sm text-[#C0C0C0] group-hover:text-white transition-colors">
                {user?.name?.split(' ')[0] || 'User'}
              </span>
            </button>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-56 glassmorphism rounded-xl shadow-premium border border-[#C0C0C0]/10 overflow-hidden"
                >
                  <div className="p-4 border-b border-[#C0C0C0]/10">
                    <p className="text-sm font-semibold text-white">{user?.name}</p>
                    <p className="text-xs text-[#C0C0C0]/60">{user?.email}</p>
                  </div>
                  <div className="py-1">
                    <Link
                      to="/profile"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#C0C0C0] hover:bg-[#C0C0C0]/5 hover:text-white transition-colors"
                    >
                      <FiUserIcon size={16} />
                      Profile
                    </Link>
                    <Link
                      to="/settings"
                      onClick={() => setProfileOpen(false)}
                      className="flex items-center gap-3 px-4 py-2.5 text-sm text-[#C0C0C0] hover:bg-[#C0C0C0]/5 hover:text-white transition-colors"
                    >
                      <FiSettings size={16} />
                      Settings
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-3 px-4 py-2.5 text-sm text-red-400 hover:bg-red-500/10 transition-colors border-t border-[#C0C0C0]/10"
                    >
                      <FiLogOut size={16} />
                      Logout
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {searchOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="lg:hidden px-4 py-2 bg-[#1E1E1E] border-b border-[#C0C0C0]/10"
          >
            <div className="relative">
              <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C0C0C0]/40" size={18} />
              <input
                type="text"
                placeholder="Search tasks..."
                className="w-full pl-10 pr-4 py-2 bg-[#0F0F0F] border border-[#C0C0C0]/10 rounded-lg text-sm text-white placeholder-[#C0C0C0]/40 focus:border-[#22C55E] focus:outline-none transition-colors"
                autoFocus
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;