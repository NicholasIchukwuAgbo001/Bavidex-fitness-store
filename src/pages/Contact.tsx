import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare, AlertCircle, CheckCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Home Gym Design Consultation',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    // Construct premium formatted message for WhatsApp
    const waText = `Hello Bavidex! I would like to submit a Consultation Request:\n\n` +
      `👤 *Name*: ${formData.name}\n` +
      `✉️ *Email*: ${formData.email}\n` +
      `📞 *Mobile*: ${formData.phone || 'N/A'}\n` +
      `🏷️ *Topic*: ${formData.subject}\n\n` +
      `📝 *Message*:\n${formData.message}`;

    const waPrefix = 'https://wa.me/2348162956215';
    const finalUrl = `${waPrefix}?text=${encodeURIComponent(waText)}`;
    
    setLastWhatsAppUrl(finalUrl);
    setSubmitted(true);

    // Attempt automatic popup launch to WhatsApp
    try {
      window.open(finalUrl, '_blank');
    } catch (err) {
      console.log('Redirect blocked by browser, manual fallback is ready.', err);
    }
  };

  const handleResetForm = () => {
    setSubmitted(false);
    setFormData({
      name: '',
      email: '',
      phone: '',
      subject: 'Home Gym Design Consultation',
      message: ''
    });
    setLastWhatsAppUrl('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-16 select-none">
      
      {/* Page Title */}
      <div className="text-center space-y-3">
        <span className="text-brand-red font-mono text-xs font-extrabold tracking-widest uppercase">Direct Assistance</span>
        <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-brand-dark uppercase tracking-tight">
          Connect With Bavidex Team
        </h1>
        <p className="text-xs sm:text-sm text-gray-400 max-w-sm mx-auto">
          Need custom pricing on full machinery bulk orders or estate gym setup assistance? Reach out immediately.
        </p>
        <div className="h-1 bg-brand-red w-12 mx-auto rounded-full" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* CONTACT INFO DETAILS on Left */}
        <div className="lg:col-span-4 space-y-8 text-left">
          
          <div className="space-y-4">
            <h3 className="font-heading font-extrabold text-lg text-gray-900 uppercase">Our Lekki Flagship Store</h3>
            <p className="text-xs text-gray-500 leading-normal font-body">
              Pop into our modern experience floor inside Lekki, Lagos State to personally run cardio tests or lift our steel plates before checkout.
            </p>
          </div>

          <div className="space-y-5 text-xs text-gray-600">
            <div className="flex gap-3.5 items-start">
              <div className="p-3 bg-red-50 text-brand-red rounded-xl">
                <MapPin className="w-5 h-5 flex-shrink-0" />
              </div>
              <div>
                <h4 className="font-heading font-extrabold text-xs text-gray-800 uppercase">Location Address</h4>
                <p className="font-body mt-0.5 leading-normal">Lekki Phase 1 Peninsula, Lagos State, Nigeria.</p>
              </div>
            </div>

            <div className="flex gap-3.5 items-start">
              <div className="p-3 bg-red-50 text-brand-red rounded-xl">
                <Phone className="w-5 h-5 flex-shrink-0" />
              </div>
              <div>
                <h4 className="font-heading font-extrabold text-xs text-gray-800 uppercase">Phone & WhatsApp Lines</h4>
                <p className="font-mono mt-0.5 leading-normal">
                  <a href="tel:+2348162956215" className="hover:text-brand-red underline block">+234 816 295 6215</a>
                  <span className="text-gray-400 font-mono">(Direct WhatsApp orders)</span>
                </p>
              </div>
            </div>

            <div className="flex gap-3.5 items-start">
              <div className="p-3 bg-red-50 text-brand-red rounded-xl">
                <Mail className="w-5 h-5 flex-shrink-0" />
              </div>
              <div>
                <h4 className="font-heading font-extrabold text-xs text-gray-800 uppercase">E-Mail Address</h4>
                <p className="font-mono mt-0.5 leading-normal hover:text-brand-red">
                  <a href="mailto:sales@bavidexfitness.com">sales@bavidexfitness.com</a>
                </p>
              </div>
            </div>

            <div className="flex gap-3.5 items-start">
              <div className="p-3 bg-red-50 text-brand-red rounded-xl">
                <Clock className="w-5 h-5 flex-shrink-0" />
              </div>
              <div>
                <h4 className="font-heading font-extrabold text-xs text-gray-800 uppercase">Business Hours</h4>
                <p className="font-body mt-0.5 leading-normal">
                  Monday - Saturday: 8:00 AM - 6:00 PM <br />
                  Sunday: Closed (Online Consultation only)
                </p>
              </div>
            </div>
          </div>

          <div className="p-5 bg-zinc-950 text-white rounded-2xl border border-zinc-800 space-y-3.5">
            <h4 className="font-heading font-bold text-xs uppercase text-brand-red">Immediate WhatsApp order</h4>
            <p className="text-[11px] text-zinc-400 leading-normal">
              Skip the forms entirely. Connect with Bavidex in one tap to secure instant stock checkouts.
            </p>
            <a
              href="https://wa.me/2348162956215"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-emerald-600 hover:bg-emerald-700 font-heading font-semibold py-2.5 rounded-lg text-center text-[10px] uppercase tracking-wider block transition-colors cursor-pointer"
            >
              💬 WhatsApp Chat +2348162956215
            </a>
          </div>

        </div>

        {/* CONTACT FORM on Right */}
        <div className="lg:col-span-8 bg-white border border-gray-150 rounded-3xl p-6 sm:p-10 shadow-sm text-left relative">
          
          <h3 className="font-heading font-extrabold text-lg text-gray-900 uppercase mb-6 flex items-center gap-2">
            ✉️ Submit Consultation Request
          </h3>

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-12 flex flex-col items-center justify-center text-center space-y-6 text-emerald-600"
            >
              <div className="relative">
                <CheckCircle className="w-16 h-16 text-emerald-500 animate-bounce" />
                <span className="absolute -top-1 -right-1 flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500"></span>
                </span>
              </div>
              <div className="space-y-2">
                <h4 className="font-heading font-extrabold text-xl text-brand-dark uppercase">Consultation Prepared!</h4>
                <p className="text-xs text-gray-500 max-w-md mx-auto mt-1 leading-relaxed">
                  We have constructed your structured request. We are now redirecting you instantly to our Lekki team on WhatsApp so we can coordinate your specifications face-to-face.
                </p>
              </div>

              {lastWhatsAppUrl && (
                <div className="w-full max-w-sm space-y-3">
                  <a
                    href={lastWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-extrabold py-4 px-6 rounded-2xl shadow-lg shadow-emerald-600/30 flex items-center justify-center gap-2 transition-all hover:scale-103 text-xs uppercase tracking-wider block"
                  >
                    💬 Open WhatsApp Chat Now
                  </a>
                  <p className="text-[10px] text-gray-400">
                    If redirection did not prompt automatically, click the button above.
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={handleResetForm}
                className="text-xs text-gray-400 hover:text-brand-red font-semibold underline cursor-pointer"
              >
                ← Or Go Back & Modify Details
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5 text-xs text-gray-700">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5 animate-pulse-slow">
                  <label className="font-bold text-gray-600 uppercase">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter full name"
                    className="w-full bg-gray-50 border border-gray-205 focus:border-brand-red focus:bg-white px-3.5 py-3 rounded-lg outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-bold text-gray-600 uppercase">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="example@gmail.com"
                    className="w-full bg-gray-50 border border-gray-205 focus:border-brand-red focus:bg-white px-3.5 py-3 rounded-lg outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="font-bold text-gray-600 uppercase">Mobile Line</label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="e.g. 0816 295 6215"
                    className="w-full bg-gray-50 border border-gray-205 focus:border-brand-red focus:bg-white px-3.5 py-3 rounded-lg outline-none"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="font-bold text-gray-600 uppercase">Topic Category</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-gray-50 border border-gray-205 focus:border-brand-red focus:bg-white px-3.5 py-3 rounded-lg outline-none"
                  >
                    <option value="Home Gym Design Consultation">🏢 Custom Home Gym assembly</option>
                    <option value="Bulk Purchase Discount">💰 Bulk training order price request</option>
                    <option value="Delivery status check">🚚 safe freight status coordination</option>
                    <option value="Machine Service and repairs">⚙️ Maintenance and calibration setup</option>
                  </select>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="font-bold text-gray-600 uppercase">Message Body</label>
                <textarea
                  required
                  rows={5}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  placeholder="Detail the machinery names or floor dimensions area available..."
                  className="w-full bg-gray-50 border border-gray-205 focus:border-brand-red focus:bg-white px-3.5 py-3 rounded-lg outline-none resize-none font-body text-xs leading-normal"
                />
              </div>

              <button
                id="contact-form-submit"
                type="submit"
                className="w-full bg-brand-dark hover:bg-brand-red text-white font-heading font-extrabold py-3 rounded-xl transition-all cursor-pointer text-xs uppercase tracking-wider block text-center"
              >
                Send Request
              </button>
            </form>
          )}

        </div>

      </div>

      {/* Styled vector/mock map to locate Bavidex in Lagos (Guarantees infinite load safety with NO broken Google Maps keys!) */}
      <section className="bg-gray-50 p-6 rounded-3xl border border-gray-250 select-none">
        <div className="text-center space-y-2 mb-6">
          <h4 className="font-heading font-extrabold text-sm uppercase text-gray-800">Lagos Flagship Map Visualizer</h4>
          <p className="text-[10px] text-gray-400">Main showroom physical center - Lekki peninsula area block</p>
        </div>

        <div className="h-60 bg-zinc-900 rounded-2xl relative overflow-hidden shadow-inner flex items-center justify-center border border-zinc-800">
          <div className="absolute inset-0 opacity-20">
            {/* Artistic Grid representing Lekki Peninsula roads */}
            <svg className="w-full h-full text-white" stroke="currentColor" strokeWidth="0.5" fill="none">
              <line x1="0" y1="50" x2="1000" y2="50" />
              <line x1="0" y1="120" x2="1000" y2="120" />
              <line x1="0" y1="180" x2="1000" y2="180" />
              <line x1="150" y1="0" x2="150" y2="400" />
              <line x1="300" y1="0" x2="300" y2="400" />
              <line x1="500" y1="0" x2="500" y2="400" />
              <line x1="750" y1="0" x2="750" y2="400" />
              <circle cx="500" cy="120" r="150" strokeWidth="1" strokeDasharray="5" />
            </svg>
          </div>

          <div className="relative text-center space-y-4 text-white z-10 px-4">
            <div className="inline-flex h-12 w-12 rounded-full bg-brand-red items-center justify-center text-xl shadow-lg ring-4 ring-brand-red/30 animate-bounce">
              📍
            </div>
            <div>
              <h4 className="font-heading font-extrabold text-sm tracking-wide text-white uppercase">BAVIDEX FITNESS SHOWROOM</h4>
              <p className="text-[11px] text-zinc-400 font-mono mt-1">Lekki Phase 1 Peninsula, Block 12, Lagos, Nigeria.</p>
            </div>
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block bg-white hover:bg-brand-red text-zinc-950 hover:text-white px-5 py-2 rounded-xl text-[10px] font-heading font-bold uppercase tracking-wider transition-colors"
            >
              Get Driving Directions
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
