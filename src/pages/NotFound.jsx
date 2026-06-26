import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiHome, FiArrowLeft } from 'react-icons/fi';

const NotFound = () => {
  return (
    <div className="min-h-screen bg-[#0F0F0F] flex items-center justify-center p-4">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#22C55E]/5 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#22C55E]/3 rounded-full blur-3xl animate-float animation-delay-200"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        <motion.div
          initial={{ scale: 0.8, rotate: -10 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ delay: 0.2, type: 'spring', damping: 15 }}
          className="text-8xl md:text-9xl font-bold text-gradient mb-4"
        >
          404
        </motion.div>

        <div className="text-6xl mb-6 animate-float">🚀</div>

        <h1 className="text-2xl md:text-3xl font-bold text-white mb-2">
          Page Not Found
        </h1>
        <p className="text-[#C0C0C0]/60 text-sm mb-8">
          Oops! The page you're looking for has drifted into the cosmos.
          Let's get you back on track.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/dashboard"
            className="btn-primary inline-flex items-center gap-2 px-6 py-3"
          >
            <FiHome size={18} />
            Dashboard
          </Link>
          <button
            onClick={() => window.history.back()}
            className="btn-secondary inline-flex items-center gap-2 px-6 py-3"
          >
            <FiArrowLeft size={18} />
            Go Back
          </button>
        </div>

        <div className="mt-8 p-4 glassmorphism rounded-xl border border-[#C0C0C0]/10">
          <p className="text-xs text-[#C0C0C0]/40">
            Error Code: 404 • Page Not Found
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default NotFound;