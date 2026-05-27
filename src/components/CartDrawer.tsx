import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ShieldCheck, Ticket, CreditCard, Send, CheckCircle2 } from 'lucide-react';
import { CartItem } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, newQuantity: number) => void;
  onRemoveItem: (id: string) => void;
  onClearCart: () => void;
}

type ModeType = 'cart' | 'checkout' | 'payment' | 'done';

export default function CartDrawer({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}: CartDrawerProps) {
  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  const [mode, setMode] = useState<ModeType>('cart');

  // Checkout inputs state
  const [fullname, setFullname] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');

  // Payment inputs state
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');

  const [loadingCheckout, setLoadingCheckout] = useState(false);

  // Compute sums
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = subtotal * (discountPercent / 100);
  const shipping = subtotal > 60 || subtotal === 0 ? 0 : 5.95;
  const total = subtotal - discountAmount + shipping;

  const applyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    const code = promoCode.trim().toUpperCase();
    if (code === 'GLOW20' || code === 'GLOWROSE') {
      setDiscountPercent(20);
      setPromoSuccess(`Código ${code} aplicado exitosamente. ¡Ahorraste 20%!`);
    } else if (promoCode.trim() === '') {
      setPromoError('Escribe un código primero.');
    } else {
      setPromoError('Código inválido. Prueba con GLOWROSE.');
    }
  };

  const handleNextToPayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullname || !email || !address || !city) return;
    setMode('payment');
  };

  const handlePayAndConfirm = (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingCheckout(true);

    setTimeout(() => {
      setLoadingCheckout(false);
      setMode('done');
    }, 2000);
  };

  const handleReset = () => {
    onClearCart();
    setMode('cart');
    setFullname('');
    setEmail('');
    setAddress('');
    setCity('');
    setCardNumber('');
    setCardExpiry('');
    setCardCvv('');
    setPromoCode('');
    setDiscountPercent(0);
    setPromoSuccess('');
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-stone-950/50 backdrop-blur-xs"
      />

      <div className="absolute inset-y-0 right-0 max-w-full flex">
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="w-screen max-w-md bg-white flex flex-col shadow-2xl border-l border-stone-100"
        >
          {/* Header */}
          <div className="px-6 py-5 border-b border-stone-100 flex items-center justify-between">
            <div className="flex items-center space-x-2.5">
              <ShoppingBag className="w-4.5 h-4.5 text-stone-950" />
              <h2 className="font-serif text-xl font-bold text-stone-950">
                {mode === 'cart' && 'Tu Bolsa de Compras'}
                {mode === 'checkout' && 'Datos de Envío'}
                {mode === 'payment' && 'Detalles de Pago'}
                {mode === 'done' && '¡Pedido Exitoso!'}
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-1 px-2.5 text-stone-400 hover:text-stone-900 border border-stone-100 hover:border-stone-200 rounded-md transition-all cursor-pointer font-sans uppercase text-[10px] tracking-wider"
            >
              Cerrar
            </button>
          </div>

          {/* Core Scroll Area */}
          <div className="flex-1 overflow-y-auto p-6 scrollbar-thin">
            <AnimatePresence mode="wait">
              {/* --- 1. CART LIST VIEW --- */}
              {mode === 'cart' && (
                <motion.div
                  key="cartView"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  {cartItems.length === 0 ? (
                    <div className="flex flex-col items-center justify-center py-24 text-center space-y-4 select-none">
                      <div className="p-4 bg-stone-50 border border-stone-100 rounded-full text-stone-400">
                        <ShoppingBag className="w-8 h-8" />
                      </div>
                      <div className="space-y-1">
                        <h4 className="font-serif font-bold text-stone-900">Tu bolsa está vacía</h4>
                        <p className="text-stone-400 text-xs font-sans">Añade espectaculares productos para comenzar el brillo.</p>
                      </div>
                      <button
                        onClick={onClose}
                        className="py-2.5 px-6 border border-stone-950 hover:bg-stone-100 text-stone-950 text-[10px] font-sans font-bold uppercase tracking-widest cursor-pointer"
                      >
                        Continuar Comprando
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-5">
                      {cartItems.map((item) => (
                        <div
                          key={item.id}
                          className="flex items-start gap-4 pb-4 border-b border-stone-100 text-left"
                        >
                          {/* Image */}
                          <div className="w-18 h-[90px] rounded-lg overflow-hidden shrink-0 bg-stone-50 border border-stone-100">
                            <img
                              src={item.product.image}
                              alt={item.product.name}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover"
                            />
                          </div>

                          {/* Content row */}
                          <div className="flex-1 space-y-1">
                            <span className="text-[9px] uppercase tracking-wider text-stone-400 font-bold block mb-0.5">
                              {item.product.categoryLabel}
                            </span>
                            <h4 className="font-serif font-medium text-stone-900 leading-none text-sm">
                              {item.product.name}
                            </h4>
                            <div className="flex items-center space-x-1 py-1">
                              <span
                                style={{ backgroundColor: item.selectedShade.hex }}
                                className="w-2.5 h-2.5 rounded-full border border-stone-300"
                              />
                              <span className="text-[10px] text-stone-500 font-sans italic">
                                Tono: {item.selectedShade.name}
                              </span>
                            </div>

                            {/* Controls and prices */}
                            <div className="flex items-center justify-between pt-1.5">
                              {/* Quantity Control */}
                              <div className="flex items-center border border-stone-200 bg-stone-50 rounded-sm">
                                <button
                                  onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}
                                  className="p-1 px-2.5 hover:text-rose-500 text-stone-500 cursor-pointer text-xs"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="font-mono text-[11px] font-semibold px-2 text-stone-950">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}
                                  className="p-1 px-2.5 hover:text-rose-500 text-stone-500 cursor-pointer text-xs"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>

                              <span className="text-xs font-mono font-bold text-stone-900 pr-1">
                                $ {(item.product.price * item.quantity).toFixed(2)} USD
                              </span>
                            </div>
                          </div>

                          {/* Trash button */}
                          <button
                            onClick={() => onRemoveItem(item.id)}
                            className="p-2 hover:bg-rose-50 text-stone-400 hover:text-rose-600 rounded-md transition-colors shrink-0 cursor-pointer"
                            title="Eliminar"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}

                      {/* Promo Section code */}
                      <div className="pt-4 border-t border-stone-100 flex flex-col gap-2">
                        <label className="text-[10px] font-black uppercase text-stone-500 tracking-wider">
                          ¿Tienes un Código de Descuento?
                        </label>
                        <div className="flex gap-2">
                          <div className="relative flex-1">
                            <Ticket className="w-4 h-4 absolute left-3 top-3.5 text-stone-400" />
                            <input
                              type="text"
                              value={promoCode}
                              onChange={(e) => setPromoCode(e.target.value)}
                              placeholder="Ej: GLOWROSE"
                              className="w-full pl-9 py-2.5 border border-stone-200/90 rounded-sm font-sans text-xs uppercase font-medium placeholder-stone-400"
                            />
                          </div>
                          <button
                            onClick={applyPromo}
                            className="px-4 bg-stone-900 text-white rounded-xs text-[10px] font-sans font-semibold uppercase tracking-widest hover:bg-rose-500 hover:text-white transition-colors cursor-pointer"
                          >
                            Aplicar
                          </button>
                        </div>

                        {promoError && (
                          <span className="text-[10px] text-rose-600 font-medium font-sans">
                            {promoError}
                          </span>
                        )}
                        {promoSuccess && (
                          <span className="text-[10px] text-emerald-700 font-semibold font-sans bg-emerald-50 py-1.5 px-2 rounded-xs border border-emerald-100">
                            {promoSuccess}
                          </span>
                        )}
                      </div>
                    </div>
                  )}
                </motion.div>
              )}

              {/* --- 2. CHECKOUT SHIPPING FORM VIEW --- */}
              {mode === 'checkout' && (
                <motion.div
                  key="checkoutView"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-5"
                >
                  <button
                    onClick={() => setMode('cart')}
                    className="text-stone-400 hover:text-stone-900 text-[10px] uppercase tracking-wider font-semibold font-sans mb-3"
                  >
                    ← Modificar Carrito
                  </button>

                  <form onSubmit={handleNextToPayment} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-stone-500 block">
                        Nombre completo
                      </label>
                      <input
                        type="text"
                        required
                        value={fullname}
                        onChange={(e) => setFullname(e.target.value)}
                        placeholder="Ej: Sofia Vergara"
                        className="w-full p-3 border border-stone-200 rounded-sm font-sans text-xs text-stone-800"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-stone-500 block">
                        Correo electrónico
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Ej: sofia@glow.com"
                        className="w-full p-3 border border-stone-200 rounded-sm font-sans text-xs text-stone-800"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-stone-500 block">
                        Dirección de envío
                      </label>
                      <input
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Ej: Paseo de la Reforma 450"
                        className="w-full p-3 border border-stone-200 rounded-sm font-sans text-xs text-stone-800"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-stone-500 block">
                        Ciudad y Código Postal
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Ej: CDMX, CP 11000"
                        className="w-full p-3 border border-stone-200 rounded-sm font-sans text-xs text-stone-800"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full py-3.5 mt-6 bg-stone-950 hover:bg-rose-500 text-white hover:text-white font-sans text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 rounded-xs transition-colors cursor-pointer shadow-md"
                    >
                      <span>Ir al Paso de Pago</span>
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </form>
                </motion.div>
              )}

              {/* --- 3. PAYMENT PORTAL VIEW --- */}
              {mode === 'payment' && (
                <motion.div
                  key="paymentView"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="space-y-5"
                >
                  <button
                    onClick={() => setMode('checkout')}
                    className="text-stone-400 hover:text-stone-900 text-[10px] uppercase tracking-wider font-semibold font-sans mb-3"
                  >
                    ← Datos de Envío
                  </button>

                  <div className="bg-stone-50 border border-stone-100 p-4 rounded-xl space-y-2 text-left">
                    <span className="text-[9.5px] font-bold text-stone-400 uppercase tracking-widest">
                      RESUMEN DE ENTREGA
                    </span>
                    <p className="text-[11.5px] font-medium text-stone-800 leading-snug">
                      Entregar a: <span className="font-bold text-stone-950">{fullname}</span>
                    </p>
                    <p className="text-[11px] text-stone-500">
                      {address}, {city}
                    </p>
                  </div>

                  <form onSubmit={handlePayAndConfirm} className="space-y-4">
                    <div className="space-y-1">
                      <label className="text-[10px] font-black uppercase tracking-wider text-stone-500 block">
                        Número de Tarjeta (Simulado)
                      </label>
                      <div className="relative">
                        <CreditCard className="w-4 h-4 absolute left-3.5 top-3.5 text-stone-400" />
                        <input
                          type="text"
                          required
                          value={cardNumber}
                          onChange={(e) => setCardNumber(e.target.value)}
                          placeholder="4000 1234 5678 9010"
                          maxLength={19}
                          className="w-full pl-10 p-3 border border-stone-200 rounded-sm font-sans text-xs text-stone-800"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-wider text-stone-500 block">
                          Vencimiento
                        </label>
                        <input
                          type="text"
                          required
                          value={cardExpiry}
                          onChange={(e) => setCardExpiry(e.target.value)}
                          placeholder="MM/AA"
                          maxLength={5}
                          className="w-full p-3 border border-stone-200 rounded-sm font-sans text-xs text-stone-800"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-black uppercase tracking-wider text-stone-500 block">
                          CVC (Código)
                        </label>
                        <input
                          type="password"
                          required
                          value={cardCvv}
                          onChange={(e) => setCardCvv(e.target.value)}
                          placeholder="•••"
                          maxLength={3}
                          className="w-full p-3 border border-stone-200 rounded-sm font-sans text-xs text-stone-800"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={loadingCheckout}
                      className="w-full py-4 mt-6 bg-emerald-700 hover:bg-emerald-800 disabled:bg-stone-300 text-white font-sans text-xs uppercase tracking-[0.25em] font-semibold flex items-center justify-center gap-2 rounded-xs transition-colors cursor-pointer shadow-md text-center"
                    >
                      {loadingCheckout ? (
                        <span>Simulando Transacción...</span>
                      ) : (
                        <span>Pagar $ {total.toFixed(2)} USD</span>
                      )}
                    </button>
                    <span className="text-[10px] text-stone-400 text-center block max-w-xs mx-auto">
                      Pagos simulados de prueba. No se realizarán cargos reales a tu tarjeta.
                    </span>
                  </form>
                </motion.div>
              )}

              {/* --- 4. CONGRATULATIONS DONE VIEW --- */}
              {mode === 'done' && (
                <motion.div
                  key="doneView"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center text-center py-10 space-y-6 select-none"
                >
                  <div className="w-16 h-16 bg-emerald-50 border border-emerald-200 text-emerald-600 rounded-full flex items-center justify-center shadow-inner relative">
                    <CheckCircle2 className="w-10 h-10" />
                    <span className="w-4 h-4 bg-rose-400 absolute bottom-0 right-0 rounded-full border border-white" />
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-serif text-2xl font-bold text-stone-900 leading-tight">
                      ¡Tu brillo está en camino!
                    </h3>
                    <p className="text-stone-500 text-xs px-2 font-sans font-light">
                      Hemos recibido tu orden de J & M. Glow Cosmetics. Te enviamos una confirmación por correo con los detalles del rastreo.
                    </p>
                  </div>

                  <div className="bg-[#fcfaf7] border border-stone-200 p-4 rounded-xl w-full text-left font-sans text-xs space-y-2">
                    <div className="flex justify-between font-mono text-[10px] text-stone-400">
                      <span>NÚMERO DE ORDEN</span>
                      <span className="font-bold text-stone-900">#JM-{Math.floor(100000 + Math.random() * 900000)}</span>
                    </div>
                    <div className="flex justify-between font-light">
                      <span>Destinatario:</span>
                      <span className="font-medium text-stone-950">{fullname}</span>
                    </div>
                    <div className="flex justify-between font-light">
                      <span>Total Transado:</span>
                      <span className="font-bold text-emerald-700 font-mono">$ {total.toFixed(2)} USD</span>
                    </div>
                    <div className="flex justify-between font-light pt-2 border-t border-stone-100 italic text-stone-500 text-[11px]">
                      <span>Ruta estimada:</span>
                      <span>2 - 4 días hábiles</span>
                    </div>
                  </div>

                  <button
                    onClick={handleReset}
                    className="w-full py-3.5 bg-stone-950 hover:bg-rose-500 text-white hover:text-white font-sans text-xs uppercase tracking-widest font-black transition-all duration-300 rounded-sm cursor-pointer shadow-md"
                  >
                    Salir y Seguir Explorando
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Pricing totals block (hidden in Done step) */}
          {cartItems.length > 0 && mode !== 'done' && (
            <div className="border-t border-stone-100 p-6 bg-[#fdfaf7]/90 space-y-3.5 text-left select-none">
              <div className="space-y-1.5 text-stone-500 text-xs font-sans font-light">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span className="font-semibold text-stone-950 font-mono">
                    $ {subtotal.toFixed(2)} USD
                  </span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Descuento Aplicado (20%)</span>
                    <span className="font-semibold font-mono">
                      - $ {discountAmount.toFixed(2)} USD
                    </span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Envío</span>
                  <span className="font-semibold text-stone-950 font-mono">
                    {shipping === 0 ? 'Gratuito' : `$ ${shipping.toFixed(2)} USD`}
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-stone-200 flex justify-between items-center text-stone-950">
                <span className="text-xs uppercase tracking-widest font-black">Total estimado</span>
                <span className="text-lg font-bold font-mono">$ {total.toFixed(2)} USD</span>
              </div>

              {/* Active flow trigger buttons */}
              {mode === 'cart' && (
                <button
                  onClick={() => setMode('checkout')}
                  className="w-full py-4 mt-2 bg-stone-950 hover:bg-rose-500 text-white hover:text-white font-sans text-xs uppercase tracking-[0.2em] font-semibold transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  <span>Iniciar Compra Segura</span>
                </button>
              )}

              <div className="flex items-center justify-center gap-2 text-[10px] text-stone-400 font-sans mt-3">
                <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Encriptación cifrada SSL de 256 bits J&M Secure</span>
              </div>
            </div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
