import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../app/slices/cartSlice';
import toast from 'react-hot-toast';
import { ShoppingBag, Check, Trash2 } from 'lucide-react';

const Product = ({ product, onOpenCart, onDeleteProduct }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const user = useSelector((state) => state.auth.user);
  const [isHovered, setIsHovered] = useState(false);
  const [added, setAdded] = useState(false);
  const [deleting, setDeleting] = useState(false);

  // Secondary image for hover swap
  const primaryImg = product.thumbnail || product.images?.[0];
  const secondaryImg = (product.images && product.images.length > 1) 
    ? product.images[1] 
    : 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop';

  const handleCardClick = (e) => {
    if (e.target.closest('.quick-add-btn') || e.target.closest('.delete-prod-btn')) return;
    navigate(`/products/${product._id || product.id}`);
    window.scrollTo(0, 0);
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (!product._id && !product.id) return;
    if (!window.confirm(`Are you sure you want to remove "${product.title}"?`)) return;

    setDeleting(true);
    try {
      const prodId = product._id || product.id;
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/products/${prodId}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      const data = await res.json();
      if (data.success) {
        toast.success(data.message || 'Product removed successfully');
        if (onDeleteProduct) onDeleteProduct(prodId);
      } else {
        toast.error(data.message || 'Failed to remove product');
      }
    } catch (error) {
      toast.error('Network error removing product');
    } finally {
      setDeleting(false);
    }
  };

  const handleQuickAdd = async (e) => {
    e.stopPropagation();
    if (!user) {
      toast.error('Please log in to add items to your bag.');
      return navigate('/login');
    }

    const payload = {
      id: product._id || product.id,
      title: product.title,
      description: product.description,
      image: primaryImg,
      price: product.price,
      category: product.category
    };

    try {
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/cart/add`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(payload)
      });
      const data = await res.json();

      if (data.success) {
        dispatch(addToCart(payload));
        setAdded(true);
        toast.success(`${product.title} added to bag`);
        if (onOpenCart) onOpenCart();
        setTimeout(() => setAdded(false), 2000);
      } else {
        toast.error(data.message || 'Could not add to bag');
      }
    } catch (error) {
      dispatch(addToCart(payload));
      setAdded(true);
      if (onOpenCart) onOpenCart();
      setTimeout(() => setAdded(false), 2000);
    }
  };

  return (
    <div className="w-full group cursor-pointer relative" onClick={handleCardClick}>
      {/* 3:4 Aspect Ratio Image Container */}
      <div 
        className="relative w-full aspect-[3/4] overflow-hidden bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-sm"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Primary Image */}
        <img
          src={primaryImg}
          alt={product.title}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 ${
            isHovered ? 'opacity-0' : 'opacity-100'
          }`}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop';
          }}
        />

        {/* Secondary Hover Image */}
        <img
          src={secondaryImg}
          alt={`${product.title} detailed view`}
          className={`absolute inset-0 w-full h-full object-cover object-center transition-opacity duration-500 scale-105 ${
            isHovered ? 'opacity-100' : 'opacity-0'
          }`}
          onError={(e) => {
            e.target.onerror = null;
            e.target.src = 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop';
          }}
        />

        {/* Category Pill Tag */}
        <div className="absolute top-3 left-3 bg-white/90 dark:bg-black/90 backdrop-blur-sm text-[10px] font-semibold uppercase tracking-widest px-2.5 py-1 text-black dark:text-white rounded-sm shadow-sm z-10">
          {product.category || 'Collection'}
        </div>

        {/* Admin Delete Action Button */}
        <button
          type="button"
          onClick={handleDelete}
          disabled={deleting}
          title="Delete Product from DB"
          className="delete-prod-btn absolute top-3 right-3 p-1.5 bg-white/90 dark:bg-black/90 text-neutral-600 dark:text-neutral-300 hover:text-red-600 dark:hover:text-red-400 rounded-full shadow-md z-20 opacity-0 group-hover:opacity-100 transition-opacity"
        >
          <Trash2 size={15} />
        </button>

        {/* Quick Add Hover Button */}
        <div className="absolute bottom-3 inset-x-3 transition-all duration-300 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 z-10">
          <button
            type="button"
            onClick={handleQuickAdd}
            className="quick-add-btn w-full py-3 bg-black text-white dark:bg-white dark:text-black text-xs font-semibold uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center justify-center space-x-2 rounded-sm shadow-md"
          >
            {added ? (
              <>
                <Check size={14} className="text-green-400 dark:text-green-600" />
                <span>ADDED TO BAG</span>
              </>
            ) : (
              <>
                <ShoppingBag size={14} />
                <span>QUICK ADD</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="mt-3 space-y-1">
        <h3 className="font-serif text-sm md:text-base font-medium text-black dark:text-white group-hover:text-[#8C5A4C] transition-colors truncate">
          {product.title}
        </h3>

        <div className="flex justify-between items-center text-xs text-neutral-500 dark:text-neutral-400">
          <span className="font-sans font-semibold text-black dark:text-white">
            Rs. {Number(product.price || 0).toLocaleString('en-IN')}
          </span>
          <span className="uppercase tracking-wider text-[10px]">Unisex Fit</span>
        </div>
      </div>
    </div>
  );
};

export default Product;