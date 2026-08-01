import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check } from 'lucide-react';
import toast from 'react-hot-toast';

const Footer = () => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      toast.success('Thank you for subscribing to N.S FASHION updates.');
      setEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-white text-[#111111] dark:bg-[#1A1A1A] dark:text-[#FFFFFF] pt-16 pb-12 border-t border-neutral-200 dark:border-neutral-800 transition-colors">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-xs">
          
          {/* Column 1: Brand Story */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg tracking-wider font-semibold uppercase">
              N.S FASHION
            </h3>
            <p className="text-neutral-600 dark:text-neutral-400 leading-relaxed font-light">
              Refined unisex tailored clothing for modern living. Crafted with sustainable fabrics, architectural silhouettes, and effortless elegance.
            </p>
          </div>

          {/* Column 2: Customer Care */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm tracking-widest font-semibold uppercase text-neutral-800 dark:text-neutral-200">
              Customer Care
            </h4>
            <ul className="space-y-2.5 text-neutral-600 dark:text-neutral-400">
              <li><Link to="/products" className="hover:text-black dark:hover:text-white transition-colors">Client Services</Link></li>
              <li><Link to="/cart" className="hover:text-black dark:hover:text-white transition-colors">Shipping & Express Delivery</Link></li>
              <li><Link to="/products" className="hover:text-black dark:hover:text-white transition-colors">Returns & Exchange Policy</Link></li>
              <li><a href="#" className="hover:text-black dark:hover:text-white transition-colors">Care Instructions & Repair</a></li>
            </ul>
          </div>

          {/* Column 3: Quick Navigation */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm tracking-widest font-semibold uppercase text-neutral-800 dark:text-neutral-200">
              Collections
            </h4>
            <ul className="space-y-2.5 text-neutral-600 dark:text-neutral-400">
              <li><Link to="/products?category=mens-clothing" className="hover:text-black dark:hover:text-white transition-colors">Men's Tailoring</Link></li>
              <li><Link to="/products?category=womens-clothing" className="hover:text-black dark:hover:text-white transition-colors">Women's Collection</Link></li>
              <li><Link to="/products" className="hover:text-black dark:hover:text-white transition-colors">Unisex Knitwear</Link></li>
              <li><Link to="/products?tag=new" className="hover:text-black dark:hover:text-white transition-colors">New Season Arrivals</Link></li>
            </ul>
          </div>

          {/* Column 4: Newsletter Subscription */}
          <div className="space-y-4">
            <h4 className="font-serif text-sm tracking-widest font-semibold uppercase text-neutral-800 dark:text-neutral-200">
              Journal & Updates
            </h4>
            <p className="text-neutral-600 dark:text-neutral-400 font-light leading-relaxed">
              Subscribe to receive private collection previews and editorial releases.
            </p>

            <form onSubmit={handleNewsletterSubmit} className="space-y-2">
              <div className="flex">
                <input
                  type="email"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  className="w-full px-3 py-2.5 bg-white dark:bg-neutral-900 border border-[#E5E3DF] dark:border-neutral-700 text-[#1A1A1A] dark:text-white placeholder-neutral-400 dark:placeholder-neutral-500 focus:outline-none focus:border-black dark:focus:border-white text-xs"
                />
                <button
                  type="submit"
                  className="px-4 bg-[#8C5A4C] hover:bg-[#a66c5b] text-white transition-colors flex items-center justify-center"
                  aria-label="Subscribe"
                >
                  {subscribed ? <Check size={16} /> : <ArrowRight size={16} />}
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[#E5E3DF] dark:border-neutral-800 flex flex-col md:flex-row justify-between items-center text-[11px] text-neutral-500 space-y-4 md:space-y-0 uppercase tracking-widest">
          <p>© {new Date().getFullYear()} N.S FASHION ATELIER. All rights reserved.</p>
          <div className="flex space-x-6">
            <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-black dark:hover:text-white transition-colors">Accessibility</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;