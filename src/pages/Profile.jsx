import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiUser, FiMail, FiCamera, FiSave, FiX } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({
    name: user?.name || '',
    email: user?.email || '',
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await updateUser(formData);
    setLoading(false);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setFormData({
      name: user?.name || '',
      email: user?.email || '',
    });
    setIsEditing(false);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-white">Profile</h1>
        <p className="text-[#C0C0C0]/60 text-sm mt-1">
          Manage your personal information
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-[#1E1E1E] rounded-xl border border-[#C0C0C0]/10 overflow-hidden"
      >
        <div className="p-6 border-b border-[#C0C0C0]/10">
          <div className="flex items-center gap-6">
            <div className="relative">
              <div className="w-24 h-24 rounded-full bg-gradient-to-br from-[#22C55E] to-[#16A34A] flex items-center justify-center text-3xl font-bold text-white ring-4 ring-[#22C55E]/20">
                {user?.name?.charAt(0) || 'U'}
              </div>
              <button className="absolute bottom-0 right-0 p-2 bg-[#22C55E] rounded-full hover:bg-[#16A34A] transition-colors shadow-lg shadow-[#22C55E]/20">
                <FiCamera size={14} className="text-white" />
              </button>
            </div>
            <div>
              <h2 className="text-xl font-semibold text-white">{user?.name}</h2>
              <p className="text-[#C0C0C0]/60 text-sm">{user?.email}</p>
              <p className="text-xs text-[#22C55E] mt-1">Active Member</p>
            </div>
          </div>
        </div>

        <div className="p-6">
          {!isEditing ? (
            <div className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-[#C0C0C0]/60 mb-1">
                    Full Name
                  </label>
                  <p className="text-white">{user?.name}</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#C0C0C0]/60 mb-1">
                    Email Address
                  </label>
                  <p className="text-white">{user?.email}</p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#C0C0C0]/60 mb-1">
                    Member Since
                  </label>
                  <p className="text-white">
                    {user?.createdAt
                      ? new Date(user.createdAt).toLocaleDateString('en-US', {
                          month: 'long',
                          day: 'numeric',
                          year: 'numeric',
                        })
                      : 'N/A'}
                  </p>
                </div>
                <div>
                  <label className="block text-xs font-medium text-[#C0C0C0]/60 mb-1">
                    User ID
                  </label>
                  <p className="text-white text-sm font-mono">{user?.id?.slice(0, 8) || 'N/A'}</p>
                </div>
              </div>
              <button
                onClick={() => setIsEditing(true)}
                className="btn-primary px-6 py-2.5"
              >
                Edit Profile
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#C0C0C0]/80 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <FiUser className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C0C0C0]/40" size={18} />
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="input-premium w-full pl-10 pr-4 py-3 rounded-lg"
                    placeholder="Your full name"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-[#C0C0C0]/80 mb-1.5">
                  Email Address
                </label>
                <div className="relative">
                  <FiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-[#C0C0C0]/40" size={18} />
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="input-premium w-full pl-10 pr-4 py-3 rounded-lg"
                    placeholder="your@email.com"
                    required
                  />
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
                      Saving...
                    </>
                  ) : (
                    <>
                      <FiSave size={18} />
                      Save Changes
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={handleCancel}
                  className="btn-secondary flex-1 py-3 flex items-center justify-center gap-2"
                >
                  <FiX size={18} />
                  Cancel
                </button>
              </div>
            </form>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Profile;