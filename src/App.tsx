import React, { useState, useEffect } from 'react';
import { Sparkles, Heart, Star, Check, CheckCircle2, Search, Filter, RefreshCw, Eye, BookOpen, Layers, ShieldCheck, Sun, Leaf, Palette } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import ShadeFinder from './components/ShadeFinder';
import RoutineBuilder from './components/RoutineBuilder';
import CartDrawer from './components/CartDrawer';
import ContactSection from './components/ContactSection';
import { PRODUCTS } from './data/products';
import { Product, Shade, CartItem, Category } from './types';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Cart State (Hydrated from local storage)
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem('jm_glow_cart');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [cartOpen, setCartOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  // Search & Category Filter states
  const [selectedCategory, setSelectedCategory] = useState<Category>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterBestSeller, setFilterBestSeller] = useState(false);
  const [filterNew, setFilterNew] = useState(false);

  // Custom Toast State
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Update localStorage whenever cart updates
  useEffect(() => {
    try {
      localStorage.setItem('jm_glow_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Error saving to localStorage', e);
    }
  }, [cart]);

  // Section Tracking on Scroll to keep Nav indicator correctly synchronized
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['inicio', 'productos', 'finder', 'routine', 'filosofia'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavigate = (sectionId: string) => {
    setActiveSection(sectionId);
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Toast Helper
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
  };

  useEffect(() => {
    if (toastMessage) {
      const timer = setTimeout(() => {
        setToastMessage(null);
      }, 4000);
      return () => clearTimeout(timer);
    }
  }, [toastMessage]);

  // Cart operations
  const handleAddToCart = (product: Product, selectedShade: Shade, quantity = 1) => {
    const cartItemId = `${product.id}-${selectedShade.id}`;
    
    setCart((prevCart) => {
      const existingItemIdx = prevCart.findIndex((i) => i.id === cartItemId);
      if (existingItemIdx > -1) {
        const updated = [...prevCart];
        updated[existingItemIdx].quantity += quantity;
        return updated;
      } else {
        return [
          ...prevCart,
          {
            id: cartItemId,
            product,
            selectedShade,
            quantity
          }
        ];
      }
    });

    triggerToast(`¡Se añadió ${quantity}x ${product.name} (${selectedShade.name}) a tu bolsa!`);
  };

  const handleUpdateQuantity = (itemId: string, newQuantity: number) => {
    if (newQuantity < 1) return;
    setCart((prevCart) =>
      prevCart.map((item) => (item.id === itemId ? { ...item, quantity: newQuantity } : item))
    );
  };

  const handleRemoveItem = (itemId: string) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== itemId));
    triggerToast('¡Producto eliminado de tu bolsa!');
  };

  const handleClearCart = () => {
    setCart([]);
  };

  // Total cart quantities
  const totalCartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Products filtering Logic
  const filteredProducts = PRODUCTS.filter((p) => {
    const matchCategory = selectedCategory === 'todos' || p.category === selectedCategory;
    const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                        p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                        p.categoryLabel.toLowerCase().includes(searchQuery.toLowerCase());
    const matchBestSeller = !filterBestSeller || p.isBestSeller;
    const matchNew = !filterNew || p.isNew;
    return matchCategory && matchSearch && matchBestSeller && matchNew;
  });

  const resetFilters = () => {
    setSelectedCategory('todos');
    setSearchQuery('');
    setFilterBestSeller(false);
    setFilterNew(false);
  };

  return (
    <div className="min-h-screen bg-[#FFFDFB] text-stone-900 selection:bg-rose-100 selection:text-rose-900 font-sans antialiased overflow-x-hidden">
      
      {/* Toast Overlay */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 50, x: '-50%' }}
            animate={{ opacity: 1, scale: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, scale: 0.9, y: 20, x: '-50%' }}
            className="fixed bottom-6 left-1/2 z-50 bg-stone-950 text-white rounded-full px-6 py-3.5 shadow-2xl border border-rose-400/20 flex items-center space-x-3 w-fit max-w-sm sm:max-w-md pointer-events-none"
          >
            <Sparkles className="w-4.5 h-4.5 text-rose-300 animate-pulse flex-shrink-0" />
            <span className="text-[12px] md:text-xs tracking-wider uppercase font-semibold text-stone-100 truncate">
              {toastMessage}
            </span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Primary Header Navbar */}
      <Navbar
        cartCount={totalCartCount}
        onCartClick={() => setCartOpen(true)}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Sections */}
      <main>
        
        {/* Intro Hero Section */}
        <section id="inicio">
          <Hero
            onShopClick={() => handleNavigate('productos')}
            onFinderClick={() => handleNavigate('finder')}
          />
        </section>

        {/* Dynamic & Sophisticated E-Commerce Catalog Section */}
        <section id="productos" className="py-20 md:py-24 bg-white border-t border-stone-200/50">
          <div className="max-w-7xl mx-auto px-6 md:px-12">
            
            {/* Catalog Descriptor Header */}
            <div className="text-center md:text-left md:flex md:items-end md:justify-between mb-12">
              <div className="space-y-1">
                <span className="text-[10px] font-bold uppercase text-rose-600 tracking-widest block font-sans">
                  CONOCE TU PRÓXIMO AMOR DE MAQUILLAJE
                </span>
                <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-extrabold text-stone-950">
                  Las Colecciones
                </h2>
                <p className="text-stone-500 text-xs md:text-sm max-w-lg font-sans font-light">
                  Formulaciones botánicas puras con pigmentos bio-compatibles y polvos minerales. Escoge el brillo que mejor sintonice con tu luz.
                </p>
              </div>

              {/* Reset filter button if active filters exist */}
              {(selectedCategory !== 'todos' || searchQuery || filterBestSeller || filterNew) && (
                <button
                  onClick={resetFilters}
                  className="mt-4 md:mt-0 px-4 py-2 border border-dashed border-stone-300 hover:border-rose-500 text-stone-600 hover:text-rose-600 rounded-md text-[10px] font-sans font-bold uppercase tracking-wider transition-all duration-300 flex items-center space-x-1.5 cursor-pointer ml-auto md:ml-0"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Limpiar Filtros</span>
                </button>
              )}
            </div>

            {/* Smart Interactive Search and Filtering Rails */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center mb-10 pb-6 border-b border-stone-100">
              
              {/* Category selector row */}
              <div className="lg:col-span-6 flex flex-wrap gap-2.5">
                {(['todos', 'rostro', 'brillo', 'labios'] as Category[]).map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-5 py-2.5 uppercase tracking-widest text-[10px] sm:text-[11px] font-bold border rounded-full transition-all duration-300 cursor-pointer ${
                      selectedCategory === cat
                        ? 'bg-stone-950 border-stone-950 text-white shadow-md'
                        : 'bg-stone-50 border-stone-200 hover:border-stone-400 hover:bg-white text-stone-600'
                    }`}
                  >
                    {cat === 'todos' && 'Ver Todo'}
                    {cat === 'rostro' && 'Rostro'}
                    {cat === 'brillo' && 'Iluminación'}
                    {cat === 'labios' && 'Labios'}
                  </button>
                ))}
              </div>

              {/* Live search input bar */}
              <div className="lg:col-span-4 relative">
                <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400">
                  <Search className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  placeholder="Buscar cosmético (Lustre, Gloss...)"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-[#fcfaf7] hover:bg-white border border-stone-200 focus:border-stone-400 focus:bg-white transition-all text-xs rounded-lg placeholder-stone-400 text-stone-900"
                />
              </div>

              {/* Badges Toggles */}
              <div className="lg:col-span-2 flex justify-start lg:justify-end gap-3 select-none">
                <button
                  onClick={() => setFilterBestSeller(!filterBestSeller)}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md border text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                    filterBestSeller
                      ? 'bg-rose-100 border-rose-300 text-rose-900 font-extrabold'
                      : 'border-stone-100 hover:border-stone-300 bg-stone-50/50 text-stone-500'
                  }`}
                >
                  <Star className={`w-3 h-3 ${filterBestSeller ? 'fill-current' : ''}`} />
                  <span>Favoritos</span>
                </button>
                <button
                  onClick={() => setFilterNew(!filterNew)}
                  className={`flex items-center space-x-1 px-3 py-2 rounded-md border text-[10px] uppercase font-bold tracking-wider transition-all cursor-pointer ${
                    filterNew
                      ? 'bg-rose-100 border-rose-300 text-rose-900 font-extrabold'
                      : 'border-stone-100 hover:border-stone-300 bg-stone-50/50 text-stone-500'
                  }`}
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Novedades</span>
                </button>
              </div>
            </div>

            {/* Micro Counter Indicator */}
            <div className="mb-8 text-stone-400 text-xs font-sans tracking-wide italic font-light">
              Mostrando <span className="font-semibold text-stone-800">{filteredProducts.length}</span> productos recomendados
              {selectedCategory !== 'todos' ? ` para la sección Colección ${selectedCategory}` : ''}
              {searchQuery ? ` que coinciden con "${searchQuery}"` : ''}
            </div>

            {/* Core Product Grid Display */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onAddToCart={(p, shade) => handleAddToCart(p, shade, 1)}
                    onQuickView={(p) => setQuickViewProduct(p)}
                  />
                ))}
              </div>
            ) : (
              <div className="py-24 max-w-lg mx-auto text-center space-y-4">
                <div className="w-16 h-16 bg-rose-50 border border-rose-200 rounded-full flex items-center justify-center text-rose-600 mx-auto">
                  <Filter className="w-6 h-6 animate-pulse" />
                </div>
                <div className="space-y-1.5">
                  <h4 className="font-serif font-bold text-stone-900 text-xl">Ningún cosmético encaja con tus filtros</h4>
                  <p className="text-stone-500 text-xs">
                    Prueba modificando tus términos de búsqueda o removiendo los botones de filtrado activo de J & M.
                  </p>
                </div>
                <button
                  onClick={resetFilters}
                  className="py-2.5 px-6 bg-stone-950 hover:bg-rose-500 text-white font-sans text-xs uppercase tracking-widest font-semibold transition-all rounded-xs cursor-pointer inline-block"
                >
                  Restaurar Búsqueda
                </button>
              </div>
            )}
          </div>
        </section>

        {/* Diagnostic Applet Module: Golden Shade Finder */}
        <section id="finder" className="py-20 md:py-24 bg-[#FAF8F5] relative overflow-hidden">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <ShadeFinder onAddToCart={handleAddToCart} />
          </div>
        </section>

        {/* Personalized Interactive Routine Creator */}
        <section id="routine" className="py-20 md:py-24 bg-white relative">
          <div className="max-w-6xl mx-auto px-6 md:px-12">
            <RoutineBuilder 
              onAddToCart={handleAddToCart}
              onQuickView={(p) => setQuickViewProduct(p)}
            />
          </div>
        </section>

        {/* Philosophy, Editorial Branding & Core Values Segment */}
        <section id="filosofia" className="py-20 md:py-24 bg-stone-950 text-white relative overflow-hidden">
          {/* Subtle luxurious gold circles */}
          <div className="absolute top-0 left-0 w-80 h-80 bg-rose-400/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-rose-300/15 rounded-full blur-3xl pointer-events-none" />
          
          <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-8 items-center">
              
              {/* Story Descriptor Column */}
              <div className="lg:col-span-6 space-y-6">
                <div className="space-y-2">
                  <span className="text-[10px] font-bold text-rose-400 uppercase tracking-widest block font-sans">
                     NUESTRA FILOSOFÍA DE LUZ
                  </span>
                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-light tracking-tight leading-tight">
                    Cuidamos tu piel. <br />
                    Conectamos tu <span className="font-bold italic text-rose-400">energía natural.</span>
                  </h3>
                </div>

                <p className="text-stone-300 text-xs sm:text-sm lg:text-base font-sans font-light leading-relaxed">
                  Para **J & M. Glow Cosmetics**, el resplandor no es un truco reflectante superficial; es el reflejo óptico de una piel saturada de agua, oxigenada y nutrida con fitonutrientes saludables.
                </p>
                <p className="text-stone-400 text-xs sm:text-sm font-sans font-light leading-relaxed">
                  Creamos piezas de maquillaje híbridas adaptando activos dermatológicos como el Escualano de oliva de primer prensado, péptidos naturales, aceites esenciales ultra-puros e inocuos minerales preciosos. No más siliconas pesadas que sofocan la tez: solo luz pura, ligera y respirable.
                </p>

                {/* Grid features */}
                <div className="grid grid-cols-2 gap-6 pt-6 border-t border-white/10">
                  <div className="space-y-1.5 p-4 rounded-xl hover:bg-white/5 transition-all">
                    <div className="w-8 h-8 rounded-full bg-rose-400/15 text-rose-400 flex items-center justify-center">
                      <Leaf className="w-4 h-4" />
                    </div>
                    <h5 className="font-serif font-bold text-base text-rose-400">Ingredientes Botánicos</h5>
                    <p className="text-[11px] text-stone-400 leading-relaxed font-light font-sans">
                      Semillas de Jojoba, manteca de karité cruda, y extractos aromáticos calmantes.
                    </p>
                  </div>

                  <div className="space-y-1.5 p-4 rounded-xl hover:bg-white/5 transition-all">
                    <div className="w-8 h-8 rounded-full bg-rose-400/10 text-rose-300 flex items-center justify-center">
                      <Sun className="w-4 h-4" />
                    </div>
                    <h5 className="font-serif font-bold text-base text-rose-300">Espectro Inteligente</h5>
                    <p className="text-[11px] text-stone-400 leading-relaxed font-light font-sans">
                      Perlas finas cortadas a láser que refractan la luz de forma tridimensional.
                    </p>
                  </div>
                </div>
              </div>

              {/* Graphic collage column */}
              <div className="lg:col-span-6 flex justify-center items-center relative">
                <div className="relative w-full max-w-md aspect-[1.1] rounded-3xl overflow-hidden shadow-2xl border border-white/10 group">
                  <div className="absolute inset-0 bg-stone-900 overflow-hidden">
                    <img
                      src="https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=1200"
                      alt="Cosmetics Still-life"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center scale-102 group-hover:scale-105 transition-transform duration-700 opacity-90"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-900/20 to-transparent p-8 flex flex-col justify-end">
                    <span className="text-[10px] text-rose-450 uppercase tracking-widest font-bold">In-house Studio</span>
                    <h4 className="font-serif text-xl sm:text-2xl font-bold text-white mt-1">Sostenible por naturaleza</h4>
                    <p className="text-stone-300 text-xs mt-1 font-light max-w-sm">
                      Envases recargables, compostables y trazabilidad íntegra desde el campo a tu tocador.
                    </p>
                  </div>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Contact, Testimonials & Premium Newsletter Sign-up */}
        <ContactSection />

      </main>

      {/* Modern Luxury Charcoal/White Footer */}
      <footer className="bg-stone-950 text-white pt-16 pb-12 border-t border-white/5 font-sans relative">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          
          {/* Brand Info */}
          <div className="space-y-4">
            <h4 className="font-serif text-2xl font-black tracking-wider text-white">
              J & M<span className="text-rose-300 font-sans italic font-light">. Glow</span>
            </h4>
            <p className="text-[11px] text-stone-400 leading-relaxed font-light font-sans">
              Alta cosmética botánica que sincroniza hidratación activa de nivel clínico con luz pura tridimensional. Respeta y potencia tu resplandor.
            </p>
            <span className="text-[10px] tracking-wider font-semibold text-stone-500 block">
              © 2026 J & M. Belleza con propósito.
            </span>
          </div>

          {/* Quick links to sections */}
          <div className="space-y-4">
            <h5 className="font-serif font-bold text-sm text-rose-300 uppercase tracking-widest">Navegación</h5>
            <ul className="space-y-2 text-[11.5px] text-stone-300 font-light">
              <li>
                <button onClick={() => handleNavigate('inicio')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Inicio del Brillo
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('productos')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Colecciones Exclusivas
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('finder')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Matched Skin Finder
                </button>
              </li>
              <li>
                <button onClick={() => handleNavigate('routine')} className="hover:text-white transition-colors cursor-pointer text-left">
                  Rutinas Recomendadas
                </button>
              </li>
            </ul>
          </div>

          {/* Core commitment list */}
          <div className="space-y-4">
            <h5 className="font-serif font-bold text-sm text-gold-300 uppercase tracking-widest">Compromisos</h5>
            <ul className="space-y-2 text-[11.2px] text-stone-400 font-light font-sans">
              <li className="flex items-center space-x-2">
                <Check className="w-3.5 h-3.5 text-gold-400" />
                <span>Cruelty-Free Verificado</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-3.5 h-3.5 text-gold-400" />
                <span>Fórmulas 100% Biodegradables</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-3.5 h-3.5 text-gold-400" />
                <span>Embalajes Eco-Sostenible</span>
              </li>
              <li className="flex items-center space-x-2">
                <Check className="w-3.5 h-3.5 text-gold-400" />
                <span>Cero microplásticos o talcos</span>
              </li>
            </ul>
          </div>

          {/* Legal / Social Block */}
          <div className="space-y-4">
            <h5 className="font-serif font-bold text-sm text-gold-300 uppercase tracking-widest">Redes de Comunidad</h5>
            <p className="text-[11px] text-stone-400 font-sans leading-relaxed">
              Comparte tu look utilizando el hashtag <span className="text-white font-medium">#MyJMGlow</span> para figurar en nuestras musas semanales de Instagram.
            </p>
            <div className="flex gap-4 pt-1 text-xs text-stone-400 font-bold tracking-widest uppercase">
              <a href="#" className="hover:text-white transition-colors">Instagram</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">Pinterest</a>
              <span>•</span>
              <a href="#" className="hover:text-white transition-colors">TikTok</a>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-6 md:px-12 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-stone-500 text-[10px] uppercase tracking-wider">
          <div>
            Diseñado meticulosamente para J & M Glow Cosmetics. Todos los derechos reservados.
          </div>
          <div className="flex gap-4">
            <a href="#" className="hover:text-stone-300">Términos de Servicio</a>
            <a href="#" className="hover:text-stone-300">Aviso de Privacidad</a>
            <a href="#" className="hover:text-stone-300">Políticas de Envío</a>
          </div>
        </div>
      </footer>

      {/* Shopping Cart Side Drawer Widget */}
      <AnimatePresence>
        {cartOpen && (
          <CartDrawer
            isOpen={cartOpen}
            onClose={() => setCartOpen(false)}
            cartItems={cart}
            onUpdateQuantity={handleUpdateQuantity}
            onRemoveItem={handleRemoveItem}
            onClearCart={handleClearCart}
          />
        )}
      </AnimatePresence>

      {/* Quick View Details Modal Popup */}
      <AnimatePresence>
        {quickViewProduct && (
          <ProductModal
            product={quickViewProduct}
            onClose={() => setQuickViewProduct(null)}
            onAddToCart={handleAddToCart}
          />
        )}
      </AnimatePresence>

    </div>
  );
}
