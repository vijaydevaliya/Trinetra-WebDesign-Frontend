import React from 'react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { ScrollProgress } from '../ui/ScrollProgress';
import { BackToTop } from '../ui/BackToTop';
import { Loader } from '../ui/Loader';

export const Layout = ({ children }) => {
  return (
    <div className="relative min-h-screen w-full max-w-full overflow-x-clip flex flex-col bg-brand-50 dark:bg-navy-950 text-navy-900 dark:text-brand-50 transition-colors duration-300">
      <Loader />
      <ScrollProgress />
      <Navbar />
      <main className="flex-1 w-full min-w-0 overflow-x-clip">{children}</main>
      <Footer />
      <BackToTop />
    </div>
  );
};
