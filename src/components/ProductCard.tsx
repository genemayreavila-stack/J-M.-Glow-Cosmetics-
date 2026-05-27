import React, { useState } from 'react';
import { Star, Eye, ShoppingCart } from 'lucide-react';
import { Product, Shade } from '../types';
import { motion } from 'motion/react';

interface ProductCardProps {
  key?: string;
  product: Product;
  onAddToCart: (product: Product, selectedShade: Shade) => void;
  onQuickView: (product: Product) => void;
}

export default function ProductCard({ product, onAddToCart, onQuickView }: ProductCardProps) {
  // Default to first shade
  const [selectedShade, setSelectedShade] = useState<Shade>(product.shades[0]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6 }}
      className="bg-white group rounded-xl overflow-hidden border border-stone-200/50 hover:border-rose-300 hover:shadow-2xl hover:shadow-rose-500/5 transition-all duration-500 flex flex-col h-full relative"
    >
      {/* Badges */}
      <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
        {product.isBestSeller && (
          <span className="bg-black text-white text-[9px] font-semibold uppercase tracking-[0.15em] px-3 py-1 rounded-sm shadow-xs select-none">
            Best Seller
          </span>
        )}
        {product.isNew && (
          <span className="bg-rose-500 text-white text-[9px] font-semibold uppercase tracking-[0.15em] px-3 py-1 rounded-sm shadow-xs select-none">
            Nuevo
          </span>
        )}
      </div>

      {/* Image and Quick Actions */}
      <div className="relative overflow-hidden aspect-[4/5] bg-stone-50 select-none">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />

        {/* Hover overlay mask */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-stone-950/70 via-stone-950/20 to-transparent p-5 opacity-0 group-hover:opacity-100 transition-all duration-300 flex justify-center space-x-3">
          <button
            onClick={() => onQuickView(product)}
            className="flex items-center space-x-2 bg-white/95 hover:bg-rose-500 hover:text-white text-stone-950 px-4 py-2.5 rounded-sm text-[10px] uppercase tracking-widest font-semibold font-sans transition-all duration-300 shadow-md cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5" />
            <span>Vista Rápida</span>
          </button>
        </div>
      </div>

      {/* Info Details */}
      <div className="p-5 flex flex-col flex-1 text-center items-center">
        <span className="text-[10px] uppercase tracking-widest font-bold text-rose-500 mb-1 font-sans">
          {product.categoryLabel}
        </span>
        <h3 className="font-serif text-lg font-medium text-stone-900 group-hover:text-rose-600 transition-colors duration-300">
          {product.name}
        </h3>

        {/* Ratings */}
        <div className="flex items-center space-x-1.5 my-2">
          <div className="flex text-rose-450">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className={`w-3.5 h-3.5 fill-current ${
                  i < Math.floor(product.rating) ? 'text-rose-500' : 'text-stone-200'
                }`}
              />
            ))}
          </div>
          <span className="text-[10px] font-mono text-stone-400 italic">({product.reviewsCount})</span>
        </div>

        {/* Active Shade Selector Mini-Bar (if product has active shades) */}
        {product.shades.length > 1 && (
          <div className="my-2 flex flex-col items-center">
            <div className="flex items-center space-x-2.5">
              {product.shades.map((shade) => (
                <button
                  key={shade.id}
                  onClick={() => setSelectedShade(shade)}
                  style={{ backgroundColor: shade.hex }}
                  title={shade.name}
                  className={`w-5 fill-current h-5 rounded-full border cursor-pointer transition-all duration-300 ${
                    selectedShade.id === shade.id
                      ? 'border-stone-950 scale-120 shadow-md shadow-stone-950/20 z-10'
                      : 'border-stone-200 hover:scale-110'
                  }`}
                />
              ))}
            </div>
            <span className="text-[10px] font-sans text-stone-500 mt-1.5 h-4 italic">
              Tono: {selectedShade.name}
            </span>
          </div>
        )}

        {/* Price and Add button */}
        <div className="mt-auto pt-4 w-full border-t border-stone-100 flex flex-col items-center">
          <span className="text-sm font-semibold tracking-wide text-stone-950 font-mono mb-3">
            $ {product.price.toFixed(2)} USD
          </span>

          <button
            onClick={() => onAddToCart(product, selectedShade)}
            className="w-full py-2.5 border border-stone-950 hover:bg-stone-950 text-stone-950 hover:text-white transition-all duration-300 text-[10px] font-sans uppercase tracking-widest font-semibold flex items-center justify-center space-x-2 cursor-pointer"
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            <span>Añadir a la Bolsa</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
