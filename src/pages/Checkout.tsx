import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import { ShoppingBag, ArrowLeft, Send, CheckCircle, Smartphone, MapPin, ClipboardList, Info, AlertCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Checkout() {
  const { cart, cartTotal, deliveryFee, clearCart } = useApp();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    address: '',
    notes: ''
  });
  const [errorMsg, setErrorMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [whatsappUrl, setWhatsappUrl] = useState('');

  if (cart.length === 0 && !submitted) {
    return (
      <div className="h-screen flex flex-col items-center justify-center text-center p-6 space-y-4">
        <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-gray-300">
          <ShoppingBag className="w-10 h-10" />
        </div>
        <div>
          <h2 className="font-heading font-extrabold text-xl text-gray-800">Your Checkout is Empty</h2>
          <p className="text-gray-500 text-xs mt-1">Please add heavy-lifting equipment to your cart first!</p>
        </div>
        <Link
          to="/shop"
          className="bg-brand-red text-white font-heading font-extrabold px-6 py-3 rounded-lg text-xs uppercase"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const handleTextChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');

    if (!form.name.trim() || !form.email.trim() || !form.phone.trim() || !form.address.trim()) {
      setErrorMsg('Please complete all delivery fields before proceeding.');
      return;
    }

    // Capture cart lines using the exact requested template
    const lineItemsSummary = cart.map((item, index) => {
      return `1. ${item.product.name}\nQuantity: ${item.quantity}\nPrice: ₦${item.product.price.toLocaleString()}`;
    }).join('\n\n');

    // Total Price from requirements: Total Amount: ₦[Total Price]
    // The requirements say: Hello Bavidex Fitness Store, I would like to place an order... [Delivery Address]... [Quantity] [Price]... Total Amount: ₦[Total Price]
    const totalOrderValue = cartTotal; 

    // Formatting specified in requirements matching EXACTLY
    const whatsappText = `Hello Bavidex Fitness Store,

I would like to place an order.

Customer Details:

Name: ${form.name.trim()}
Email: ${form.email.trim()}
Phone: ${form.phone.trim()}
Address: ${form.address.trim()}


Order Summary:

${lineItemsSummary}


Total Amount: ₦${totalOrderValue.toLocaleString()}


Please confirm my order, availability, and delivery details.

Thank you.`;

    // Encode URL and trigger redirect
    const encoded = encodeURIComponent(whatsappText);
    const targetUrl = `https://wa.me/2348162956215?text=${encoded}`;

    // Set submit UI state
    setWhatsappUrl(targetUrl);
    setSubmitted(true);
    
    // Open WhatsApp tab window safely
    try {
      window.open(targetUrl, '_blank');
    } catch (e) {
      console.warn("Failed to auto-open WhatsApp due to browser blocking rules. Falling back to the helper CTA.", e);
    }

    // Trigger cart clearing after successful transaction submit
    setTimeout(() => {
      clearCart();
    }, 800);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-10 min-h-screen select-none">
      
      {/* Return link */}
      <div className="text-left">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-gray-400 hover:text-brand-dark transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Go Back to Shop
        </Link>
      </div>

      {submitted ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center py-16 space-y-6 max-w-lg mx-auto bg-white border border-gray-150 p-10 rounded-3xl shadow-sm"
        >
          <div className="w-16 h-16 bg-emerald-50 rounded-full flex items-center justify-center text-emerald-500 mx-auto animate-bounce">
            <CheckCircle className="w-8 h-8" />
          </div>
          <div className="space-y-2">
            <h2 className="font-heading font-extrabold text-2xl text-gray-950 uppercase tracking-tight">Order Form Processed!</h2>
            <p className="text-sm text-gray-500 leading-relaxed font-body">
              Your cart has been bundled and formatted. If the WhatsApp portal did not open automatically, please use the button below to initiate chat.
            </p>
          </div>
          <div className="border bg-zinc-50 p-4 rounded-xl border-zinc-150 text-left font-mono text-[10px] text-zinc-500 leading-normal space-y-1">
            <div className="font-bold text-brand-dark">DELIVERY INFO SUMMARY:</div>
            <div>Name: {form.name}</div>
            <div>Mobile: {form.phone}</div>
            <div>Address: {form.address}</div>
          </div>
          <div className="flex flex-col gap-2.5 pt-2">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white py-3.5 px-6 rounded-xl font-heading font-extrabold text-xs uppercase tracking-wider text-center flex items-center justify-center gap-2 transition-all shadow-md active:scale-98"
            >
              💬 Click to Open WhatsApp Chat
            </a>
            <button
              onClick={() => navigate('/')}
              className="w-full bg-brand-dark text-white py-3 px-6 rounded-xl font-heading font-extrabold text-xs uppercase cursor-pointer hover:bg-brand-red transition-all"
            >
              Back to Storefront
            </button>
          </div>
        </motion.div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* CHECKOUT FORM FIELDS on Left */}
          <div className="lg:col-span-7 bg-white border border-gray-150 rounded-3xl p-6 sm:p-10 shadow-sm text-left space-y-8">
            <div className="border-b border-gray-100 pb-4">
              <h1 className="font-heading font-extrabold text-2xl text-gray-900 uppercase">Secure WhatsApp Checkout</h1>
              <p className="text-xs text-gray-400 font-mono tracking-wider">Please compile correct credentials for prompt Nigerian delivery</p>
            </div>

            {errorMsg && (
              <div className="bg-red-50 text-brand-red p-4 border border-red-100 rounded-xl flex items-center gap-2.5 text-xs font-mono font-bold">
                <AlertCircle className="w-5 h-5 flex-shrink-0" />
                <span>{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handlePlaceOrder} className="space-y-5 text-xs text-brand-navy">
              <div className="space-y-1.5">
                <label className="font-bold uppercase tracking-wider text-gray-500 font-mono">Full Name</label>
                <input
                  type="text"
                  name="name"
                  required
                  value={form.name}
                  onChange={handleTextChange}
                  placeholder="Enter full name"
                  className="w-full bg-gray-50 border border-gray-200 focus:border-brand-red focus:bg-white p-3.5 rounded-xl outline-none font-body text-xs"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold uppercase tracking-wider text-gray-500 font-mono">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={form.email}
                    onChange={handleTextChange}
                    placeholder="e.g. example@gmail.com"
                    className="w-full bg-gray-50 border border-gray-200 focus:border-brand-red focus:bg-white p-3.5 rounded-xl outline-none font-mono text-xs"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-bold uppercase tracking-wider text-gray-500 font-mono">Mobile Line</label>
                  <input
                    type="tel"
                    name="phone"
                    required
                    value={form.phone}
                    onChange={handleTextChange}
                    placeholder="e.g. +234 816 295 6215"
                    className="w-full bg-gray-50 border border-gray-200 focus:border-brand-red focus:bg-white p-3.5 rounded-xl outline-none font-mono text-xs"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold uppercase tracking-wider text-gray-500 font-mono">Nationwide Delivery Location Address</label>
                <input
                  type="text"
                  name="address"
                  required
                  value={form.address}
                  onChange={handleTextChange}
                  placeholder="Lekki Peninsular, Block 2, Lagos, Nigeria"
                  className="w-full bg-gray-50 border border-gray-200 focus:border-brand-red focus:bg-white p-3.5 rounded-xl outline-none font-body text-xs"
                />
              </div>

              <div className="space-y-1.5">
                <label className="font-bold uppercase tracking-wider text-gray-500 font-mono">Special Setup Directions (Optional)</label>
                <textarea
                  name="notes"
                  rows={4}
                  value={form.notes}
                  onChange={handleTextChange}
                  placeholder="e.g. Fourth floor with elevator capacity, or requires assembly technicians on site."
                  className="w-full bg-gray-50 border border-gray-200 focus:border-brand-red focus:bg-white p-3.5 rounded-xl outline-none resize-none font-body text-xs leading-normal"
                />
              </div>

              <div className="bg-amber-50 rounded-xl p-4 border border-amber-100 flex gap-3 text-[11px] text-amber-800 leading-normal">
                <Info className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5 animate-pulse-slow" />
                <p className="font-body">
                  <strong>Standard checkout mechanism:</strong> Pressing the place order action will instantly bundle your delivery metrics and open WhatsApp leading directly to Bavidex Support line.
                </p>
              </div>

              <button
                id="place-order-submit-btn"
                type="submit"
                className="w-full bg-brand-red hover:bg-brand-crimson text-white font-heading font-extrabold py-4 rounded-xl transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider text-xs"
              >
                📦 Place Order & Checkout on WhatsApp
              </button>
            </form>
          </div>

          {/* ORDER SUMMARY CART VIEW on Right */}
          <div className="lg:col-span-5 bg-gray-50 border border-gray-150 rounded-3xl p-6 shadow-sm text-left space-y-6">
            <h3 className="font-heading font-extrabold text-sm text-gray-900 border-b border-gray-205 pb-3 uppercase flex items-center gap-2">
              <ClipboardList className="w-4 h-4 text-brand-red" /> Order Summary
            </h3>

            {/* List and counts */}
            <div className="space-y-3.5 max-h-80 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.product.id} className="flex gap-3 items-center">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-12 h-12 rounded-lg object-cover bg-white border border-gray-250 flex-shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-heading font-bold text-xs text-brand-dark truncate leading-tight">
                      {item.product.name}
                    </h4>
                    <span className="text-[10px] text-gray-400 font-mono tracking-wider block mt-0.5">
                      SKU: {item.product.sku} • Qty: {item.quantity}
                    </span>
                  </div>
                  <span className="text-xs font-mono font-bold text-gray-700">
                    ₦{(item.product.price * item.quantity).toLocaleString()}
                  </span>
                </div>
              ))}
            </div>

            {/* Price lines */}
            <div className="border-t border-gray-205 pt-4 space-y-2.5 font-mono text-xs">
              <div className="flex justify-between text-gray-500">
                <span>Items Subtotal:</span>
                <span className="text-gray-900 font-bold">₦{cartTotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Safe Freight Delivery Flatrate:</span>
                <span className="text-gray-900 font-bold">₦{deliveryFee.toLocaleString()}</span>
              </div>
              <div className="border-t border-gray-200 pt-3 flex justify-between text-base font-bold text-zinc-950">
                <span>Aggregate Total Amount:</span>
                <span className="text-brand-red font-mono text-lg font-extrabold">
                  ₦{(cartTotal + deliveryFee).toLocaleString()}
                </span>
              </div>
            </div>
          </div>

        </div>
      )}

    </div>
  );
}
