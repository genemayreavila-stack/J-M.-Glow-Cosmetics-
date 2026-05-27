import React, { useState } from 'react';
import { Star, Send, Sparkles, CheckCircle, ChevronLeft, ChevronRight, Bookmark } from 'lucide-react';
import { REVIEWS } from '../data/products';
import { motion, AnimatePresence } from 'motion/react';

export default function ContactSection() {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [activeReviewIdx, setActiveReviewIdx] = useState(0);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubscribed(true);
  };

  const handleNextReview = () => {
    setActiveReviewIdx((prev) => (prev === REVIEWS.length - 1 ? 0 : prev + 1));
  };

  const handlePrevReview = () => {
    setActiveReviewIdx((prev) => (prev === 0 ? REVIEWS.length - 1 : prev - 1));
  };

  const activeReview = REVIEWS[activeReviewIdx];

  return (
    <section className="py-20 md:py-24 bg-[#fbf9f6] border-t border-stone-200/50">
      <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-12 items-center">
        {/* Left: Glowing Testimonials Slideshow with high contrast */}
        <div className="lg:col-span-6 flex flex-col space-y-6 text-left relative">
          <div className="absolute top-0 right-1/4 w-32 h-32 bg-rose-200/10 rounded-full blur-2xl pointer-events-none" />

          <div className="space-y-1.5 select-none">
            <span className="text-[10px] font-bold uppercase text-rose-600 tracking-widest font-sans block">
              EXPERIENCIAS GLOW
            </span>
            <h3 className="font-serif text-3xl md:text-4xl font-semibold text-stone-950">
              Lo que opinan nuestras musas
            </h3>
            <p className="text-stone-500 text-xs md:text-sm font-sans max-w-md font-light">
              Opiniones 100% verificadas recolectadas directamente de nuestra comunidad de belleza orgánica y profesionales.
            </p>
          </div>

          {/* Slideshow Card */}
          <div className="bg-white border border-stone-200/80 p-8 rounded-2xl shadow-xl shadow-stone-950/2 flex flex-col justify-between min-h-[300px] relative">
            <Bookmark className="w-10 h-10 text-rose-100 absolute top-6 right-6 select-none pointer-events-none" />

            <div className="space-y-5">
              {/* Stars */}
              <div className="flex text-rose-400">
                {Array.from({ length: activeReview.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current text-rose-400" />
                ))}
              </div>

              {/* Review Text content */}
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeReview.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  className="text-stone-700 italic font-sans text-sm md:text-base leading-relaxed font-light"
                >
                  "{activeReview.content}"
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Author row */}
            <div className="pt-6 border-t border-stone-100 flex items-center justify-between mt-6">
              <div>
                <h5 className="font-serif font-bold text-stone-900 text-base">{activeReview.name}</h5>
                <p className="text-[10.5px] font-sans text-stone-500 mt-0.5">
                  Compró: <span className="font-medium text-stone-700">{activeReview.productName}</span> • {activeReview.shadeName}
                </p>
              </div>

              {/* Control arrows */}
              <div className="flex space-x-2">
                <button
                  onClick={handlePrevReview}
                  className="p-2 border border-stone-200 hover:border-stone-400 rounded-full cursor-pointer text-stone-600 transition-colors"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNextReview}
                  className="p-2 border border-stone-200 hover:border-stone-400 rounded-full cursor-pointer text-stone-600 transition-colors"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Immersive Newsletter section with card swap coupon generator */}
        <div className="lg:col-span-6 flex justify-center items-center">
          <div className="w-full max-w-md bg-stone-950 text-white rounded-3xl p-8 md:p-10 shadow-2xl relative overflow-hidden border border-rose-500/10">
            {/* Ambient rose mesh background */}
            <div className="absolute -bottom-32 -right-32 w-72 h-72 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />

            <AnimatePresence mode="wait">
              {!subscribed ? (
                <motion.div
                  key="subscribeForm"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6 text-left"
                >
                  <div className="inline-flex items-center space-x-2 bg-white/10 px-3 py-1 rounded-full w-fit">
                    <Sparkles className="w-3.5 h-3.5 text-rose-350 animate-pulse" />
                    <span className="text-[9px] uppercase tracking-widest font-bold text-rose-100">
                      Club VIP Glow
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-serif text-2xl md:text-3xl font-light">
                      Sé parte del <br />
                      <span className="font-bold italic text-rose-300">resplandor.</span>
                    </h4>
                    <p className="text-stone-300 text-xs md:text-sm font-sans font-light leading-relaxed">
                      Suscríbete para recibir lanzamientos de colecciones exclusivas antes que nadie, guías de tono profesionales y un descuento de bienvenida insuperable.
                    </p>
                  </div>

                  {/* Form input */}
                  <form onSubmit={handleSubscribe} className="space-y-3 pt-2">
                    <div className="relative">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Ingresa tu correo electrónico..."
                        className="w-full bg-white/5 border border-white/10 hover:border-white/30 p-3.5 pl-4 rounded-lg placeholder-stone-500 text-stone-100 text-xs focus:ring-1 focus:ring-rose-450"
                      />
                    </div>
                    <button
                      type="submit"
                      className="w-full py-3.5 bg-rose-500 hover:bg-white text-white hover:text-rose-600 px-4 text-xs font-sans font-bold uppercase tracking-widest transition-all flex items-center justify-center space-x-2 rounded-xs cursor-pointer shadow-md"
                    >
                      <span>Suscribirme al Club</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[10px] text-stone-500 text-center block font-light">
                      Respetamos tu privacidad. Puedes darte de baja en cualquier momento.
                    </span>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="subscribeDone"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="space-y-6 text-center py-6"
                >
                  <div className="w-14 h-14 bg-rose-500 text-white rounded-full flex items-center justify-center mx-auto shadow-lg">
                    <CheckCircle className="w-8 h-8" />
                  </div>

                  <div className="space-y-2">
                    <h4 className="font-serif text-2xl font-bold text-white">
                      ¡Bienvenido al Club VIP!
                    </h4>
                    <p className="text-stone-300 text-xs leading-relaxed max-w-xs mx-auto">
                      Tu registro para <span className="font-bold text-white">{email}</span> se ha procesado. Aquí tienes tu recompensa exclusiva de bienvenida:
                    </p>
                  </div>

                  {/* VIP Access Pass Ticket Visual */}
                  <div className="border border-dashed border-rose-450/40 bg-white/5 p-5 rounded-2xl space-y-3 relative select-none">
                    <span className="text-[10px] uppercase tracking-widest font-bold text-stone-400 block p-0">
                      CODIGO DE BIENVENIDA (15% OFF)
                    </span>
                    <span className="text-2xl font-mono font-bold tracking-widest text-rose-300 select-all block bg-white/10 p-2.5 rounded-lg border border-white/5">
                      VIPGLOW15
                    </span>
                    <p className="text-[10px] text-stone-400 font-light">
                      Copia e ingresa este código en tus compras para aplicar el descuento.
                    </p>
                  </div>

                  <p className="text-[11px] text-[#f5eed3] italic animate-pulse">
                    ¡Gracias por unirte a J & M. Belleza con propósito!
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
