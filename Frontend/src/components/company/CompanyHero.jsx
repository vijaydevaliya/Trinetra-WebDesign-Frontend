import React from 'react';
import { motion } from 'framer-motion';
import { LogoPlate } from '../ui/LogoPlate';
import { Button } from '../ui/Button';

export const CompanyHero = ({ company }) => {
  if (!company) return null;

  return (
    <section className="relative pt-28 sm:pt-32 pb-12 sm:pb-20 px-4 sm:px-6 lg:px-8 bg-brand-50 dark:bg-navy-950 text-navy-900 dark:text-white overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[min(500px,90vw)] h-[min(500px,90vw)] bg-brand-500/20 blur-[130px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-10 space-y-8">
        <div className="flex flex-col items-center text-center space-y-6">
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center py-2"
          >
            <div className="absolute w-48 h-48 bg-brand-400/20 blur-3xl rounded-full pointer-events-none" />
            <LogoPlate logo={company.id} size="xl" className="relative z-10" />
          </motion.div>

          <div className="space-y-3 max-w-3xl">
            <span className="inline-block px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider bg-brand-500/10 text-brand-600 dark:text-brand-300 border border-brand-500/20">
              {company.heroBadge}
            </span>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight">
              <span className="text-gradient">{company.fullName}</span>
            </h1>

            <p className="text-lg sm:text-2xl font-medium text-brand-600 dark:text-brand-300 italic">
              "{company.tagline}"
            </p>

            <p className="text-base sm:text-lg text-navy-600 dark:text-brand-200/80 leading-relaxed pt-2">
              {company.positioning}
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4 w-full sm:w-auto">
            <Button href="#services" size="lg" variant="gradient" className="w-full sm:w-auto justify-center">
              Explore Services & Solutions
            </Button>
            <Button href="#inquiry" size="lg" variant="outline" className="w-full sm:w-auto justify-center">
              Contact {company.name} Team
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
