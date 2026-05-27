import { Sparkles, ArrowRight, Heart, Shield, HelpCircle, Flame } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onShopClick: () => void;
  onFinderClick: () => void;
}

export default function Hero({ onShopClick, onFinderClick }: HeroProps) {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#fff5f6] via-[#fffbfb] to-white py-12 md:py-20 lg:py-24">
      {/* Decorative Golden Orbs */}
      <div className="absolute top-1/4 -right-24 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl -z-10 pointer-events-none" />
      <div className="absolute bottom-1/8 -left-32 w-[450px] h-[450px] bg-rose-100/40 rounded-full blur-3xl -z-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left column: Editorial Copy */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="lg:col-span-7 flex flex-col space-y-6 text-stone-900 z-10"
        >
          <motion.div variants={itemVariants} className="inline-flex items-center space-x-2 bg-rose-50 border border-rose-200/60 px-3 py-1.5 rounded-full w-fit">
            <Sparkles className="w-4.5 h-4.5 text-rose-500" />
            <span className="text-[10px] md:text-xs font-semibold uppercase tracking-widest text-rose-700 font-sans">
              Colección Alta Gama Re-imaginada
            </span>
          </motion.div>

          <motion.h1
            variants={itemVariants}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light font-serif tracking-tight leading-[1.05] text-stone-950"
          >
            Libera tu dewy <br />
            <span className="font-semibold italic text-rose-500 block sm:inline">brillo interior.</span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-stone-600 text-sm md:text-base lg:text-lg font-light leading-relaxed max-w-xl font-sans"
          >
            Descubre cosméticos de alta fidelidad formulados con infusión botánica activa y microperlas de cuarzo rosa reflectoras de luz. Diseñados para potenciar la hidratación celular y esculpir un rubor angelical y dewy en tu rostro.
          </motion.p>

          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row gap-4 pt-4"
          >
            <button
              onClick={onShopClick}
              className="px-8 py-4 bg-stone-950 hover:bg-rose-500 text-white font-sans text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 rounded-xs flex items-center justify-center space-x-2.5 shadow-lg shadow-stone-950/10 hover:shadow-rose-400/20 cursor-pointer"
            >
              <span>Comprar la Colección</span>
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={onFinderClick}
              className="px-8 py-4 bg-white/70 hover:bg-rose-50 text-stone-900 border border-stone-200 hover:border-rose-300 font-sans text-xs uppercase tracking-[0.2em] font-semibold transition-all duration-300 rounded-xs flex items-center justify-center space-x-2 cursor-pointer backdrop-blur-xs"
            >
              <span>Encuentra tu Tono</span>
            </button>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-2 pt-8 border-t border-stone-200/50 max-w-2xl text-[11px] uppercase tracking-wider font-semibold text-stone-500 font-sans"
          >
            <div className="flex items-center space-x-2">
              <div className="p-1 rounded-sm bg-rose-50 border border-rose-100">
                <Heart className="w-4.5 h-4.5 text-rose-500" />
              </div>
              <span>100% Vegano</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="p-1 rounded-sm bg-rose-50 border border-rose-100">
                <Shield className="w-4.5 h-4.5 text-rose-500" />
              </div>
              <span>Sin Parabenos</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="p-1 rounded-sm bg-rose-50 border border-rose-100">
                <HelpCircle className="w-4.5 h-4.5 text-rose-500" />
              </div>
              <span>Dermo Probado</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="p-1 rounded-sm bg-rose-50 border border-rose-100">
                <Flame className="w-4.5 h-4.5 text-rose-500" />
              </div>
              <span>Cruelty-Free</span>
            </div>
          </motion.div>
        </motion.div>

        {/* Right column: Interactive Immersive Collages with badges */}
        <div className="lg:col-span-5 relative mt-6 lg:mt-0 flex justify-center items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: 'easeOut' }}
            className="relative w-full max-w-sm sm:max-w-md aspect-[4/5] rounded-3xl"
          >
            {/* Elegant Main Image Framing */}
            <div className="absolute inset-2 border border-rose-300/40 rounded-2xl -z-10 transform rotate-1 transition-transform" />
            <div className="absolute inset-0 bg-stone-100 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1200"
                alt="J & M. Glow Luxury Model"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center scale-102 hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/40 via-stone-900/10 to-transparent" />
            </div>

            {/* Float Card 1: Best Seller Tag */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.8, type: 'spring' }}
              className="absolute -bottom-6 -right-6 md:-right-8 bg-white/95 backdrop-blur-md p-4 rounded-xl shadow-xl shadow-black/8 border border-rose-100 flex items-center space-x-3 w-[185px] select-none"
            >
              <div className="w-10 h-10 rounded-lg overflow-hidden bg-stone-100">
                <img
                  src="https://images.unsplash.com/photo-1596704017254-9b121068fb31?q=80&w=300"
                  alt="Lustre Skin"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-rose-600 uppercase tracking-wider">Favorito Nº 1</span>
                <span className="text-xs font-semibold text-stone-950">Lustre Skin Tint</span>
                <span className="text-[10px] text-stone-500 font-mono font-medium">$32.00 USD</span>
              </div>
            </motion.div>

            {/* Float Badge 2: Organic Dewy Glow */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 1, type: 'spring' }}
              className="absolute top-12 -left-6 md:-left-10 bg-black/95 text-white py-2 px-3.5 rounded-lg shadow-lg border border-rose-400/20 flex items-center space-x-2 select-none"
            >
              <div className="w-2 h-2 rounded-full bg-rose-400 animate-ping" />
              <span className="text-[10px] uppercase font-semibold font-sans tracking-widest text-[#fde4e6]">
                Acabado Húmedo
              </span>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
