import { useState, useEffect } from 'react';
import { ShoppingBag, Sparkles, Menu, X, Compass, Palette } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onCartClick: () => void;
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

export default function Navbar({ cartCount, onCartClick, activeSection, onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'productos', label: 'Colecciones' },
    { id: 'finder', label: 'Encuentra tu Tono' },
    { id: 'routine', label: 'Rutina Perfecta' },
    { id: 'filosofia', label: 'Filosofía' }
  ];

  const handleLinkClick = (id: string) => {
    setMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <div className="bg-black text-[11px] uppercase tracking-[0.25em] text-white text-center py-2 px-4 select-none flex items-center justify-center gap-2">
        <Sparkles className="w-3.5 h-3.5 text-rose-300 animate-pulse" />
        <span>Envío gratis en compras mayores a $60 • Usa código <b>GLOWROSE</b> para 20% OFF</span>
        <Sparkles className="w-3.5 h-3.5 text-rose-300 animate-pulse" />
      </div>

      <nav
        className={`sticky top-0 w-full z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-white/80 backdrop-blur-md border-b border-rose-100/30 py-3 shadow-sm'
            : 'bg-[#fffbfb]/40 backdrop-blur-xs py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          {/* Logo */}
          <div
            onClick={() => handleLinkClick('inicio')}
            className="flex items-center space-x-1 cursor-pointer select-none font-serif text-2xl md:text-3xl font-extrabold tracking-[0.1em] text-stone-900 group"
          >
            <span className="relative">
              J & M
              <span className="absolute -bottom-1 left-0 w-0 h-[1.5px] bg-rose-400 transition-all duration-300 group-hover:w-full"></span>
            </span>
            <span className="text-rose-500 font-sans text-lg md:text-xl font-light tracking-wide italic">. Glow</span>
          </div>

          {/* Desktop Nav Links */}
          <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleLinkClick(item.id)}
                className={`relative uppercase tracking-[0.2em] text-[11px] font-medium transition-all duration-300 cursor-pointer py-1 ${
                  activeSection === item.id || (activeSection === 'inicio' && item.id === 'inicio')
                    ? 'text-rose-600 font-semibold'
                    : 'text-stone-600 hover:text-black hover:tracking-[0.25em]'
                }`}
              >
                {item.label}
                {(activeSection === item.id || (activeSection === 'inicio' && item.id === 'inicio')) && (
                  <motion.div
                    layoutId="underline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-rose-500"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center space-x-4">
            <button
              onClick={() => handleLinkClick('finder')}
              title="Skin Matcher"
              className="p-2 text-stone-600 hover:text-rose-600 transition-colors hidden sm:inline-block cursor-pointer decoration-0"
            >
              <Palette className="w-5 h-5" />
            </button>
            
            <button
              onClick={onCartClick}
              className="relative p-2.5 bg-stone-950 text-white hover:bg-rose-500 rounded-full transition-all duration-300 cursor-pointer shadow-md shadow-stone-950/10 flex items-center justify-center group"
            >
              <ShoppingBag className="w-4 h-4 group-hover:scale-110 transition-transform" />
              <AnimatePresence>
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    exit={{ scale: 0 }}
                    className="absolute -top-1 -right-1 bg-rose-400 text-stone-950 text-[10px] font-bold h-5 w-5 rounded-full border border-stone-950 flex items-center justify-center shadow-sm"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </button>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-stone-800 hover:text-rose-600 md:hidden transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: 'easeInOut' }}
            className="fixed top-[110px] left-0 w-full bg-white z-30 shadow-lg border-b border-rose-100 md:hidden overflow-hidden"
          >
            <div className="px-6 py-8 flex flex-col space-y-5">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleLinkClick(item.id)}
                  className={`text-left uppercase tracking-[0.2em] text-xs font-semibold py-2 transition-colors ${
                    activeSection === item.id
                      ? 'text-rose-600 border-l-2 border-rose-500 pl-3'
                      : 'text-stone-600 pl-3 hover:text-black'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <div className="pt-4 border-t border-stone-100 flex items-center justify-between">
                <span className="text-stone-500 text-xs">J & M. Glow Cosmetics</span>
                <span className="text-stone-300 text-xs select-none">Est. 2026</span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
