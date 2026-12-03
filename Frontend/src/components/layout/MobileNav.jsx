import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight } from 'lucide-react';
import { LogoPlate } from '../ui/LogoPlate';
import { Button } from '../ui/Button';

export const MobileNav = ({ isOpen, onClose, subsidiaries = [] }) => {
  const location = useLocation();

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = '';
      };
    }
  }, [isOpen]);

  const menuVariants = {
    closed: {
      x: '100%',
      transition: { duration: 0.35, ease: [0.22, 1, 0.36, 1] }
    },
    open: {
      x: 0,
      transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1], staggerChildren: 0.08, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    closed: { opacity: 0, x: 30 },
    open: { opacity: 1, x: 0 }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial="closed"
          animate="open"
          exit="closed"
          variants={menuVariants}
          className="fixed inset-0 z-50 w-full max-w-full bg-navy-950/95 backdrop-blur-2xl text-white flex flex-col p-5 sm:p-8 overflow-y-auto overflow-x-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-navy-800 pb-4 flex-shrink-0">
            <LogoPlate logo="trinetra" size="md" forceGlow />
            <button
              onClick={onClose}
              aria-label="Close navigation"
              className="p-2.5 rounded-full bg-navy-800 text-brand-300 border border-brand-500/20 flex-shrink-0"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Main Links */}
          <div className="flex-1 py-6 space-y-5">
            <motion.div variants={itemVariants}>
              <Link
                to="/"
                onClick={onClose}
                className={`block text-xl sm:text-2xl font-bold transition-colors ${
                  location.pathname === '/' ? 'text-brand-400' : 'text-white hover:text-brand-300'
                }`}
              >
                Home
              </Link>
            </motion.div>

            <motion.div variants={itemVariants} className="space-y-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-brand-400">
                Our Companies
              </div>
              <div className="grid gap-2.5">
                {subsidiaries.map((sub) => (
                  <Link
                    key={sub.id}
                    to={sub.route}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-navy-900/80 border border-brand-500/15 hover:border-brand-400/40"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <LogoPlate logo={sub.id} size="sm" forceGlow className="flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-white truncate">{sub.fullName}</div>
                        <div className="text-xs text-brand-200/70 truncate">{sub.heroBadge}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-brand-400 flex-shrink-0" />
                  </Link>
                ))}
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Link
                to="/about"
                onClick={onClose}
                className={`block text-xl sm:text-2xl font-bold transition-colors ${
                  location.pathname === '/about' ? 'text-brand-400' : 'text-white hover:text-brand-300'
                }`}
              >
                About Us
              </Link>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Link
                to="/products"
                onClick={onClose}
                className={`block text-xl sm:text-2xl font-bold transition-colors ${
                  location.pathname === '/products' ? 'text-brand-400' : 'text-white hover:text-brand-300'
                }`}
              >
                Products
              </Link>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Link
                to="/projects"
                onClick={onClose}
                className={`block text-xl sm:text-2xl font-bold transition-colors ${
                  location.pathname === '/projects' ? 'text-brand-400' : 'text-white hover:text-brand-300'
                }`}
              >
                Projects
              </Link>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Link
                to="/blogs"
                onClick={onClose}
                className={`block text-xl sm:text-2xl font-bold transition-colors ${
                  location.pathname.startsWith('/blogs') ? 'text-brand-400' : 'text-white hover:text-brand-300'
                }`}
              >
                Blogs
              </Link>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Link
                to="/contact"
                onClick={onClose}
                className={`block text-xl sm:text-2xl font-bold transition-colors ${
                  location.pathname === '/contact' ? 'text-brand-400' : 'text-white hover:text-brand-300'
                }`}
              >
                Contact
              </Link>
            </motion.div>
          </div>

          {/* Footer Action */}
          <motion.div variants={itemVariants} className="pt-4 border-t border-navy-800 flex-shrink-0">
            <Button to="/contact" onClick={onClose} variant="gradient" size="lg" className="w-full justify-center">
              Talk to Us
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
