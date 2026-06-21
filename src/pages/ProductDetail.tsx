import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { PRODUCTS, Product } from '../data/products';
import ProductCard from '../components/ProductCard';
import { useApp } from '../context/AppContext';
import { Star, ShoppingCart, MessageSquare, ArrowLeft, Heart, ShieldCheck, Award, Sparkles, Check, Share2, Plus, Minus } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductDetailProps {
  onOpenCart: () => void;
}

export default function ProductDetail({ onOpenCart }: ProductDetailProps) {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist, triggerFlyToCart } = useApp();

  const [product, setProduct] = useState<Product | null>(null);
  const [activeImage, setActiveImage] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [copied, setCopied] = useState(false);
  const [isNotFound, setIsNotFound] = useState(false);

  useEffect(() => {
    const match = PRODUCTS.find((p) => p.slug === slug);
    if (match) {
      setProduct(match);
      setActiveImage(match.images[0]);
      setQuantity(1);
      setIsNotFound(false);
      window.scrollTo(0, 0);
      document.title = `${match.name} - Bavidex Fitness Store Nigeria`;
    } else {
      setIsNotFound(true);
      document.title = `Product Not Found - Bavidex Fitness Store`;
    }

    return () => {
      document.title = 'Bavidex Fitness Store | Premium Gym & Fitness Equipment';
    };
  }, [slug]);

  if (isNotFound) {
    return (
      <div className="min-h-[80vh] bg-white text-gray-900 flex flex-col items-center justify-center px-4 py-16 text-center select-none">
        <div className="max-w-md w-full bg-gray-50 border border-gray-200 rounded-3xl p-8 sm:p-10 shadow-xl space-y-6">
          <div className="w-16 h-16 bg-red-100 text-brand-red rounded-full flex items-center justify-center mx-auto">
            <span className="text-2xl font-mono">⚠️</span>
          </div>
          <div className="space-y-2">
            <h1 className="font-heading font-extrabold text-2xl uppercase tracking-tight text-zinc-900">
              Machinery Not Found
            </h1>
            <p className="text-sm font-body text-gray-500 leading-relaxed">
              We couldn't locate the active lineup or model configuration for <code className="font-mono bg-gray-200 text-brand-red px-1.5 py-0.5 rounded text-xs font-semibold">/product/{slug}</code>. It might be a custom-commissioned build or currently unlisted.
            </p>
          </div>
          <div className="flex flex-col gap-3">
            <Link
              to="/shop"
              className="w-full bg-red-600 hover:bg-red-700 text-white font-mono font-bold text-xs uppercase tracking-wider py-3.5 px-4 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" /> Browse Active Catalog
            </Link>
            <a
              href={`https://wa.me/2348162956215?text=Hello%20Bavidex%20Fitness%20Store%2C%20I'm%20looking%20for%20the%20following%20product%20slug%20which%20isn't%20listed%3A%20${slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-zinc-900 hover:bg-black text-white font-mono font-bold text-xs uppercase tracking-wider py-3.5 px-4 rounded-xl border border-gray-800 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              💬 Ask Rep on WhatsApp
            </a>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="h-screen flex items-center justify-center font-mono text-zinc-400">
        Locating premium machinery...
      </div>
    );
  }

  const wish = isInWishlist(product.id);

  const handleShareProduct = () => {
    try {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error(e);
    }
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    if (product) {
      triggerFlyToCart(activeImage || product.images[0], e.clientX, e.clientY);
      addToCart(product, quantity);
      setTimeout(() => {
        onOpenCart();
      }, 700);
    }
  };

  // Immediate single checkout via WhatsApp
  const handleImmediateWhatsApp = () => {
    const lineTotal = product.price * quantity;
    const whatsappQuery = `Hello Bavidex Fitness Store,

I would like to place an immediate order for:
- ${product.name}
  Quantity: ${quantity}
  Price: ₦${product.price.toLocaleString()}
  SKU: ${product.sku}

Total Weight Amount: ₦${lineTotal.toLocaleString()}

Please confirm availability and delivery to my location.

Thank you.`;

    const encoded = encodeURIComponent(whatsappQuery);
    window.open(`https://wa.me/2348162956215?text=${encoded}`, '_blank');
  };

  const relatedProducts = PRODUCTS.filter((p) => p.category === product.category && p.id !== product.id);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 min-h-screen select-none">
      
      {/* Back button */}
      <div className="text-left">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-mono font-bold text-gray-400 hover:text-brand-dark transition-colors"
        >
          <ArrowLeft className="w-4 h-4" /> Return to Catalog
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        
        {/* GALLERY SECTION on Left */}
        <div className="lg:col-span-6 space-y-4">
          <div className="aspect-square bg-gray-50 rounded-2xl overflow-hidden border border-gray-150 relative">
            <img
              src={activeImage}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            
            {/* Discount Badge overlay */}
            {product.discountPercentage && (
              <span className="absolute top-4 left-4 bg-brand-red text-white text-[10px] font-mono font-extrabold uppercase px-2.5 py-1 rounded-md shadow-md">
                Save {product.discountPercentage}% OFF
              </span>
            )}
          </div>

          {/* Thumbnails row */}
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`w-20 h-20 rounded-xl overflow-hidden border cursor-pointer bg-gray-50 transition-all ${
                    activeImage === img ? 'border-brand-red ring-2 ring-brand-red/10 scale-95' : 'border-gray-200 hover:border-gray-400'
                  }`}
                >
                  <img src={img} alt={`Thumbnail ${idx}`} className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* INFO ACTIONS PANEL on Right */}
        <div className="lg:col-span-6 space-y-6 text-left">
          
          <div className="space-y-2 pb-5 border-b border-gray-100">
            <span className="text-xs font-mono font-extrabold text-brand-red tracking-widest uppercase">
              {product.categoryName} Lineup
            </span>
            <h1 className="font-heading font-extrabold text-2xl sm:text-3xl lg:text-4xl leading-tight tracking-tight uppercase text-brand-dark">
              {product.name}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono pt-1 text-gray-500">
              <span className="bg-gray-150 text-gray-700 font-bold px-2.5 py-1 rounded-md">SKU: {product.sku}</span>
              
              {/* Stars rating */}
              <div className="flex items-center gap-1">
                <div className="flex text-amber-400">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-3.5 h-3.5 ${
                        i < Math.floor(product.rating) ? 'fill-current' : 'opacity-30'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-700 font-bold">({product.reviewCount} customer reviews)</span>
              </div>
            </div>
          </div>

          {/* Pricing & Availability */}
          <div className="p-5 bg-gray-50 rounded-2xl border border-gray-100 space-y-3">
            <div className="flex items-baseline gap-3">
              {product.originalPrice && (
                <span className="text-sm text-gray-400 line-through font-mono">
                  ₦{product.originalPrice.toLocaleString()}
                </span>
              )}
              <span className="text-3xl font-extrabold font-mono text-brand-red">
                ₦{product.price.toLocaleString()}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className={`h-2.5 w-2.5 rounded-full ${product.availability === 'in-stock' ? 'bg-emerald-500 animate-pulse' : product.availability === 'low-stock' ? 'bg-amber-500' : 'bg-gray-400'}`} />
              <span className="text-xs font-mono font-bold capitalize text-gray-700">
                {product.availability === 'in-stock' ? 'In Stock (Ready to Deliver)' : product.availability === 'low-stock' ? 'Low Stock Level Order Fast' : 'Sod Out (Restock soon)'}
              </span>
            </div>
          </div>

          <p className="text-xs text-gray-500 leading-relaxed font-body">
            {product.description}
          </p>

          {/* Quantity selector & Actions */}
          {product.availability !== 'out-of-stock' && (
            <div className="space-y-4 pt-4 border-t border-gray-100">
              <div className="flex items-center gap-4">
                <span className="text-xs font-bold font-mono text-gray-500 uppercase">Quantity</span>
                <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden bg-white">
                  <button
                    id="decrease-qty-btn"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-2 hover:bg-gray-50 text-gray-500 transition-colors cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-5 text-sm font-bold font-mono text-gray-800 select-none">
                    {quantity}
                  </span>
                  <button
                    id="increase-qty-btn"
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-2 hover:bg-gray-50 text-gray-500 transition-colors cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Grid buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm font-heading font-extrabold">
                <button
                  id="add-cart-detail-btn"
                  onClick={handleAddToCart}
                  className="w-full bg-brand-dark hover:bg-brand-red text-white py-4 rounded-xl transition-all hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider text-xs"
                >
                  <ShoppingCart className="w-4 h-4" /> Add to Cart
                </button>
                <button
                  id="buy-whatsapp-detail-btn"
                  onClick={handleImmediateWhatsApp}
                  className="w-full bg-emerald-600 hover:bg-emerald-700 text-white py-4 rounded-xl transition-all hover:shadow-lg flex items-center justify-center gap-2 cursor-pointer uppercase tracking-wider text-xs"
                >
                  💬 Buy via WhatsApp
                </button>
              </div>

              {/* Auxiliary buttons */}
              <div className="flex flex-wrap gap-4 pt-2 text-[11px] font-mono font-bold text-gray-500">
                <button
                  id="wish-detail-toggle"
                  onClick={() => toggleWishlist(product.id)}
                  className="inline-flex items-center gap-1.5 hover:text-brand-red transition-all cursor-pointer"
                >
                  <Heart className={`w-4 h-4 ${wish ? 'fill-brand-red text-brand-red' : ''}`} />
                  {wish ? 'Remove from Fav' : 'Add to Wishlist'}
                </button>
                <button
                  id="share-detail-btn"
                  onClick={handleShareProduct}
                  className="inline-flex items-center gap-1.5 hover:text-brand-red transition-all cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  {copied ? 'Copied Url!' : 'Share Product link'}
                </button>
              </div>
            </div>
          )}

          {/* Quick trust metrics */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-zinc-50 p-4 rounded-xl border border-gray-150">
            <div className="flex gap-2.5 items-center">
              <ShieldCheck className="w-5 h-5 text-brand-red flex-shrink-0" />
              <div>
                <h4 className="font-heading font-extrabold text-xs text-brand-dark leading-none">3-Year Frame Warranty</h4>
                <p className="text-[10px] text-gray-400 mt-1">Peace of mind guaranteed on steel</p>
              </div>
            </div>
            <div className="flex gap-2.5 items-center">
              <Award className="w-5 h-5 text-brand-red flex-shrink-0" />
              <div>
                <h4 className="font-heading font-extrabold text-xs text-brand-dark leading-none">100% Original Equipment</h4>
                <p className="text-[10px] text-gray-400 mt-1">Direct from official manufacturing floor</p>
              </div>
            </div>
          </div>

        </div>

      </div>

      {/* DETAILED FEATURES & SPECIFICATIONS TABLE */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pt-8 border-t border-gray-100 items-start">
        
        {/* Features Column */}
        <div className="md:col-span-6 space-y-4 text-left">
          <h3 className="font-heading font-extrabold text-lg text-brand-dark uppercase tracking-tight flex items-center gap-1.5">
            ✨ Key Features & Benefits
          </h3>
          <ul className="space-y-2.5">
            {product.features.map((feature, idx) => (
              <li key={idx} className="flex gap-2.5 items-start text-xs text-gray-600 font-body leading-normal">
                <Check className="w-4 h-4 text-brand-red flex-shrink-0 mt-0.5" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Technical Specification table */}
        <div className="md:col-span-6 space-y-4 text-left">
          <h3 className="font-heading font-extrabold text-lg text-brand-dark uppercase tracking-tight">
            📋 Technical Specifications
          </h3>
          <div className="border border-gray-150 rounded-xl overflow-hidden shadow-xs">
            <table className="w-full text-xs font-mono text-gray-600">
              <tbody>
                {Object.entries(product.specifications).map(([key, val], idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-gray-50' : 'bg-white'}>
                    <td className="px-4 py-3 font-bold text-gray-800 border-r border-gray-150 w-2/5">{key}</td>
                    <td className="px-4 py-3">{val}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* REVIEWS GRID LIST */}
      <section id="item-reviews" className="space-y-6 pt-12 border-t border-gray-100 text-left">
        <h3 className="font-heading font-extrabold text-xl text-brand-dark uppercase tracking-wide">
          Verified Customer Reviews ({product.reviews.length})
        </h3>

        <div className="space-y-4">
          {product.reviews.map((rev) => (
            <div key={rev.id} className="bg-zinc-50 p-5 rounded-2xl border border-gray-150/60 flex flex-col justify-between space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-brand-dark text-white font-bold font-heading text-xs flex items-center justify-center">
                    {rev.author[0]}
                  </div>
                  <div>
                    <h4 className="font-heading font-extrabold text-xs text-gray-900 leading-none">{rev.author}</h4>
                    <span className="text-[10px] text-gray-400 font-mono inline-block mt-1">{rev.date}</span>
                  </div>
                </div>
                
                {rev.verified && (
                  <span className="text-[9px] font-mono font-bold text-emerald-600 bg-emerald-50 border border-emerald-100 px-2 py-0.5 rounded-full uppercase">
                    ✓ Verified Purchase
                  </span>
                )}
              </div>

              {/* Rated stars */}
              <div className="flex text-amber-400 gap-0.5">
                {[...Array(rev.rating)].map((_, idx) => (
                  <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                ))}
              </div>

              <p className="text-xs text-gray-600 leading-relaxed font-body">
                "{rev.comment}"
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* RELATED PRODUCTS RECOMMENDATION */}
      {relatedProducts.length > 0 && (
        <section id="related-section" className="space-y-8 pt-12 border-t border-gray-100 text-left">
          <div className="border-b border-gray-100 pb-4">
            <h3 className="font-heading font-extrabold text-xl text-brand-dark uppercase tracking-wide">
              Related Fitness Equipment
            </h3>
            <p className="text-[11px] text-gray-400 font-mono tracking-wider">You might also require these complementary machines</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {relatedProducts.slice(0, 4).map((p) => (
              <div key={p.id}>
                <ProductCard product={p} onOpenCart={onOpenCart} />
              </div>
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
