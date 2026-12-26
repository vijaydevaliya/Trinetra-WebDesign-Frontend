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
          className="fixed inset-0 z-50 w-full max-w-full bg-white text-navy-900 flex flex-col p-5 sm:p-8 overflow-y-auto overflow-x-hidden"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-brand-500/15 pb-4 flex-shrink-0">
            <LogoPlate logo="trinetra" size="md" />
            <button
              onClick={onClose}
              aria-label="Close navigation"
              className="p-2.5 rounded-full bg-brand-50 text-navy-900 border border-brand-500/20 flex-shrink-0"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Main Links */}
          <div className="flex-1 py-6 space-y-5">
            {/* Home page hidden for now
            <motion.div variants={itemVariants}>
              <Link
                to="/"
                onClick={onClose}
                className={`block text-xl sm:text-2xl font-bold transition-colors ${
                  location.pathname === '/' ? 'text-brand-700' : 'text-navy-950 hover:text-brand-700'
                }`}
              >
                Home
              </Link>
            </motion.div>
            */}

            <motion.div variants={itemVariants} className="space-y-3">
              <div className="text-xs font-semibold uppercase tracking-widest text-brand-700">
                Our Companies
              </div>
              <div className="grid gap-2.5">
                {subsidiaries.map((sub) => (
                  <Link
                    key={sub.id}
                    to={sub.route}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-brand-50 border border-brand-500/15 hover:border-brand-400/40"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <LogoPlate logo={sub.id} size="sm" className="flex-shrink-0" />
                      <div className="min-w-0">
                        <div className="font-bold text-sm text-navy-950 truncate">{sub.fullName}</div>
                        <div className="text-xs text-navy-700 truncate">{sub.heroBadge}</div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-brand-700 flex-shrink-0" />
                  </Link>
                ))}
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <Link
                to="/about"
                onClick={onClose}
                className={`block text-xl sm:text-2xl font-bold transition-colors ${
                  location.pathname === '/about' ? 'text-brand-700' : 'text-navy-950 hover:text-brand-700'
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
                  location.pathname === '/products' ? 'text-brand-700' : 'text-navy-950 hover:text-brand-700'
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
                  location.pathname === '/projects' ? 'text-brand-700' : 'text-navy-950 hover:text-brand-700'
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
                  location.pathname.startsWith('/blogs') ? 'text-brand-700' : 'text-navy-950 hover:text-brand-700'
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
                  location.pathname === '/contact' ? 'text-brand-700' : 'text-navy-950 hover:text-brand-700'
                }`}
              >
                Contact
              </Link>
            </motion.div>
          </div>

          {/* Footer Action */}
          <motion.div variants={itemVariants} className="pt-4 border-t border-brand-500/15 flex-shrink-0">
            <Button to="/contact" onClick={onClose} variant="gradient" size="lg" className="w-full justify-center">
              Talk to Us
            </Button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
