import { useState } from 'react';
import { Sparkles, ArrowRight, CheckCircle2, ShoppingBag, Eye, Heart, ListChecks, HelpCircle } from 'lucide-react';
import { Product, Shade, LookType } from '../types';
import { PRODUCTS } from '../data/products';
import { motion, AnimatePresence } from 'motion/react';

interface RoutineBuilderProps {
  onAddToCart: (product: Product, selectedShade: Shade) => void;
  onQuickView: (product: Product) => void;
}

export default function RoutineBuilder({ onAddToCart, onQuickView }: RoutineBuilderProps) {
  const [quizStep, setQuizStep] = useState<1 | 2 | 3>(1);
  const [skinType, setSkinType] = useState<'dry' | 'mixed' | 'oily' | null>(null);
  const [desiredLook, setDesiredLook] = useState<LookType | null>(null);

  const finishQuiz = (look: LookType) => {
    setDesiredLook(look);
    setQuizStep(3);
  };

  const resetQuiz = () => {
    setQuizStep(1);
    setSkinType(null);
    setDesiredLook(null);
  };

  // Build recommendation routine steps
  const getRoutineRecommendations = () => {
    let prepTip = '';
    let step2Id = 'lustre-skin-tint'; // default/natural
    let step3Id = 'velvet-rose-lip-gloss'; // default

    // Prep step commentary based on Skin Type
    if (skinType === 'dry') {
      prepTip = 'Aplica una bruma hidratante rica y un suero humectante antes de maquillar. Tu piel absorberá felizmente la infusión del Lustre Skin Tint de inmediato.';
    } else if (skinType === 'oily') {
      prepTip = 'Limpia profundamente con un gel suave de romero y aplica una emulsión hidratante ligera mate. Prepara los puntos de luz de forma mate para regular el brillo.';
    } else {
      prepTip = 'Usa una esencia ligera de rosas. Equilibra tu hidratación concentrando la luminosidad en pómulos altos, frente y mentón.';
    }

    // Products selections based on Look Type
    if (desiredLook === 'glam') {
      step2Id = 'silk-touch-foundation'; // higher coverage
      step3Id = 'golden-glow-highlighter'; // intense glow
    } else if (desiredLook === 'matte') {
      step2Id = 'silk-touch-foundation';
      step3Id = 'satin-lip-souffle'; // luxury matte lip
    } else if (desiredLook === 'minimalist') {
      step2Id = 'lustre-skin-tint';
      step3Id = 'velvet-blush-balm'; // multiuse balm cheek/lip
    } else {
      // natural dewy
      step2Id = 'lustre-skin-tint';
      step3Id = 'liquid-gold-drops'; // wet-look gold drops
    }

    const step2Product = PRODUCTS.find((p) => p.id === step2Id) || PRODUCTS[0];
    const step3Product = PRODUCTS.find((p) => p.id === step3Id) || PRODUCTS[2];

    return {
      prep: prepTip,
      step2: step2Product,
      step3: step3Product
    };
  };

  const buildLookLabel = (look: LookType | null) => {
    switch (look) {
      case 'natural': return 'Natural Dewy (Efecto Mojado)';
      case 'glam': return 'Glamour Glow (Máxima Escultura)';
      case 'matte': return 'Velvet Matte (Sedoso Sofisticado)';
      case 'minimalist': return 'Minimalist Polish';
      default: return '';
    }
  };

  const buildSkinTypeLabel = (st: 'dry' | 'mixed' | 'oily' | null) => {
    switch (st) {
      case 'dry': return 'Seca / Deshidratada';
      case 'mixed': return 'Mixta / Normal';
      case 'oily': return 'Grasa';
      default: return '';
    }
  };

  const recommendations = quizStep === 3 ? getRoutineRecommendations() : null;

  return (
    <div className="bg-[#fcfaf7] rounded-3xl border border-stone-200/80 p-8 md:p-12 shadow-sm max-w-4xl mx-auto relative overflow-hidden">
      {" "}
      {/* Visual background accents */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-1 bg-gradient-to-r from-rose-300 via-rose-500 to-rose-300" />
      {/* Title Header */}
      <div className="text-center max-w-xl mx-auto mb-10">
        <div className="inline-flex items-center space-x-1.5 bg-stone-900 px-3.5 py-1 rounded-full mb-3 text-white">
          <ListChecks className="w-3.5 h-3.5 text-rose-300" />
          <span className="text-[10px] uppercase tracking-widest font-bold font-sans">
            Virtual Routine Builder
          </span>
        </div>
        <h2 className="font-serif text-3xl md:text-4xl font-extrabold text-stone-950">
          Diseña tu ritual diario
        </h2>
        <p className="text-stone-500 text-xs md:text-sm mt-2 font-sans font-light">
          Crea una secuencia de cosmética botánica alineada a tu fisionomía y
          aspiración estética. Rutinas de 3 pasos para un rostro saludable y
          radiante.
        </p>
      </div>
      <AnimatePresence mode="wait">
        {/* Step 1: Select Skin Type */}
        {quizStep === 1 && (
          <motion.div
            key="quiz1"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <h3 className="text-stone-800 font-sans text-xs uppercase tracking-widest font-black text-center mb-8">
              Paso 1: ¿Cómo se siente tu piel tras un lavado normal?
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Dry skin */}
              <button
                onClick={() => {
                  setSkinType("dry");
                  setQuizStep(2);
                }}
                className="group border border-stone-200 bg-white p-6 rounded-2xl text-left transition-all duration-300 cursor-pointer hover:border-rose-400 hover:shadow-lg hover:shadow-rose-500/3 flex flex-col justify-between min-h-[160px]"
              >
                <div className="p-3 bg-rose-50/50 rounded-lg group-hover:bg-rose-500 group-hover:text-white transition-colors text-rose-600 font-serif font-bold text-center w-fit">
                  H2O
                </div>
                <div>
                  <h4 className="text-stone-950 font-serif text-lg font-bold">
                    Seca / Deshidratada
                  </h4>
                  <p className="text-stone-500 text-[114px] leading-relaxed mt-1 font-sans font-light">
                    Sensación de tirantez, opacidad constante y tendencia a
                    descamación fina.
                  </p>
                </div>
              </button>

              {/* Mixed skin */}
              <button
                onClick={() => {
                  setSkinType("mixed");
                  setQuizStep(2);
                }}
                className="group border border-stone-200 bg-white p-6 rounded-2xl text-left transition-all duration-300 cursor-pointer hover:border-rose-400 hover:shadow-lg hover:shadow-rose-500/3 flex flex-col justify-between min-h-[160px]"
              >
                <div className="p-3 bg-rose-50/50 rounded-lg group-hover:bg-rose-500 group-hover:text-white transition-colors text-rose-600 font-serif font-bold text-center w-fit">
                  BAL
                </div>
                <div>
                  <h4 className="text-stone-950 font-serif text-lg font-bold">
                    Mixta / Normal
                  </h4>
                  <p className="text-stone-500 text-[14px] leading-relaxed mt-1 font-sans font-light">
                    Zona T (frente, nariz, mentón) brillosa, pero mejillas
                    normales o con tendencia seca.
                  </p>
                </div>
              </button>

              {/* Oily skin */}
              <button
                onClick={() => {
                  setSkinType("oily");
                  setQuizStep(2);
                }}
                className="group border border-stone-200 bg-white p-6 rounded-2xl text-left transition-all duration-300 cursor-pointer hover:border-rose-400 hover:shadow-lg hover:shadow-rose-500/3 flex flex-col justify-between min-h-[160px]"
              >
                <div className="p-3 bg-rose-50/50 rounded-lg group-hover:bg-rose-500 group-hover:text-white transition-colors text-rose-600 font-serif font-bold text-center w-fit">
                  MAT
                </div>
                <div>
                  <h4 className="text-stone-950 font-serif text-lg font-bold">
                    Grasa
                  </h4>
                  <p className="text-stone-500 text-[14px] leading-relaxed mt-1 font-sans font-light">
                    Poros visibles dilatados, brillo generalizado y propensión a
                    texturas grasosas.
                  </p>
                </div>
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 2: Select Look Type */}
         {quizStep === 2 && (
          <motion.div
            key="quiz2"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-6"
          >
            <div className="flex items-center justify-between">
              <button
                onClick={() => setQuizStep(1)}
                className="text-stone-400 hover:text-stone-900 text-xs flex items-center gap-1.5 cursor-pointer font-sans"
              >
                ← Volver al paso 1
              </button>
              <span className="text-[10px] font-bold text-stone-500 uppercase tracking-widest bg-stone-200/50 px-2.5 py-1 rounded-sm">
                Tipo: {buildSkinTypeLabel(skinType)}
              </span>
            </div>

            <h3 className="text-stone-800 font-sans text-xs uppercase tracking-widest font-black text-center mb-8">
              Paso 2: ¿Qué estilo de acabado te inspira hoy?
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Natural dewy */}
              <button
                onClick={() => finishQuiz('natural')}
                className="group flex flex-col justify-between p-5 bg-white border border-stone-200 hover:border-rose-400 hover:shadow-lg rounded-2xl text-left cursor-pointer transition-all duration-300"
              >
                <div>
                  <h4 className="text-stone-900 font-serif text-base font-bold flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-rose-500" /> Natural Dewy
                  </h4>
                  <p className="text-stone-500 text-[11px] mt-1 font-sans leading-relaxed">
                    Efecto mojado ultraligero que simula una piel fresca, jugosa y de descanso puro.
                  </p>
                </div>
              </button>

              {/* Glamour Glow */}
              <button
                onClick={() => finishQuiz('glam')}
                className="group flex flex-col justify-between p-5 bg-white border border-stone-200 hover:border-rose-400 hover:shadow-lg rounded-2xl text-left cursor-pointer transition-all duration-300"
              >
                <div>
                  <h4 className="text-stone-900 font-serif text-base font-bold flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-rose-500" /> Glamour Glow
                  </h4>
                  <p className="text-stone-500 text-[11px] mt-1 font-sans leading-relaxed">
                    Puntos focales con iluminación metálica rica, contornos radiantes y mucha sofisticación.
                  </p>
                </div>
              </button>

              {/* Velvet Matte */}
              <button
                onClick={() => finishQuiz('matte')}
                className="group flex flex-col justify-between p-5 bg-white border border-stone-200 hover:border-rose-400 hover:shadow-lg rounded-2xl text-left cursor-pointer transition-all duration-300"
              >
                <div>
                  <h4 className="text-stone-900 font-serif text-base font-bold flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-rose-500" /> Velvet Matte
                  </h4>
                  <p className="text-stone-500 text-[11px] mt-1 font-sans leading-relaxed">
                    Piel sellada de textura empolvada sedosa con labios de pigmento líquido batido súper mate.
                  </p>
                </div>
              </button>

              {/* Minimalist polish */}
              <button
                onClick={() => finishQuiz('minimalist')}
                className="group flex flex-col justify-between p-5 bg-white border border-stone-200 hover:border-rose-400 hover:shadow-lg rounded-2xl text-left cursor-pointer transition-all duration-300"
              >
                <div>
                  <h4 className="text-stone-900 font-serif text-base font-bold flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-rose-500" /> Minimalist Polish
                  </h4>
                  <p className="text-stone-500 text-[11px] mt-1 font-sans leading-relaxed">
                    Preparación unificada al instante con rubor bálsamo multiusos y brillo discreto.
                  </p>
                </div>
              </button>
            </div>
          </motion.div>
        )}

        {/* Step 3: Display Personalized Routine Results */}
        {quizStep === 3 && recommendations && (
          <motion.div
            key="quiz3"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-8 text-left"
          >
            {/* Header Result cards info */}
            <div className="bg-white border border-stone-200/80 p-5 rounded-2xl flex flex-col sm:flex-row justify-between items-center gap-4">
              <div>
                <span className="text-[10px] font-bold uppercase text-stone-400 font-mono">TU RITUAL PREPARADO</span>
                <h4 className="text-stone-950 font-serif text-lg font-bold mt-0.5">
                  Estilo: {buildLookLabel(desiredLook)}
                </h4>
                <p className="text-stone-500 text-xs font-sans">
                  Para cutis con tendencia <span className="font-semibold text-stone-700">{buildSkinTypeLabel(skinType)}</span>
                </p>
              </div>

              <button
                onClick={resetQuiz}
                className="text-stone-600 hover:text-stone-950 text-xs font-medium uppercase font-sans flex items-center gap-1 cursor-pointer"
              >
                Reiniciar Cuestionario
              </button>
            </div>

            {/* Steps Guide timeline row */}
            <div className="space-y-6">
              {/* Step 1: Prep */}
              <div className="bg-white border border-stone-200/60 rounded-2xl p-5 md:p-6 flex flex-col md:flex-row gap-6 items-start hover:border-rose-200 transition-colors">
                <div className="flex md:flex-col items-center gap-2 text-center md:w-20 shrink-0 select-none">
                  <div className="w-10 h-10 rounded-full bg-stone-950 text-white font-serif text-lg font-bold flex items-center justify-center">
                    1
                  </div>
                  <span className="text-[11px] font-bold text-stone-400 font-sans uppercase">PREPARAR</span>
                </div>
                <div className="space-y-1.5 flex-1 font-sans text-left">
                  <h5 className="font-serif text-stone-900 font-bold text-base md:text-lg">Prep Hidratación Concentrada</h5>
                  <p className="text-stone-600 text-xs md:text-sm font-light leading-relaxed">
                    {recommendations.prep}
                  </p>
                  <span className="inline-block text-[10px] uppercase font-bold text-rose-600 bg-rose-50/50 border border-rose-200/20 px-2 py-0.5 rounded-sm">
                    Recomendación Profesional
                  </span>
                </div>
              </div>

              {/* Step 2: Coverage / Base */}
              <div className="bg-white border border-stone-200/60 rounded-2xl p-5 md:p-6 flex flex-col md:flex-row gap-6 items-center hover:border-rose-200 transition-colors">
                <div className="flex md:flex-col items-center gap-2 text-center md:w-20 shrink-0 select-none">
                  <div className="w-10 h-10 rounded-full bg-stone-950 text-white font-serif text-lg font-bold flex items-center justify-center">
                    2
                  </div>
                  <span className="text-[11px] font-bold text-stone-400 font-sans uppercase">UNIFICAR</span>
                </div>

                {/* Product microcard */}
                <div className="flex-1 flex gap-4 items-center">
                  <div className="w-16 h-16 bg-stone-100 rounded-lg overflow-hidden shrink-0 shadow-xs">
                    <img
                      src={recommendations.step2.image}
                      alt="step2"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1 flex-1 font-sans text-left">
                    <span className="text-[9px] uppercase tracking-wider text-stone-400 font-bold">
                      {recommendations.step2.categoryLabel}
                    </span>
                    <h5 className="font-serif font-bold text-stone-950 text-base leading-none">
                      {recommendations.step2.name}
                    </h5>
                    <p className="text-stone-500 text-[11px] font-light max-w-lg line-clamp-1">
                      {recommendations.step2.description}
                    </p>
                    <span className="text-xs font-mono font-medium text-stone-900 block">
                      $ {recommendations.step2.price.toFixed(2)} USD
                    </span>
                  </div>
                </div>

                <div className="flex sm:flex-col gap-2 w-full sm:w-auto shrink-0">
                  <button
                    onClick={() => onQuickView(recommendations.step2!)}
                    className="flex-1 sm:flex-none p-2.5 hover:bg-stone-50 text-stone-700 border border-stone-200 text-[10px] uppercase font-bold tracking-wider rounded-sm flex items-center justify-center gap-1 hover:border-stone-400 transition-all cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" /> Ver Info
                  </button>
                  <button
                    onClick={() => onAddToCart(recommendations.step2!, recommendations.step2!.shades[0])}
                    className="flex-1 sm:flex-none py-2.5 px-4 bg-stone-950 hover:bg-rose-500 text-white hover:text-white text-[10px] uppercase font-bold tracking-wider rounded-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> Agregar
                  </button>
                </div>
              </div>

              {/* Step 3: Focus Point */}
              <div className="bg-white border border-stone-200/60 rounded-2xl p-5 md:p-6 flex flex-col md:flex-row gap-6 items-center hover:border-rose-200 transition-colors">
                <div className="flex md:flex-col items-center gap-2 text-center md:w-20 shrink-0 select-none">
                  <div className="w-10 h-10 rounded-full bg-stone-950 text-white font-serif text-lg font-bold flex items-center justify-center">
                    3
                  </div>
                  <span className="text-[11px] font-bold text-stone-400 font-sans uppercase">DESTACAR</span>
                </div>

                {/* Product microcard */}
                <div className="flex-1 flex gap-4 items-center">
                  <div className="w-16 h-16 bg-stone-100 rounded-lg overflow-hidden shrink-0 shadow-xs">
                    <img
                      src={recommendations.step3.image}
                      alt="step3"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1 flex-1 font-sans text-left">
                    <span className="text-[9px] uppercase tracking-wider text-stone-400 font-bold">
                      {recommendations.step3.categoryLabel}
                    </span>
                    <h5 className="font-serif font-bold text-stone-950 text-base leading-none">
                      {recommendations.step3.name}
                    </h5>
                    <p className="text-stone-500 text-[11px] font-light max-w-lg line-clamp-1">
                      {recommendations.step3.description}
                    </p>
                    <span className="text-xs font-mono font-medium text-stone-900 block">
                      $ {recommendations.step3.price.toFixed(2)} USD
                    </span>
                  </div>
                </div>

                <div className="flex sm:flex-col gap-2 w-full sm:w-auto shrink-0 animate-pulse-once">
                  <button
                    onClick={() => onQuickView(recommendations.step3!)}
                    className="flex-1 sm:flex-none p-2.5 hover:bg-stone-50 text-stone-700 border border-stone-200 text-[10px] uppercase font-bold tracking-wider rounded-sm flex items-center justify-center gap-1 hover:border-stone-400 transition-all cursor-pointer"
                  >
                    <Eye className="w-3.5 h-3.5" /> Ver Info
                  </button>
                  <button
                    onClick={() => onAddToCart(recommendations.step3!, recommendations.step3!.shades[0])}
                    className="flex-1 sm:flex-none py-2.5 px-4 bg-stone-950 hover:bg-rose-500 text-white hover:text-white text-[10px] uppercase font-bold tracking-wider rounded-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <ShoppingBag className="w-3.5 h-3.5" /> Agregar
                  </button>
                </div>
              </div>
            </div>

            {/* Complete Ritual Bundle checkout box */}
            <div className="p-6 bg-stone-950 text-white rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-5 text-left border border-rose-500/10">
              <div className="space-y-1">
                <span className="text-[9px] font-black tracking-widest text-rose-300 uppercase">KIT DE RUTINA COMPLETA</span>
                <h5 className="font-serif text-lg font-bold">Empieza tu ritual mañana</h5>
                <p className="text-stone-300 text-xs font-light">Agrega todos los recomendados de este ritual al carrito con un solo clic.</p>
              </div>

              <button
                onClick={() => {
                  onAddToCart(recommendations.step2!, recommendations.step2!.shades[0]);
                  setTimeout(() => {
                    onAddToCart(recommendations.step3!, recommendations.step3!.shades[0]);
                  }, 250);
                }}
                className="w-full sm:w-auto px-6 py-3.5 bg-rose-500 hover:bg-white text-white hover:text-rose-600 font-sans text-xs uppercase tracking-[0.18em] font-semibold transition-all duration-300 rounded-sm cursor-pointer shadow-md"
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
