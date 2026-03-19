import { useState, useEffect, ReactNode } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Mail, Facebook, Instagram, MapPin, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function Layout({ children }: { children: ReactNode }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Gallery', path: '/gallery' },
    { name: 'Testimonials', path: '/testimonials' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[var(--color-surface-light)] selection:bg-primary selection:text-white">
      {/* Top Bar - Ultra Minimal */}
      <div className="bg-[#0a0f0d] text-gray-400 text-[10px] tracking-[0.2em] uppercase py-3 hidden md:block border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
          <div className="flex items-center space-x-8">
            <a href="tel:985-662-4350" className="flex items-center hover:text-white transition-colors duration-300">
              <Phone className="w-3 h-3 mr-2 text-primary" />
              (985) 662-4350
            </a>
            <a href="mailto:torrezlawncareservices@gmail.com" className="flex items-center hover:text-white transition-colors duration-300">
              <Mail className="w-3 h-3 mr-2 text-primary" />
              torrezlawncareservices@gmail.com
            </a>
          </div>
          <div className="flex items-center space-x-6">
            <span className="flex items-center">
              <MapPin className="w-3 h-3 mr-2 text-primary" />
              Hammond, LA & Surrounding Areas
            </span>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <header 
        className={`fixed w-full z-50 transition-all duration-700 ${
          isScrolled 
            ? 'top-0 glass-nav shadow-sm py-4' 
            : 'top-0 md:top-10 bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center group z-50">
            <img 
              src="https://i.imgur.com/x5jBMMf.png" 
              alt="Torrez Lawn Care Services" 
              className="h-16 md:h-20 w-auto object-contain transition-transform duration-500 group-hover:scale-105 drop-shadow-md"
              referrerPolicy="no-referrer"
            />
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`text-[11px] font-semibold tracking-[0.15em] uppercase transition-all duration-300 relative group ${
                  isScrolled ? 'text-gray-600 hover:text-[#0a0f0d]' : 'text-gray-200 hover:text-white drop-shadow-sm'
                }`}
              >
                {link.name}
                <span className={`absolute -bottom-1 left-0 w-0 h-[1px] transition-all duration-300 group-hover:w-full ${isScrolled ? 'bg-[#0a0f0d]' : 'bg-white'}`}></span>
              </Link>
            ))}
            <Link
              to="/request"
              className={`px-6 py-3 rounded-full text-[11px] font-bold tracking-[0.15em] uppercase transition-all duration-500 border ${
                isScrolled 
                  ? 'bg-[#0a0f0d] text-white border-[#0a0f0d] hover:bg-transparent hover:text-[#0a0f0d]' 
                  : 'bg-white text-[#0a0f0d] border-white hover:bg-transparent hover:text-white'
              }`}
            >
              Get Quote
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center z-50">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className={`p-2 rounded-full transition-colors ${
                isMenuOpen 
                  ? 'text-white' 
                  : isScrolled ? 'text-[#0a0f0d]' : 'text-white'
              }`}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* Full Screen Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: '-100%' }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: '-100%' }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 bg-[#0a0f0d] flex flex-col justify-center px-6"
          >
            <nav className="flex flex-col space-y-6">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * i + 0.2, duration: 0.5 }}
                >
                  <Link
                    to={link.path}
                    className="text-4xl font-serif text-white hover:text-primary transition-colors block"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.5 }}
                className="pt-8 border-t border-white/10"
              >
                <Link
                  to="/request"
                  className="inline-flex items-center text-xs font-bold tracking-[0.2em] uppercase text-primary hover:text-white transition-colors"
                >
                  Request Service <ArrowRight className="w-4 h-4 ml-2" />
                </Link>
              </motion.div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-[#050a08] text-white pt-32 pb-12 relative overflow-hidden">
        {/* Subtle glow effect */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-6 lg:px-12 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8 mb-24">
            <div className="lg:col-span-5">
              <Link to="/" className="inline-block mb-8">
                <img 
                  src="https://i.imgur.com/x5jBMMf.png" 
                  alt="Torrez Lawn Care Services" 
                  className="h-20 md:h-24 w-auto object-contain drop-shadow-md"
                  referrerPolicy="no-referrer"
                />
              </Link>
              <p className="text-gray-400 mb-10 text-lg leading-relaxed max-w-md font-light">
                Elevating outdoor spaces with precision, passion, and uncompromising quality in Hammond, Louisiana.
              </p>
              <div className="flex space-x-4">
                <a href="https://web.facebook.com/lawnservicestorrez/?ref=PRODASH_UPSELL_xav_ig_profile_page_web#" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 group">
                  <Facebook className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                </a>
                <a href="https://www.instagram.com/torrezlawnservices_91" target="_blank" rel="noreferrer" className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-primary hover:border-primary transition-all duration-300 group">
                  <Instagram className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-2 lg:col-start-7">
              <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 mb-8">Navigation</h3>
              <ul className="space-y-4">
                {navLinks.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-light">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="lg:col-span-4">
              <h3 className="text-[10px] font-bold tracking-[0.2em] uppercase text-gray-500 mb-8">Contact</h3>
              <ul className="space-y-6">
                <li className="flex items-start group">
                  <MapPin className="w-5 h-5 mr-4 text-primary shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
                  <span className="text-gray-300 text-sm leading-relaxed font-light">Hammond, LA<br />Serving a 45-mile radius</span>
                </li>
                <li className="flex items-center group">
                  <Phone className="w-5 h-5 mr-4 text-primary shrink-0 group-hover:scale-110 transition-transform" />
                  <a href="tel:985-662-4350" className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-light">(985) 662-4350</a>
                </li>
                <li className="flex items-center group">
                  <Mail className="w-5 h-5 mr-4 text-primary shrink-0 group-hover:scale-110 transition-transform" />
                  <a href="mailto:torrezlawncareservices@gmail.com" className="text-gray-300 hover:text-white transition-colors duration-300 text-sm font-light break-all">torrezlawncareservices@gmail.com</a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-[10px] tracking-[0.2em] uppercase">
              &copy; {new Date().getFullYear()} Torrez Lawn Care Services. All rights reserved.
            </p>
            <div className="flex space-x-8 text-[10px] tracking-[0.2em] uppercase text-gray-500">
              <a href="#" className="hover:text-white transition-colors duration-300">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors duration-300">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Sticky Call Button (Mobile) */}
      <div className="md:hidden fixed bottom-6 left-4 right-4 z-40 flex gap-2">
        <a 
          href="tel:985-662-4350" 
          className="flex-1 bg-[#0a0f0d]/90 backdrop-blur-md border border-white/10 text-white py-4 rounded-2xl flex justify-center items-center font-bold text-xs uppercase tracking-[0.15em] shadow-2xl"
        >
          <Phone className="w-4 h-4 mr-2 text-primary" />
          Call
        </a>
        <Link 
          to="/request" 
          className="flex-1 bg-primary text-white py-4 rounded-2xl flex justify-center items-center font-bold text-xs uppercase tracking-[0.15em] shadow-2xl shadow-primary/30"
        >
          Quote
        </Link>
      </div>
      {/* Spacer for mobile sticky button */}
      <div className="h-[88px] md:hidden"></div>
    </div>
  );
}
