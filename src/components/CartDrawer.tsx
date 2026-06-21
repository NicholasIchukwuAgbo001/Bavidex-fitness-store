import React from 'react';
import { useApp } from '../context/AppContext';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onCheckout: () => void;
}

export default function CartDrawer({ isOpen, onClose, onCheckout }: CartDrawerProps) {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useApp();

  const handleCheckoutClick = () => {
    onClose();
    onCheckout();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop Overlay */}
          <motion.div
            id="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black z-50 backdrop-blur-xs cursor-pointer"
          />

          {/* Drawer Panel */}
          <motion.div
            id="cart-panel"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 bottom-0 w-full max-w-md bg-white text-gray-900 shadow-2xl z-55 flex flex-col h-screen select-none"
          >
            {/* Header */}
            <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-zinc-50">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-5 h-5 text-brand-red animate-pulse" />
                <h3 className="font-heading font-extrabold text-xl tracking-tight text-gray-900">
                  Shopping Cart
                </h3>
                <span className="bg-brand-red text-white text-xs font-bold px-2 py-0.5 rounded-full">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              </div>
              <button
                id="close-cart-btn"
                onClick={onClose}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors text-gray-500 hover:text-brand-red cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List of items */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center p-6 space-y-4">
                  <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
                    <ShoppingBag className="w-10 h-10" />
                  </div>
                  <div>
                    <h4 className="font-heading font-extrabold text-lg text-gray-800">Your Cart is Empty</h4>
                    <p className="text-gray-500 text-sm mt-1 max-w-xs">
                      Looks like you haven't added any premium fitness gear yet. Fuel your fitness journey today!
                    </p>
                  </div>
                  <button
                    id="continue-shopping-btn"
                    onClick={onClose}
                    className="bg-brand-dark text-white font-heading font-bold px-6 py-3 rounded-lg text-sm hover:bg-brand-red transition-all cursor-pointer"
                  >
                    Start Browsing
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <motion.div
                    key={item.product.id}
                    layoutId={`cart-item-${item.product.id}`}
                    className="flex gap-4 p-3 bg-gray-50 rounded-xl border border-gray-100 relative group overflow-hidden"
                  >
                    <img
                      src={item.product.images[0]}
                      alt={item.product.name}
                      className="w-20 h-20 object-cover rounded-lg bg-gray-200 flex-shrink-0"
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h4 className="font-heading font-bold text-sm text-gray-900 leading-tight line-clamp-1">
                          {item.product.name}
                        </h4>
                        <span className="text-xs text-gray-400 font-mono tracking-wider block mt-0.5">
                          SKU: {item.product.sku}
                        </span>
                        <div className="text-brand-red font-bold font-mono text-sm mt-1">
                          ₦{item.product.price.toLocaleString()}
                        </div>
                      </div>

                      {/* Quantity Controls */}
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-gray-200 rounded-lg bg-white overflow-hidden">
                          <button
                            id={`decrease-qty-${item.product.id}`}
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="px-2.5 py-1 hover:bg-gray-50 text-gray-500 transition-colors cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="px-3 text-xs font-bold font-mono text-gray-800">
                            {item.quantity}
                          </span>
                          <button
                            id={`increase-qty-${item.product.id}`}
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="px-2.5 py-1 hover:bg-gray-50 text-gray-500 transition-colors cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <button
                          id={`delete-item-${item.product.id}`}
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-gray-400 hover:text-brand-red p-1 transition-colors cursor-pointer"
                          title="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </motion.div>
                ))
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && (
              <div className="p-5 border-t border-gray-100 bg-gray-50 space-y-4">
                <div className="space-y-1.5 font-mono text-sm">
                  <div className="flex justify-between text-gray-500">
                    <span>Subtotal:</span>
                    <span className="text-gray-900 font-bold">₦{cartTotal.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between text-gray-500 text-xs">
                    <span>Est. Delivery:</span>
                    <span className="text-green-600 font-bold">Calculated at Checkout</span>
                  </div>
                  <div className="border-t border-gray-200 my-2 pt-2 flex justify-between text-base font-bold text-gray-900">
                    <span>Est. Total:</span>
                    <span className="text-brand-red font-mono text-lg">₦{cartTotal.toLocaleString()}</span>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2">
                  <button
                    id="checkout-drawer-btn"
                    onClick={handleCheckoutClick}
                    className="w-full bg-brand-red hover:bg-brand-crimson text-white font-heading font-extrabold py-3.5 rounded-xl transition-all shadow-lg shadow-brand-red/20 hover:shadow-brand-red/30 flex items-center justify-center gap-2 cursor-pointer text-sm"
                  >
                    Proceed to Checkout <ArrowRight className="w-4 h-4" />
                  </button>
                  <button
                    id="continue-shopping-drawer-btn"
                    onClick={onClose}
                    className="w-full bg-white hover:bg-gray-50 border border-gray-200 text-gray-700 font-heading font-bold py-3.5 rounded-xl transition-all text-sm cursor-pointer"
                  >
                    Continue Shopping
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
