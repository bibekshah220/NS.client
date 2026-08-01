import React from 'react';
import { useDispatch } from 'react-redux';
import { incrementQuantity, decrementQuantity, removeFromCart } from '../app/slices/cartSlice';
import toast from 'react-hot-toast';
import { Trash2, Plus, Minus } from 'lucide-react';

const CartItem = ({ item }) => {
  const dispatch = useDispatch();

  const primaryImage = item.image || item.thumbnail || (item.images && item.images[0]) || 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop';

  const handleIncrement = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/cart/increment/${item.id}`, {
        method: 'POST',
        credentials: 'include',
      });
      const data = await res.json();
      if (data.success) {
        dispatch(incrementQuantity(item.id));
      } else {
        toast.error(data.message || 'Error updating quantity');
      }
    } catch (error) {
      dispatch(incrementQuantity(item.id));
    }
  };

  const handleDecrement = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/cart/decrement/${item.id}`, {
        method: 'POST',
        credentials: 'include',
      });
      const data = await res.json();
      if (data.success) {
        dispatch(decrementQuantity(item.id));
      } else {
        toast.error(data.message || 'Error updating quantity');
      }
    } catch (error) {
      dispatch(decrementQuantity(item.id));
    }
  };

  const handleRemove = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/cart/remove/${item.id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      const data = await res.json();
      if (data.success) {
        dispatch(removeFromCart(item.id));
        toast.success(data.message || 'Item removed from bag');
      } else {
        toast.error(data.message || 'Error removing item');
      }
    } catch (error) {
      dispatch(removeFromCart(item.id));
    }
  };

  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between py-6 border-b border-neutral-200 dark:border-neutral-800 gap-4">
      {/* Product Image & Info */}
      <div className="flex items-center space-x-4">
        <div className="w-24 h-28 bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-800 overflow-hidden flex-shrink-0 rounded-sm">
          <img
            src={primaryImage}
            alt={item.title}
            className="w-full h-full object-cover object-center"
            onError={(e) => {
              e.target.onerror = null;
              e.target.src = 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop';
            }}
          />
        </div>

        <div className="space-y-1">
          <span className="text-[10px] font-semibold uppercase tracking-wider text-[#8C5A4C]">
            {item.category || 'Collection'}
          </span>
          <h3 className="font-serif text-sm font-semibold uppercase tracking-wider text-black dark:text-white truncate">
            {item.title}
          </h3>
          <p className="text-xs text-neutral-500 font-sans">
            Rs. {Number(item.price || 0).toLocaleString('en-IN')} each
          </p>

          {(item.size || item.color) && (
            <div className="flex items-center space-x-3 text-[10px] text-neutral-400 uppercase tracking-wider pt-1">
              {item.size && <span>Size: {item.size}</span>}
              {item.color && <span>Color: {item.color}</span>}
            </div>
          )}
        </div>
      </div>

      {/* Quantity Stepper & Price Subtotal */}
      <div className="flex items-center justify-between sm:justify-end w-full sm:w-auto space-x-6">
        {/* Quantity Stepper */}
        <div className="flex items-center border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-800 rounded-sm">
          <button
            onClick={handleDecrement}
            className="p-2 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
            aria-label="Decrease quantity"
          >
            <Minus size={12} />
          </button>
          <span className="px-3 text-xs font-semibold">{item.quantity || 1}</span>
          <button
            onClick={handleIncrement}
            className="p-2 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-700 transition-colors"
            aria-label="Increase quantity"
          >
            <Plus size={12} />
          </button>
        </div>

        {/* Subtotal */}
        <div className="text-right">
          <span className="font-sans font-bold text-sm text-black dark:text-white">
            Rs. {Number((item.price || 0) * (item.quantity || 1)).toLocaleString('en-IN')}
          </span>
        </div>

        {/* Trash Delete */}
        <button
          onClick={handleRemove}
          className="text-neutral-400 hover:text-red-500 transition-colors p-1"
          aria-label="Remove item"
        >
          <Trash2 size={16} />
        </button>
      </div>
    </div>
  );
};

export default CartItem;
