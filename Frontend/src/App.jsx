import React, { useEffect } from 'react';
import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { HelmetProvider } from 'react-helmet-async';
import { SiteSettingsProvider } from './context/SiteSettingsContext';
import { AuthProvider } from './context/AuthContext';
import { Layout } from './components/layout/Layout';
import { AdminLayout } from './components/admin/AdminLayout';
import { ProtectedRoute } from './components/admin/ProtectedRoute';
import { pageTransition } from './lib/motion';

// Home page is hidden for now — a separate new home page will be added later.
// import { Home } from './pages/Home';
import { Vasuki } from './pages/Vasuki';
import { Vishwakarma } from './pages/Vishwakarma';
import { Tribond } from './pages/Tribond';
import { About } from './pages/About';
import { Products } from './pages/Products';
import { Projects } from './pages/Projects';
import { ProjectDetail } from './pages/ProjectDetail';
import { Blogs } from './pages/Blogs';
import { BlogDetail } from './pages/BlogDetail';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

import { Login } from './pages/admin/Login';
import { Dashboard } from './pages/admin/Dashboard';
import { ProductsAdmin } from './pages/admin/products/ProductsAdmin';
import { ProductForm } from './pages/admin/products/ProductForm';
import { ProjectsAdmin } from './pages/admin/projects/ProjectsAdmin';
import { ProjectForm } from './pages/admin/projects/ProjectForm';
import { BlogsAdmin } from './pages/admin/blogs/BlogsAdmin';
import { BlogForm } from './pages/admin/blogs/BlogForm';
import { CategoriesAdmin } from './pages/admin/categories/CategoriesAdmin';
import { TribondProductsAdmin } from './pages/admin/tribond/TribondProductsAdmin';
import { TribondProductForm } from './pages/admin/tribond/TribondProductForm';
import { SiteSettingsAdmin } from './pages/admin/settings/SiteSettingsAdmin';
import { InquiriesAdmin } from './pages/admin/inquiries/InquiriesAdmin';

// Scroll to top helper component on route changes
const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const withAdminLayout = (element) => (
  <ProtectedRoute>
    <AdminLayout>{element}</AdminLayout>
  </ProtectedRoute>
);

const AdminApp = () => (
  <AuthProvider>
    <ScrollToTop />
    <Routes>
      <Route path="/admin/login" element={<Login />} />
      <Route path="/admin" element={withAdminLayout(<Dashboard />)} />
      <Route path="/admin/products" element={withAdminLayout(<ProductsAdmin />)} />
      <Route path="/admin/products/new" element={withAdminLayout(<ProductForm />)} />
      <Route path="/admin/products/:id" element={withAdminLayout(<ProductForm />)} />
      <Route path="/admin/projects" element={withAdminLayout(<ProjectsAdmin />)} />
      <Route path="/admin/projects/new" element={withAdminLayout(<ProjectForm />)} />
      <Route path="/admin/projects/:id" element={withAdminLayout(<ProjectForm />)} />
      <Route path="/admin/blogs" element={withAdminLayout(<BlogsAdmin />)} />
      <Route path="/admin/blogs/new" element={withAdminLayout(<BlogForm />)} />
      <Route path="/admin/blogs/:id" element={withAdminLayout(<BlogForm />)} />
      <Route path="/admin/categories" element={withAdminLayout(<CategoriesAdmin />)} />
      <Route path="/admin/tribond-products" element={withAdminLayout(<TribondProductsAdmin />)} />
      <Route path="/admin/tribond-products/new" element={withAdminLayout(<TribondProductForm />)} />
      <Route path="/admin/tribond-products/:id" element={withAdminLayout(<TribondProductForm />)} />
      <Route path="/admin/settings" element={withAdminLayout(<SiteSettingsAdmin />)} />
      <Route path="/admin/inquiries" element={withAdminLayout(<InquiriesAdmin />)} />
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  </AuthProvider>
);

const MarketingApp = () => {
  const currentLocation = useLocation();

  // Home page is hidden for now, so "/" opens About instead. The redirect sits
  // outside AnimatePresence so it can't interrupt the page transition.
  // To bring a home page back: restore its route below, then remove
  // isHiddenHome, the <Navigate> and this location override.
  const isHiddenHome = currentLocation.pathname === '/';
  const location = isHiddenHome ? { ...currentLocation, pathname: '/about' } : currentLocation;

  return (
    <Layout>
      {isHiddenHome && <Navigate to="/about" replace />}
      <ScrollToTop />
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial={pageTransition.initial}
          animate={pageTransition.animate}
          exit={pageTransition.exit}
          className="w-full"
        >
          <Routes location={location} key={location.pathname}>
            {/* Home page hidden for now (see isHiddenHome above) */}
            {/* <Route path="/" element={<Home />} /> */}
            <Route path="/vasuki" element={<Vasuki />} />
            <Route path="/vishwakarma" element={<Vishwakarma />} />
            <Route path="/tribond" element={<Tribond />} />
            <Route path="/about" element={<About />} />
            <Route path="/products" element={<Products />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:id" element={<ProjectDetail />} />
            <Route path="/blogs" element={<Blogs />} />
            <Route path="/blogs/:slug" element={<BlogDetail />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </motion.div>
      </AnimatePresence>
    </Layout>
  );
};

export function App() {
  const location = useLocation();
  const isAdmin = location.pathname.startsWith('/admin');

  return (
    <HelmetProvider>
      <SiteSettingsProvider>
        {isAdmin ? <AdminApp /> : <MarketingApp />}
      </SiteSettingsProvider>
    </HelmetProvider>
  );
}

export default App;
