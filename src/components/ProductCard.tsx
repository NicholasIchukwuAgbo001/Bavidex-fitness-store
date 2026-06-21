import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../data/products';
import { useApp } from '../context/AppContext';
import { Heart, Star, ShoppingCart, Eye } from 'lucide-react';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  onOpenCart?: () => void;
}

export default function ProductCard({ product, onOpenCart }: ProductCardProps) {
  const { toggleWishlist, isInWishlist, addToCart, triggerFlyToCart } = useApp();
  const wish = isInWishlist(product.id);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Trigger spectacular flying animation with click coordinates
    triggerFlyToCart(product.images[0], e.clientX, e.clientY);
    
    addToCart(product, 1);
    if (onOpenCart) {
      // Delay drawer slide open slightly so the user can enjoy the fly-to-cart journey
      setTimeout(() => {
        onOpenCart();
      }, 700);
    }
  };

  const handleWishlistToggle = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, rotateX: 25, scale: 0.92 }}
      whileInView={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
      viewport={{ once: true, margin: '-60px' }}
      whileHover={{ y: -8, scale: 1.03, rotateX: -1 }}
      transition={{ 
        type: 'spring',
        stiffness: 90,
        damping: 15,
        mass: 0.9
      }}
      className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-gray-100 flex flex-col relative group h-full cursor-pointer select-none origin-bottom [perspective:1000px]"
    >
      {/* Badges Container */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5 font-mono text-[10px] font-extrabold tracking-wider text-white uppercase pointer-events-none">
        {product.discountPercentage && (
          <span className="bg-brand-red px-2 py-1 rounded-md shadow-sm">
            Save {product.discountPercentage}%
          </span>
        )}
        {product.isBestSeller && (
          <span className="bg-brand-dark px-2 py-1 rounded-md shadow-sm">
            Best Seller
          </span>
        )}
        {product.isNewArrival && (
          <span className="bg-amber-500 px-2 py-1 rounded-md shadow-sm">
            New
          </span>
        )}
      </div>

      {/* Wishlist Button */}
      <button
        id={`wish-btn-${product.id}`}
        onClick={handleWishlistToggle}
        className="absolute top-3 right-3 z-10 p-2.5 rounded-full bg-white/90 text-gray-400 hover:text-brand-red shadow-md hover:scale-110 active:scale-95 transition-all cursor-pointer backdrop-blur-xs"
        title={wish ? 'Remove from Wishlist' : 'Add to Wishlist'}
      >
        <Heart className={`w-4 h-4 transition-colors ${wish ? 'fill-brand-red text-brand-red' : ''}`} />
      </button>

      {/* Product Image Link Container */}
      <Link to={`/product/${product.slug}`} className="block overflow-hidden relative aspect-square bg-gray-50">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700"
          loading="lazy"
        />
        {/* Hover quick overlay panel */}
        <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <div className="p-3 bg-white text-gray-950 rounded-full shadow-lg scale-90 group-hover:scale-100 transition-transform duration-300">
            <Eye className="w-4.5 h-4.5" />
          </div>
        </div>
      </Link>

      {/* Product Content info details */}
      <div className="p-3.5 sm:p-5 flex-1 flex flex-col justify-between">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 justify-between">
            <span className="text-[9px] sm:text-[10px] font-mono tracking-widest uppercase text-gray-400 font-extrabold">
              {product.categoryName}
            </span>
            {/* Rating summary */}
            <div className="flex items-center gap-1">
              <Star className="w-3 h-3 text-amber-400 fill-amber-400 shrink-0" />
              <span className="text-xs font-mono font-bold text-gray-700">{product.rating}</span>
            </div>
          </div>

          <Link to={`/product/${product.slug}`} className="block">
            <h3 className="font-heading font-extrabold text-xs sm:text-sm md:text-base text-gray-900 group-hover:text-brand-red cursor-pointer transition-colors line-clamp-2 leading-tight">
              {product.name}
            </h3>
          </Link>
        </div>

        <div className="mt-3 sm:mt-4 pt-3 sm:pt-4 border-t border-gray-100 flex items-center justify-between gap-2">
          {/* Prices */}
          <div className="flex flex-col">
            {product.originalPrice && (
              <span className="text-[10px] sm:text-xs text-gray-400 line-through font-mono">
                ₦{product.originalPrice.toLocaleString()}
              </span>
            )}
            <span className="text-sm sm:text-base font-extrabold font-mono text-brand-red">
              ₦{product.price.toLocaleString()}
            </span>
          </div>

          {/* Quick Action cart */}
          {product.availability === 'out-of-stock' ? (
            <span className="text-[9px] sm:text-[10px] font-mono font-extrabold tracking-wider uppercase text-gray-400 bg-gray-50 border border-gray-200 px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg select-none">
              Sold Out
            </span>
          ) : (
            <button
              id={`add-cart-card-${product.id}`}
              onClick={handleAddToCart}
              className="bg-brand-dark group-hover/btn:bg-brand-red text-white p-2 sm:p-2.5 rounded-lg sm:rounded-xl hover:bg-brand-red transition-all duration-300 shadow-md hover:scale-105 active:scale-95 cursor-pointer flex items-center justify-center shrink-0"
              title="Add to Cart"
            >
              <ShoppingCart className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
            </button>
          )}
        </div>
      </div>
    </motion.div>
  );
}
