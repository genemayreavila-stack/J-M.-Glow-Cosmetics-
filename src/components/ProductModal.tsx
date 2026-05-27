import { useState, useEffect } from 'react';
import { X, Star, Check, Plus, Minus, Info, ShieldCheck } from 'lucide-react';
import { Product, Shade } from '../types';
import { motion } from 'motion/react';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, selectedShade: Shade, quantity: number) => void;
}

export default function ProductModal({ product, onClose, onAddToCart }: ProductModalProps) {
  const [selectedShade, setSelectedShade] = useState<Shade | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState<'info' | 'ingredientes'>('info');

  useEffect(() => {
    if (product) {
      setSelectedShade(product.shades[0]);
      setQuantity(1);
      setActiveTab('info');
    }
  }, [product]);

  // Clean-up scroll blocking on body
  useEffect(() => {
    if (product) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [product]);

  if (!product || !selectedShade) return null;

  const handleDecrease = () => quantity > 1 && setQuantity(quantity - 1);
  const handleIncrease = () => setQuantity(quantity + 1);

  const handleAdd = () => {
    onAddToCart(product, selectedShade, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-stone-950/60 backdrop-blur-sm"
      />

      {/* Modal Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="relative bg-white w-full max-w-4xl max-h-[90vh] rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row z-10 border border-stone-200"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 text-stone-500 hover:text-stone-950 bg-white/85 hover:bg-stone-100 rounded-full cursor-pointer transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Image Slider Area */}
        <div className="md:w-1/2 relative bg-stone-50 overflow-hidden h-44 sm:h-56 md:h-auto shrink-0">
          <img
            src={product.image}
            alt={product.name}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
          
          {/* Subtle watermark overlay */}
          <div className="absolute bottom-4 left-4 text-white/70 font-serif text-xs tracking-widest select-none bg-black/30 backdrop-blur-xs py-1 px-2.5 rounded-md">
            J & M. Glow Premium
          </div>
        </div>

        {/* Modal Right Side Content Details info */}
        <div className="md:w-1/2 p-5 md:p-8 overflow-y-auto flex flex-col flex-1 max-h-[45vh] md:max-h-none">
          {/* Header */}
          <div>
            <span className="text-[10px] uppercase tracking-[0.2em] font-bold text-rose-600 font-sans">
              {product.categoryLabel}
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-stone-950 mt-1">
              {product.name}
            </h2>

            {/* Ratings */}
            <div className="flex items-center space-x-2 mt-2">
              <div className="flex text-rose-400">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-3.5 h-3.5 fill-current ${
                      i < Math.floor(product.rating) ? 'text-rose-400' : 'text-stone-200'
                    }`}
                  />
                ))}
              </div>
              <span className="text-[11px] font-semibold text-stone-700 font-mono">
                {product.rating.toFixed(1)} / 5.0
              </span>
              <span className="text-stone-300">•</span>
              <span className="text-[11px] text-stone-500 font-sans">
                {product.reviewsCount} opiniones verificadas
              </span>
            </div>
          </div>

          {/* Pricing */}
          <div className="my-4 pb-4 border-b border-stone-100 flex items-center justify-between">
            <span className="text-xl font-bold font-mono text-stone-950">
              $ {product.price.toFixed(2)} USD
            </span>
            <span className="text-[10px] uppercase font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-xs flex items-center gap-1">
              <ShieldCheck className="w-3 h-3" /> En Stock
            </span>
          </div>

          {/* Shade Picker Radio Options */}
          {product.shades.length > 1 && (
            <div className="mb-6">
              <label className="block text-[11px] uppercase tracking-widest font-black text-stone-600 mb-2.5 font-sans">
                Selecciona tu acabado / Tono: 
              </label>
              <div className="flex flex-wrap gap-3">
                {product.shades.map((shade) => (
                  <button
                    key={shade.id}
                    onClick={() => setSelectedShade(shade)}
                    className={`flex items-center space-x-2 border py-1.5 px-3 rounded-full cursor-pointer transition-all duration-300 ${
                      selectedShade.id === shade.id
                        ? 'border-stone-950 bg-stone-950 text-white shadow-md'
                        : 'border-stone-200 bg-stone-50 hover:border-stone-400 text-stone-800'
                    }`}
                  >
                    <span
                      style={{ backgroundColor: shade.hex }}
                      className="w-3.5 h-3.5 rounded-full border border-stone-300 shadow-inner"
                    />
                    <span className="text-[11px] font-medium font-sans">{shade.name}</span>
                  </button>
                ))}
              </div>
              <p className="text-[11px] text-stone-500 font-sans mt-2.5 italic">
                {selectedShade.description}
              </p>
            </div>
          )}

          {/* Tabs Navigation */}
          <div className="border-b border-stone-100 flex space-x-6 mb-4">
            <button
              onClick={() => setActiveTab('info')}
              className={`pb-2 text-[11px] uppercase tracking-widest font-black transition-colors border-b-2 cursor-pointer ${
                activeTab === 'info'
                  ? 'border-rose-500 text-stone-950'
                  : 'border-transparent text-stone-400 hover:text-stone-950'
              }`}
            >
              Descripción y Beneficios
            </button>
            <button
              onClick={() => setActiveTab('ingredientes')}
              className={`pb-2 text-[11px] uppercase tracking-widest font-black transition-colors border-b-2 cursor-pointer ${
                activeTab === 'ingredientes'
                  ? 'border-rose-500 text-stone-950'
                  : 'border-transparent text-stone-400 hover:text-stone-950'
              }`}
            >
              Ingredientes Seguros
            </button>
          </div>

          {/* Tab Content details */}
          <div className="flex-1 min-h-[120px] mb-6 font-sans">
            {activeTab === 'info' ? (
              <div className="space-y-4">
                <p className="text-stone-600 text-[13px] leading-relaxed font-light">
                  {product.longDescription}
                </p>
                <div>
                  <h4 className="text-[11px] uppercase font-black text-stone-800 tracking-wider mb-2">
                    Beneficios Clave:
                  </h4>
                  <ul className="space-y-1.5 text-stone-600 text-[12px] font-light">
                    {product.benefits.map((benefit, idx) => (
                      <li key={idx} className="flex gap-2">
                        <Check className="w-4 h-4 text-rose-500 shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-start gap-2 bg-stone-50 p-3.5 border border-stone-100 rounded-lg">
                  <Info className="w-4.5 h-4.5 text-rose-600 shrink-0 mt-0.5" />
                  <span className="text-[11px] text-stone-600 font-light leading-relaxed">
                    Nuestros ingredientes son seleccionados de fuentes orgánicas regenerativas y libres de organismos modificados genéticamente (No-GMO). No testeamos en animales y evitamos químicos pesados.
                  </span>
                </div>
                <div className="bg-[#fff8f9]/50 p-3 rounded-lg border border-rose-200/20">
                  <span className="text-[10px] uppercase font-bold text-stone-400 block mb-1">
                    Fórmula Activa:
                  </span>
                  <p className="text-stone-800 text-[11px] italic leading-relaxed">
                    {product.ingredients}
                  </p>
                </div>
              </div>
            )}
          </div>

          {/* Quantity selection AND Add to Bag button */}
          <div className="mt-auto pt-4 border-t border-stone-100 flex items-center space-x-4">
            <div className="flex items-center order border-stone-200 rounded-sm py-1 bg-stone-50">
              <button
                onClick={handleDecrease}
                className="px-3.5 py-1.5 hover:text-rose-500 cursor-pointer text-stone-500 transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="px-4 font-mono font-semibold text-stone-950 text-sm select-none">
                {quantity}
              </span>
              <button
                onClick={handleIncrease}
                className="px-3.5 py-1.5 hover:text-rose-500 cursor-pointer text-stone-500 transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>

            <button
              onClick={handleAdd}
              className="flex-1 py-3.5 bg-stone-950 hover:bg-rose-500 text-white font-sans text-xs uppercase tracking-[0.2em] font-semibold transition-colors rounded-sm shadow-md shadow-stone-950/15 cursor-pointer"
            >
              Añadir {quantity} a la Bolsa
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
