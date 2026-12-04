import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatWidget from './components/ChatWidget';
import HomePage from './pages/HomePage';
import TorusPage from './pages/TorusPage';
import BlogPage from './pages/BlogPage';
import BlogPostPage from './pages/BlogPostPage';
import ContactPage from './pages/ContactPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    if (pathname === '/torus' || pathname === '/torus.html') {
      document.title = 'TORUS Solution | PlebC Innovations';
    } else if (pathname.startsWith('/blog') || pathname.startsWith('/post')) {
      document.title = 'Blog | PlebC Innovations';
    } else if (pathname === '/contact') {
      document.title = 'Contact Us | PlebC Innovations';
    } else {
      document.title = 'PlebC Innovations | Tele-operated Robotic Ultrasound';
    }
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/torus" element={<TorusPage />} />
        <Route path="/torus.html" element={<TorusPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/post/:slug" element={<BlogPostPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
      <ChatWidget />
    </BrowserRouter>
  );

}
