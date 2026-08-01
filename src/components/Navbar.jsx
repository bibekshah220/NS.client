import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link, useNavigate } from 'react-router-dom';
import { setUser } from '../app/slices/authSlice';
import toast from 'react-hot-toast';
import { 
  ShoppingBag, 
  Search, 
  User, 
  LogOut, 
  Sun, 
  Moon, 
  Menu, 
  X 
} from 'lucide-react';
import api from '../helpers/api';

const Navbar = ({ isDarkMode, setIsDarkMode, onOpenCart }) => {
  const user = useSelector((state) => state.auth.user);
  const cartItems = useSelector((state) => state.cart.cart || []);
  const cartCount = cartItems.reduce((acc, item) => acc + (item.quantity || 1), 0);

  const [isOpen, setIsOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const handleLogout = async () => {
    try {
      const data = await api.post('/api/auth/logout');
      if (data.success) {
        dispatch(setUser(null));
        toast.success(data.message || 'Logged out successfully');
        navigate('/login');
      }
    } catch (error) {
      toast.error('Logout failed. Please try again.');
    }
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`);
      setSearchOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 dark:bg-[#121212]/95 backdrop-blur-md border-b border-neutral-200 dark:border-neutral-800 transition-colors">
      <div className="container mx-auto px-4 md:px-8 h-20 flex items-center justify-between">
        
        {/* Left Nav links - Desktop */}
        <nav className="hidden lg:flex items-center space-x-6 text-xs font-semibold uppercase tracking-widest text-[#111111] dark:text-[#FFFFFF]">
          <Link to="/products?gender=mens-clothing" className="hover:opacity-60 transition-opacity">Men</Link>
          <Link to="/products?gender=womens-clothing" className="hover:opacity-60 transition-opacity">Women</Link>
          <Link to="/products?category=T-Shirts" className="hover:opacity-60 transition-opacity">T-Shirts</Link>
          <Link to="/products?category=Shirts" className="hover:opacity-60 transition-opacity">Shirts</Link>
          <Link to="/products?category=Shoes" className="hover:opacity-60 transition-opacity">Shoes</Link>
          <Link to="/products?category=Bags" className="hover:opacity-60 transition-opacity">Bags</Link>
          <Link to="/products?category=Sunglasses" className="hover:opacity-60 transition-opacity">Sunglasses</Link>
        </nav>

        {/* Mobile menu trigger */}
        <button 
          className="lg:hidden p-2 text-[#111111] dark:text-[#FFFFFF]"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

        {/* Brand Logo - Centered */}
        <Link 
          to="/" 
          className="font-serif text-xl md:text-2xl font-semibold tracking-wider text-[#111111] dark:text-[#FFFFFF] uppercase"
        >
          N.S FASHION
        </Link>

        {/* Right Action Icons */}
        <div className="flex items-center space-x-4 md:space-x-6">
          
          {/* Expandable Search Input */}
          <div className="relative flex items-center">
            {searchOpen ? (
              <form onSubmit={handleSearchSubmit} className="flex items-center">
                <input
                  type="text"
                  placeholder="Search shoes, bags..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  autoFocus
                  className="w-36 md:w-56 px-3 py-1 text-xs bg-[#F8F9FA] dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-700 text-[#111111] dark:text-white rounded-sm focus:outline-none"
                />
                <button 
                  type="button" 
                  onClick={() => setSearchOpen(false)}
                  className="p-1 ml-1 text-neutral-500 hover:text-black dark:hover:text-white"
                >
                  <X size={16} />
                </button>
              </form>
            ) : (
              <button 
                onClick={() => setSearchOpen(true)}
                className="p-1.5 text-[#111111] dark:text-[#FFFFFF] hover:opacity-60 transition-opacity"
                aria-label="Search"
              >
                <Search size={20} />
              </button>
            )}
          </div>

          {/* User Account / Auth */}
          {user ? (
            <div className="flex items-center space-x-3">
              <span className="hidden lg:inline text-xs font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-300">
                Hi, {user.name?.split(' ')[0] || 'Member'}
              </span>
              <button 
                onClick={handleLogout} 
                className="p-1.5 text-neutral-600 hover:text-red-600 dark:text-neutral-300 dark:hover:text-red-400 transition-colors"
                title="Sign Out"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link 
              to="/login" 
              className="p-1.5 text-[#111111] dark:text-[#FFFFFF] hover:opacity-60 transition-opacity"
              aria-label="Account"
            >
              <User size={20} />
            </Link>
          )}

          {/* Dark mode toggle */}
          <button 
            onClick={() => setIsDarkMode(!isDarkMode)} 
            className="p-1.5 text-[#111111] dark:text-[#FFFFFF] hover:opacity-60 transition-opacity"
            aria-label="Toggle theme"
          >
            {isDarkMode ? <Sun size={20} /> : <Moon size={20} />}
          </button>

          {/* Cart Bag Icon with Badge */}
          <button 
            onClick={onOpenCart} 
            className="p-1.5 text-[#111111] dark:text-[#FFFFFF] relative hover:opacity-60 transition-opacity"
            aria-label="Cart Bag"
          >
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-[#8C5A4C] text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {isOpen && (
        <div className="lg:hidden bg-white dark:bg-[#1A1A1A] border-b border-neutral-200 dark:border-neutral-800 px-6 py-6 space-y-4">
          <nav className="flex flex-col space-y-4 text-sm font-semibold uppercase tracking-widest text-[#111111] dark:text-[#FFFFFF]">
            <Link to="/products" onClick={() => setIsOpen(false)}>All Collections</Link>
            <Link to="/products?gender=mens-clothing" onClick={() => setIsOpen(false)}>Men's & Boys</Link>
            <Link to="/products?gender=womens-clothing" onClick={() => setIsOpen(false)}>Women's & Girls</Link>
            <Link to="/products?category=T-Shirts" onClick={() => setIsOpen(false)}>T-Shirts</Link>
            <Link to="/products?category=Shirts" onClick={() => setIsOpen(false)}>Shirts</Link>
            <Link to="/products?category=Shoes" onClick={() => setIsOpen(false)}>Shoes</Link>
            <Link to="/products?category=Bags" onClick={() => setIsOpen(false)}>Bags</Link>
            <Link to="/products?category=Sunglasses" onClick={() => setIsOpen(false)}>Sunglasses</Link>
            {user ? (
              <>
                <Link to="/cart" onClick={() => setIsOpen(false)}>My Bag ({cartCount})</Link>
                <button onClick={handleLogout} className="text-left text-red-600">Sign Out</button>
              </>
            ) : (
              <Link to="/login" onClick={() => setIsOpen(false)}>Sign In / Register</Link>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;
