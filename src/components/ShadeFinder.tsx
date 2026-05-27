import { useState } from 'react';
import { Sparkles, ArrowRight, RotateCcw, Check, ShoppingBag, Dna, Info } from 'lucide-react';
import { Product, Shade, Undertone, SkinTone } from '../types';
import { PRODUCTS } from '../data/products';
import { motion, AnimatePresence } from 'motion/react';

interface ShadeFinderProps {
  onAddToCart: (product: Product, selectedShade: Shade) => void;
}

export default function ShadeFinder({ onAddToCart }: ShadeFinderProps) {
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [undertone, setUndertone] = useState<Undertone | null>(null);
  const [skinTone, setSkinTone] = useState<SkinTone | null>(null);
  const [scanProgress, setScanProgress] = useState(0);
  const [scanStep, setScanStep] = useState('');

  const handleSelectUndertone = (ut: Undertone) => {
    setUndertone(ut);
    setStep(2);
  };

  const startScan = (st: SkinTone) => {
    setSkinTone(st);
    setStep(3);
    setScanProgress(0);
    setScanStep('Mapeando matriz de reflectancia...');

    // Simulate scanning checklist steps
    const intervals = [
      { prg: 25, label: 'Mapeando matriz de reflectancia...' },
      { prg: 50, label: 'Calculando dispersión lumínica (dewy coefficient)...' },
      { prg: 75, label: 'Buscando concordancia en catálogo de J & M...' },
      { prg: 100, label: 'Diagnóstico de Brillo Completo.' }
    ];

    intervals.forEach((stepItem, idx) => {
      setTimeout(() => {
        setScanProgress(stepItem.prg);
        setScanStep(stepItem.label);
        if (stepItem.prg === 100) {
          setTimeout(() => {
            setStep(4);
          }, 600);
        }
      }, (idx + 1) * 600);
    });
  };

  const resetFinder = () => {
    setStep(1);
    setUndertone(null);
    setSkinTone(null);
  };

  // Determine standard recommendations based on selections
  const getSelections = (): { tint: { product: Product; shade: Shade }; high: { product: Product; shade: Shade } } => {
    // defaults
    let tintProduct = PRODUCTS.find((p) => p.id === 'lustre-skin-tint') || PRODUCTS[0];
    let tintShade = tintProduct.shades[0];

    let highProduct = PRODUCTS.find((p) => p.id === 'golden-glow-highlighter') || PRODUCTS[1];
    let highShade = highProduct.shades[0];

    // Determine Tint shade
    if (skinTone === 'fair') {
      tintShade = tintProduct.shades.find((s) => s.id === 'lst-100' || s.id === 'lst-150') || tintProduct.shades[0];
    } else if (skinTone === 'medium') {
      tintShade = tintProduct.shades.find((s) => s.id === 'lst-200' || s.id === 'lst-150') || tintProduct.shades[2];
    } else {
      tintShade = tintProduct.shades.find((s) => s.id === 'lst-300' || s.id === 'lst-400') || tintProduct.shades[4];
    }

    // Determine Highlighter shade
    if (undertone === 'cool') {
      highShade = highProduct.shades.find((s) => s.id === 'ggh-champagne') || highProduct.shades[0];
    } else if (undertone === 'warm') {
      highShade = highProduct.shades.find((s) => s.id === 'ggh-bronze' || s.id === 'ggh-rosegold') || highProduct.shades[1];
    } else {
      // neutral
      highShade = highProduct.shades.find((s) => s.id === 'ggh-rosegold') || highProduct.shades[1];
    }

    return {
      tint: { product: tintProduct, shade: tintShade },
      high: { product: highProduct, shade: highShade }
    };
  };

  const recommendations = step === 4 ? getSelections() : null;

  return (
    <div className="bg-white rounded-3xl border border-stone-200 p-8 md:p-12 shadow-xl shadow-rose-500/3 max-w-4xl mx-auto relative overflow-hidden">
      {/* Absolute Glow Backgrounds */}
      <div className="absolute -top-32 -right-32 w-80 h-80 bg-rose-200/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-80 h-80 bg-rose-200/15 rounded-full blur-3xl pointer-events-none" />

      {/* Title Header */}
      <div className="text-center max-w-xl mx-auto mb-10">
        <div className="inline-flex items-center space-x-1.5 bg-rose-50 border border-rose-200/30 px-3.5 py-1 rounded-full mb-3">
          <Sparkles className="w-3.5 h-3.5 text-rose-500" />
          <span className="text-[10px] uppercase tracking-widest font-bold text-rose-700">Matched Scan Tool</span>
        </div>
        <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-stone-950">
          Encuentra tu dewy match
        </h2>
        <p className="text-stone-500 text-xs md:text-sm mt-2 font-sans font-light">
          Analizador digital de espectro de tono adaptativo. Selecciona tus características para desplegar una fórmula personalizada del brillo que merece tu rostro.
        </p>
      </div>

      <AnimatePresence mode="wait">
        {/* Step 1: Select Undertone */}
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <h3 className="text-stone-900 font-sans text-xs uppercase tracking-widest font-black text-center mb-8">
              Paso 1: ¿Cuál es el subtono natural de tu piel?
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Option Cool */}
              <button
                onClick={() => handleSelectUndertone('cool')}
                className="group border border-stone-200 hover:border-rose-400 hover:bg-rose-50/20 p-6 rounded-2xl text-left transition-all duration-300 cursor-pointer flex flex-col items-start gap-4 hover:shadow-lg shadow-stone-100"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-pink-300 to-indigo-300 shadow-inner" />
                <div>
                  <h4 className="text-stone-950 font-serif text-lg font-semibold">Frío (Cool)</h4>
                  <p className="text-stone-500 text-[11px] leading-relaxed mt-1 font-sans">
                    Tus venas lucen violáceas o azuladas. Los accesorios de plata te iluminan más que el oro. Te quemas fácilmente ante el sol.
                  </p>
                </div>
              </button>

              {/* Option Neutral */}
              <button
                onClick={() => handleSelectUndertone('neutral')}
                className="group border border-stone-200 hover:border-rose-400 hover:bg-rose-50/20 p-6 rounded-2xl text-left transition-all duration-300 cursor-pointer flex flex-col items-start gap-4 hover:shadow-lg shadow-stone-100"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#ead2ac] to-[#e4c195] shadow-inner" />
                <div>
                  <h4 className="text-stone-950 font-serif text-lg font-semibold">Neutro (Neutral)</h4>
                  <p className="text-stone-500 text-[11px] leading-relaxed mt-1 font-sans">
                    Tus venas lucen verde-azuladas. Tanto el oro como la plata se complementan armónicamente con tu tez.
                  </p>
                </div>
              </button>

              {/* Option Warm */}
              <button
                onClick={() => handleSelectUndertone('warm')}
                className="group border border-stone-200 hover:border-rose-400 hover:bg-rose-50/20 p-6 rounded-2xl text-left transition-all duration-300 cursor-pointer flex flex-col items-start gap-4 hover:shadow-lg shadow-stone-100"
              >
                <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-[#ead2ac] to-[#ba3c4e] shadow-inner" />
                <div>
                  <h4 className="text-stone-950 font-serif text-lg font-semibold">Cálido (Warm)</h4>
                  <p className="text-stone-500 text-[11px] leading-relaxed mt-1 font-sans">
                    Tus venas lucen verdosas u oliva. El oro te favorece excepcionalmente aportando calidez instantánea. Te bronceas fácil.
                  </p>
                </div>
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Select Skin Tone Depth */}
        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.3 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between mb-2">
              <button
                onClick={() => setStep(1)}
                className="text-stone-400 hover:text-stone-900 text-xs flex items-center gap-1.5 font-sans font-medium cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Volver atrás
              </button>
              <span className="text-[10px] font-mono font-bold text-rose-600 bg-rose-50 px-2.5 py-1 rounded-sm uppercase">
                Subtono elegido: {undertone}
              </span>
            </div>

            <h3 className="text-stone-900 font-sans text-xs uppercase tracking-widest font-black text-center mb-8">
              Paso 2: ¿Cuál es la profundidad estimada del tono de tu rostro?
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Fair option */}
              <button
                onClick={() => startScan('fair')}
                className="border border-stone-200 hover:border-rose-400 p-6 rounded-2xl text-left hover:bg-rose-50/20 transition-all duration-300 cursor-pointer flex items-center space-x-4 hover:shadow-lg shadow-stone-100"
              >
                <div className="w-12 h-12 rounded-xl bg-[#FAE6D8] shadow-inner border border-stone-100" />
                <div>
                  <h4 className="text-stone-950 font-serif font-bold">Clara (Fair)</h4>
                  <p className="text-stone-400 text-[10px] font-sans mt-0.5">Porcelana, marfil o pálido.</p>
                </div>
              </button>

              {/* Medium option */}
              <button
                onClick={() => startScan('medium')}
                className="border border-stone-200 hover:border-rose-400 p-6 rounded-2xl text-left hover:bg-rose-50/20 transition-all duration-300 cursor-pointer flex items-center space-x-4 hover:shadow-lg shadow-stone-100"
              >
                <div className="w-12 h-12 rounded-xl bg-[#DFC3AC] shadow-inner border border-stone-100" />
                <div>
                  <h4 className="text-stone-950 font-serif font-bold">Media / Oliva (Medium)</h4>
                  <p className="text-stone-400 text-[10px] font-sans mt-0.5">Trigueña, neutral beige, oliva suave.</p>
                </div>
              </button>

              {/* Deep option */}
              <button
                onClick={() => startScan('deep')}
                className="border border-stone-200 hover:border-rose-400 p-6 rounded-2xl text-left hover:bg-rose-50/20 transition-all duration-300 cursor-pointer flex items-center space-x-4 hover:shadow-lg shadow-stone-100"
              >
                <div className="w-12 h-12 rounded-xl bg-[#6C442B] shadow-inner border border-stone-100" />
                <div>
                  <h4 className="text-stone-950 font-serif font-bold">Profunda (Rich/Deep)</h4>
                  <p className="text-stone-400 text-[10px] font-sans mt-0.5">Bronceado, chocolate, castaño oscuro.</p>
                </div>
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Immersive Diagnostic Scanning Loader */}
        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="flex flex-col items-center justify-center py-16 space-y-6 text-center select-none"
          >
            <div className="relative">
              <div className="w-24 h-24 rounded-full border-4 border-rose-100 flex items-center justify-center relative">
                <Dna className="w-10 h-10 text-rose-500 animate-spin" />
                <div className="absolute inset-0 border-4 border-t-rose-500 border-r-rose-500 rounded-full animate-pulse" />
              </div>
            </div>

            <div className="w-full max-w-sm">
              <div className="h-1.5 w-full bg-stone-100 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${scanProgress}%` }}
                  transition={{ ease: 'easeInOut' }}
                  className="h-full bg-rose-400"
                />
              </div>
              <div className="flex justify-between text-[10px] font-mono text-stone-400 mt-2">
                <span>ANALIZANDO DERMIS</span>
                <span>{scanProgress}%</span>
              </div>
            </div>

            <p className="text-xs text-stone-700 tracking-wider uppercase font-semibold animate-pulse font-sans">
              {scanStep}
            </p>
          </motion.div>
        )}

        {/* Step 4: Display Diagnostic Results and Matched Recommendations */}
        {step === 4 && recommendations && (
          <motion.div
            key="step4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8"
          >
            {/* Header Result summary */}
            <div className="bg-rose-50/50 border border-rose-200/40 p-5 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center space-x-3.5">
                <div className="p-3 bg-white border border-rose-300 text-rose-500 rounded-full shadow-inner">
                  <Check className="w-5 h-5" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] font-bold uppercase text-stone-400 font-mono">TU DIAGNÓSTICO</span>
                  <h3 className="text-stone-950 font-serif font-bold text-lg md:text-xl leading-none mt-0.5">
                    Glow Profile: Complejo {undertone === 'cool' ? 'Frío Radiante' : undertone === 'warm' ? 'Cálido Solar' : 'Neutro Equilibrado'}
                  </h3>
                  <p className="text-stone-500 text-[11px] font-sans mt-0.5">
                    Tez recomendada: <span className="font-semibold text-stone-700 uppercase">{skinTone}</span>
                  </p>
                </div>
              </div>

              <button
                onClick={resetFinder}
                className="text-[11px] font-sans uppercase font-black text-stone-700 hover:text-stone-950 flex items-center gap-1.5 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" /> Repetir Test
              </button>
            </div>

            <div className="text-left">
              <h4 className="text-[11px] uppercase tracking-widest font-black text-stone-500 mb-5 font-sans">
                Fórmulas de Brillo Recomendadas para Ti:
              </h4>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* 1. Recommend Tint */}
                <div className="border border-stone-200/80 bg-white rounded-2xl p-5 shadow-xs hover:border-rose-300 relative flex flex-col h-full group">
                  <div className="absolute top-4 right-4 bg-rose-50/70 border border-rose-100 text-rose-700 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm">
                    Recomendación Base
                  </div>
                  <div className="flex gap-4">
                    <div className="w-20 h-20 bg-stone-50 rounded-xl overflow-hidden shadow-sm shrink-0">
                      <img
                        src={recommendations.tint.product.image}
                        alt="Recom"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-[9px] uppercase tracking-wider text-stone-400 font-bold">
                        {recommendations.tint.product.categoryLabel}
                      </span>
                      <h5 className="font-serif font-bold text-stone-900 text-base leading-snug">
                        {recommendations.tint.product.name}
                      </h5>
                      <span className="text-xs font-mono font-semibold text-rose-600 mt-0.5">
                        $ {recommendations.tint.product.price.toFixed(2)} USD
                      </span>

                      <div className="mt-2.5 inline-flex items-center space-x-1.5 bg-stone-50 border border-stone-100 p-1 rounded-md px-2 w-fit">
                        <span
                          style={{ backgroundColor: recommendations.tint.shade.hex }}
                          className="w-3 h-3 rounded-full border border-stone-200"
                        />
                        <span className="text-[10px] font-medium text-stone-800">
                          {recommendations.tint.shade.name}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-stone-500 mt-4 leading-relaxed font-light">
                    Esta base ultraligera e hidratante se mimetiza exquisitamente en el tono <span className="font-medium text-stone-800">{skinTone}</span> aportando un glow dewy imperceptible que hidrata por 12h.
                  </p>

                  <button
                    onClick={() => onAddToCart(recommendations.tint.product, recommendations.tint.shade)}
                    className="w-full py-2.5 mt-5 bg-stone-950 hover:bg-rose-500 text-white font-sans text-[10px] font-semibold uppercase tracking-widest flex items-center justify-center space-x-2 rounded-xs transition-colors cursor-pointer shadow-xs"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Añadir Tono Recomendado</span>
                  </button>
                </div>

                {/* 2. Recommend Highlighter */}
                <div className="border border-stone-200/80 bg-white rounded-2xl p-5 shadow-xs hover:border-rose-300 relative flex flex-col h-full group">
                  <div className="absolute top-4 right-4 bg-rose-50/70 border border-rose-100 text-rose-700 text-[9px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-sm">
                    Recomendación Iluminación
                  </div>
                  <div className="flex gap-4">
                    <div className="w-20 h-20 bg-stone-50 rounded-xl overflow-hidden shadow-sm shrink-0">
                      <img
                        src={recommendations.high.product.image}
                        alt="Recom"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex flex-col text-left">
                      <span className="text-[9px] uppercase tracking-wider text-stone-400 font-bold">
                        {recommendations.high.product.categoryLabel}
                      </span>
                      <h5 className="font-serif font-bold text-stone-900 text-base leading-snug">
                        {recommendations.high.product.name}
                      </h5>
                      <span className="text-xs font-mono font-semibold text-rose-600 mt-0.5">
                        $ {recommendations.high.product.price.toFixed(2)} USD
                      </span>

                      <div className="mt-2.5 inline-flex items-center space-x-1.5 bg-stone-50 border border-stone-100 p-1 rounded-md px-2 w-fit">
                        <span
                          style={{ backgroundColor: recommendations.high.shade.hex }}
                          className="w-3 h-3 rounded-full border border-stone-200"
                        />
                        <span className="text-[10px] font-medium text-stone-800">
                          {recommendations.high.shade.name}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] text-stone-500 mt-4 leading-relaxed font-light">
                    Para tu subtono <span className="font-medium text-stone-800">{undertone}</span>, el acabado {recommendations.high.shade.name} reacciona de forma tridimensional refractando destellos finos sin acumular texturas.
                  </p>

                  <button
                    onClick={() => onAddToCart(recommendations.high.product, recommendations.high.shade)}
                    className="w-full py-2.5 mt-5 bg-stone-950 hover:bg-rose-500 text-white font-sans text-[10px] font-semibold uppercase tracking-widest flex items-center justify-center space-x-2 rounded-xs transition-colors cursor-pointer shadow-xs"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" />
                    <span>Añadir Tono Recomendado</span>
                  </button>
                </div>
              </div>
            </div>

            {/* Quick Bundle Add promo widget */}
            <div className="bg-rose-50/30 border border-rose-200/40 rounded-2xl p-6 flex flex-col md:flex-row items-center justify-between gap-5 text-left">
              <div className="space-y-1">
                <span className="text-[9.5px] font-black uppercase text-rose-600 tracking-wider">PACK GLOW INTENSO</span>
                <h5 className="font-serif text-lg font-bold text-stone-950">Agrega ambos recomendados</h5>
                <p className="text-stone-500 text-[11px]">Consigue la base perfecta para tu rutina unificada y ahorra en el envío gratis total.</p>
              </div>

              <button
                onClick={() => {
                  onAddToCart(recommendations.tint.product, recommendations.tint.shade);
                  // small stagger
                  setTimeout(() => {
                    onAddToCart(recommendations.high.product, recommendations.high.shade);
                  }, 250);
                }}
                className="px-6 py-3.5 bg-rose-500 hover:bg-stone-950 text-white hover:text-white font-sans text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300 rounded-sm cursor-pointer shadow-md"
              >
                Añadir Kit Completo
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
