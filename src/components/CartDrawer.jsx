import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { incrementQuantity, decrementQuantity, removeFromCart } from '../app/slices/cartSlice';

const CartDrawer = ({ isOpen, onClose }) => {
  const items = useSelector((state) => state.cart.cart || []);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const totalPrice = items.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);

  const handleIncrement = async (id) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/cart/increment/${id}`, {
        method: 'POST',
        credentials: 'include'
      });
      const data = await res.json();
      if (data.success) {
        dispatch(incrementQuantity(id));
      } else {
        toast.error(data.message || 'Error updating quantity');
      }
    } catch (error) {
      dispatch(incrementQuantity(id));
    }
  };

  const handleDecrement = async (id) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/cart/decrement/${id}`, {
        method: 'POST',
        credentials: 'include'
      });
      const data = await res.json();
      if (data.success) {
        dispatch(decrementQuantity(id));
      } else {
        toast.error(data.message || 'Error updating quantity');
      }
    } catch (error) {
      dispatch(decrementQuantity(id));
    }
  };

  const handleRemove = async (id) => {
    try {
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/cart/remove/${id}`, {
        method: 'DELETE',
        credentials: 'include'
      });
      const data = await res.json();
      if (data.success) {
        dispatch(removeFromCart(id));
        toast.success(data.message || 'Item removed');
      } else {
        toast.error(data.message || 'Error removing item');
      }
    } catch (error) {
      dispatch(removeFromCart(id));
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-[#1A1A1A] border-l border-neutral-200 dark:border-neutral-800 shadow-2xl flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 border-b border-neutral-200 dark:border-neutral-800 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <ShoppingBag size={20} className="text-black dark:text-white" />
              <h2 className="font-serif text-lg tracking-wider text-black dark:text-white uppercase font-semibold">
                Shopping Bag ({items.length})
              </h2>
            </div>
            <button
              onClick={onClose}
              className="p-2 text-neutral-500 hover:text-black dark:hover:text-white transition-colors"
              aria-label="Close cart"
            >
              <X size={20} />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 divide-y divide-neutral-200 dark:divide-neutral-800">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <ShoppingBag size={48} className="text-neutral-300 dark:text-neutral-600 mb-4 stroke-1" />
                <p className="font-serif text-lg text-black dark:text-white mb-1">Your bag is empty</p>
                <p className="text-xs text-neutral-500 mb-6 uppercase tracking-wider">Explore our luxury unisex collection</p>
                <button
                  onClick={() => {
                    onClose();
                    navigate('/products');
                  }}
                  className="px-6 py-3 bg-black text-white dark:bg-white dark:text-black text-xs font-semibold uppercase tracking-widest hover:opacity-90 transition-opacity rounded-sm"
                >
                  Shop Collection
                </button>
              </div>
            ) : (
              items.map((item) => (
                <div key={item.id} className="pt-4 first:pt-0 flex space-x-4 items-center">
                  <div className="w-20 h-24 bg-neutral-100 dark:bg-neutral-800 flex-shrink-0 overflow-hidden border border-neutral-200 dark:border-neutral-700 rounded-sm">
                    <img
                      src={item.image || item.thumbnail || (item.images && item.images[0]) || 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop'}
                      alt={item.title}
                      className="w-full h-full object-cover object-center"
                      onError={(e) => {
                        e.target.onerror = null;
                        e.target.src = 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop';
                      }}
                    />
                  </div>

                  <div className="flex-1 min-w-0 flex flex-col justify-between h-24">
                    <div>
                      <div className="flex justify-between items-start">
                        <h3 className="text-xs font-medium text-black dark:text-white uppercase tracking-wider truncate">
                          {item.title}
                        </h3>
                        <button
                          onClick={() => handleRemove(item.id)}
                          className="text-neutral-400 hover:text-red-500 transition-colors ml-2"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                      <p className="text-xs text-neutral-500 mt-1">Rs. {Number(item.price || 0).toLocaleString('en-IN')}</p>
                    </div>

                    <div className="flex justify-between items-center mt-2">
                      <div className="flex items-center border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900 rounded-sm">
                        <button
                          onClick={() => handleDecrement(item.id)}
                          className="px-2 py-1 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="px-3 text-xs font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => handleIncrement(item.id)}
                          className="px-2 py-1 text-neutral-600 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>

                      <span className="text-xs font-semibold text-black dark:text-white">
                        Rs. {Number((item.price || 0) * (item.quantity || 1)).toLocaleString('en-IN')}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {items.length > 0 && (
            <div className="p-6 border-t border-neutral-200 dark:border-neutral-800 bg-white dark:bg-[#121212] space-y-4">
              <div className="flex justify-between items-center text-xs uppercase tracking-wider text-neutral-500">
                <span>Shipping</span>
                <span className="text-green-600 dark:text-green-400 font-medium">Complimentary</span>
              </div>
              <div className="flex justify-between items-center border-t border-neutral-200 dark:border-neutral-800 pt-3">
                <span className="font-serif text-sm font-semibold uppercase tracking-widest text-black dark:text-white">Subtotal</span>
                <span className="font-serif text-base font-bold text-black dark:text-white">Rs. {Number(totalPrice).toLocaleString('en-IN')}</span>
              </div>

              <div className="space-y-2 pt-2">
                <button
                  onClick={() => {
                    onClose();
                    navigate('/cart');
                  }}
                  className="w-full py-3.5 bg-black text-white dark:bg-white dark:text-black text-xs font-semibold uppercase tracking-widest flex items-center justify-center space-x-2 hover:opacity-90 transition-opacity rounded-sm"
                >
                  <span>View Full Bag & Checkout</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;
