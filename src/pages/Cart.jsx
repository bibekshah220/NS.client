import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import CartItem from '../components/CartItem';
import toast from "react-hot-toast";
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowRight, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

const FREE_SHIPPING_THRESHOLD = 200;

const Cart = () => {
  const user = useSelector((state) => state.auth.user);
  const items = useSelector((state) => state.cart.cart || []);
  const totalPrice = items.reduce((total, item) => total + (item.price || 0) * (item.quantity || 1), 0);

  const [loading, setLoading] = useState(false);

  const progressPercentage = Math.min(100, (totalPrice / FREE_SHIPPING_THRESHOLD) * 100);
  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - totalPrice);

  const orderNow = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/cart/checkout`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        credentials: 'include',
        body: JSON.stringify({ items })
      });

      const data = await res.json();
      if (data.success) {
        window.location.href = data.url;
      } else {
        toast.error('Order failed: ' + data.message);
      }
    } catch (error) {
      toast.error('Order failed: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center bg-white dark:bg-[#121212] px-6">
        <div className="text-center max-w-md space-y-4">
          <ShoppingBag size={48} className="mx-auto text-neutral-400 stroke-1" />
          <h2 className="font-serif text-2xl font-semibold text-[#111111] dark:text-[#FFFFFF]">
            Authentication Required
          </h2>
          <p className="text-xs text-neutral-500 uppercase tracking-wider">
            Please sign in to view and checkout your shopping bag.
          </p>
          <Link
            to="/login"
            className="inline-block px-8 py-3.5 bg-[#111111] dark:bg-[#FFFFFF] text-white dark:text-[#111111] text-xs font-semibold uppercase tracking-widest hover:opacity-90 transition-opacity rounded-sm"
          >
            Sign In Now
          </Link>
        </div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-[75vh] flex items-center justify-center bg-white dark:bg-[#121212] px-6 py-16">
        <div className="text-center max-w-md space-y-6">
          <ShoppingBag size={56} className="mx-auto text-neutral-300 dark:text-neutral-700 stroke-1" />
          <div className="space-y-2">
            <h2 className="font-serif text-3xl text-[#111111] dark:text-[#FFFFFF]">
              Your Bag is Empty
            </h2>
            <p className="text-xs text-neutral-500 uppercase tracking-widest">
              Explore our unisex luxury autumn & winter collections
            </p>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center space-x-2 px-8 py-4 bg-[#111111] dark:bg-[#FFFFFF] text-white dark:text-[#111111] text-xs font-semibold uppercase tracking-widest hover:opacity-90 transition-opacity rounded-sm"
          >
            <span>Explore Collection</span>
            <ArrowRight size={14} />
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212] py-12 transition-colors">
      <div className="container mx-auto px-6 md:px-12 max-w-5xl">
        
        {/* Title */}
        <div className="text-center mb-10 space-y-2">
          <h1 className="font-serif text-3xl md:text-4xl text-[#1A1A1A] dark:text-[#F9F8F6]">
            Shopping Bag ({items.length})
          </h1>
          <p className="text-xs text-neutral-500 uppercase tracking-widest">
            Complimentary shipping & 30-day global returns
          </p>
        </div>

        {/* Free Shipping Progress Bar */}
        <div className="bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-4 mb-8 rounded-sm space-y-2 max-w-3xl mx-auto">
          <div className="flex justify-between text-xs uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
            <span>
              {remainingForFreeShipping === 0 ? (
                <strong className="text-green-600 dark:text-green-400">You qualify for Free Shipping in Nepal!</strong>
              ) : (
                `Add Rs. ${Number(remainingForFreeShipping).toLocaleString('en-IN')} more for Free Shipping`
              )}
            </span>
            <span className="font-semibold">{progressPercentage.toFixed(0)}%</span>
          </div>
          <div className="w-full h-1.5 bg-neutral-100 dark:bg-neutral-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-[#8C5A4C] transition-all duration-500"
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Cart Items List */}
          <div className="lg:col-span-7 space-y-4">
            {items.map((item) => (
              <CartItem key={item.id} item={item} />
            ))}
          </div>

          {/* Order Summary Side Panel */}
          <div className="lg:col-span-5 bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-6 rounded-sm space-y-6 sticky top-28">
            <h2 className="font-serif text-xl font-semibold uppercase tracking-wider border-b border-neutral-200 dark:border-neutral-800 pb-4 text-black dark:text-white">
              Order Summary
            </h2>

            <div className="space-y-3 text-xs uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
              <div className="flex justify-between">
                <span>Total Items</span>
                <span className="font-semibold text-black dark:text-white">{items.length}</span>
              </div>
              <div className="flex justify-between">
                <span>Shipping Fee</span>
                <span className="text-green-600 dark:text-green-400 font-semibold">
                  {remainingForFreeShipping === 0 ? 'Complimentary (Free)' : 'Rs. 150'}
                </span>
              </div>
              <div className="flex justify-between border-t border-neutral-200 dark:border-neutral-800 pt-3 text-sm">
                <span className="font-serif font-bold text-black dark:text-white">Total Amount</span>
                <span className="font-serif font-bold text-black dark:text-white">
                  Rs. {Number(totalPrice + (remainingForFreeShipping === 0 ? 0 : 150)).toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <button
              onClick={orderNow}
              disabled={loading}
              className="w-full py-4 bg-[#1A1A1A] dark:bg-[#F9F8F6] text-white dark:text-[#1A1A1A] text-xs font-semibold uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center justify-center space-x-2 rounded-sm"
            >
              {loading ? (
                <span>Processing Order...</span>
              ) : (
                <>
                  <span>Proceed to Checkout</span>
                  <ArrowRight size={16} />
                </>
              )}
            </button>

            {/* Trust Badges */}
            <div className="border-t border-[#E5E3DF] dark:border-neutral-800 pt-4 space-y-3 text-[11px] text-neutral-500 uppercase tracking-wider">
              <div className="flex items-center space-x-2">
                <ShieldCheck size={16} className="text-[#8C5A4C]" />
                <span>256-Bit SSL Encrypted Checkout</span>
              </div>
              <div className="flex items-center space-x-2">
                <Truck size={16} className="text-[#8C5A4C]" />
                <span>Express Worldwide Shipping</span>
              </div>
              <div className="flex items-center space-x-2">
                <RotateCcw size={16} className="text-[#8C5A4C]" />
                <span>Hassle-Free 30-Day Returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;