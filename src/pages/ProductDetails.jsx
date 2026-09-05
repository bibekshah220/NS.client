import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart } from '../app/slices/cartSlice';
import SizeSelector from '../components/SizeSelector';
import ProductSkeleton from '../components/ProductSkeleton';
import { MOCK_FASHION_PRODUCTS } from '../data/productsData';
import { Check, ShoppingBag, Truck, RotateCcw, ShieldCheck, ChevronDown, ChevronUp } from 'lucide-react';

const ProductDetails = ({ onOpenCart }) => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState('');
  const [selectedSize, setSelectedSize] = useState('M');
  const [selectedColor, setSelectedColor] = useState('Off-White');
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);
  const [addedSuccess, setAddedSuccess] = useState(false);

  // Accordion toggle states
  const [openAccordion, setOpenAccordion] = useState('details');

  const user = useSelector((state) => state.auth.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const COLORS = [
    { name: 'Off-White', hex: '#FFFFFF', border: true },
    { name: 'Charcoal', hex: '#2A2A2A' },
    { name: 'Terracotta', hex: '#8C5A4C' },
  ];

  const fetchProduct = async () => {
    try {
      setLoading(true);

      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/products/${id}`, {
        credentials: 'include',
      });
      const data = await res.json();

      if (data.success && data.product) {
        setProduct(data.product);
        setSelectedImage(data.product.thumbnail || data.product.images?.[0] || '');
      } else {
        const mockItem = MOCK_FASHION_PRODUCTS.find((p) => String(p.id) === String(id));
        if (mockItem) {
          setProduct(mockItem);
          setSelectedImage(mockItem.thumbnail || mockItem.images?.[0] || '');
        }
      }
    } catch (error) {
      const mockItem = MOCK_FASHION_PRODUCTS.find((p) => String(p.id) === String(id));
      if (mockItem) {
        setProduct(mockItem);
        setSelectedImage(mockItem.thumbnail || mockItem.images?.[0] || '');
      }
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProduct();
    window.scrollTo(0, 0);
  }, [id]);

  const handleAddToCart = async () => {
    if (!user) {
      toast.error('Please log in to add items to your bag.');
      return navigate('/login');
    }

    setIsAdding(true);

    const payload = {
      id: product._id || product.id,
      title: product.title,
      description: product.description,
      image: selectedImage || product.thumbnail,
      price: product.price,
      category: product.category,
      size: selectedSize,
      color: selectedColor,
      quantity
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
        setAddedSuccess(true);
        toast.success(data.message || `${product.title} added to bag`);
        if (onOpenCart) onOpenCart();
        setTimeout(() => setAddedSuccess(false), 2500);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      dispatch(addToCart(payload));
      setAddedSuccess(true);
      if (onOpenCart) onOpenCart();
      setTimeout(() => setAddedSuccess(false), 2500);
    } finally {
      setIsAdding(false);
    }
  };

  if (loading) {
    return (
      <div className="container mx-auto px-6 py-20 min-h-screen bg-white dark:bg-[#121212]">
        <div className="grid md:grid-cols-2 gap-12">
          <ProductSkeleton />
          <div className="space-y-4">
            <div className="h-8 w-2/3 skeleton-shimmer" />
            <div className="h-6 w-1/4 skeleton-shimmer" />
            <div className="h-20 w-full skeleton-shimmer" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-[#121212]">
        <div className="text-center space-y-4">
          <h2 className="font-serif text-2xl text-black dark:text-white">Item Not Found</h2>
          <Link to="/products" className="inline-block px-6 py-3 bg-black text-white dark:bg-white dark:text-black text-xs uppercase font-semibold">
            Return to Collection
          </Link>
        </div>
      </div>
    );
  }

  const galleryImages = product.images && product.images.length > 0 ? product.images : [product.thumbnail];

  return (
    <section className="min-h-screen bg-white dark:bg-[#121212] py-12 transition-colors">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        
        {/* Breadcrumbs */}
        <nav className="flex items-center space-x-2 text-xs uppercase tracking-widest text-neutral-500 mb-8">
          <Link to="/" className="hover:text-black dark:hover:text-white">Home</Link>
          <span>/</span>
          <Link to="/products" className="hover:text-black dark:hover:text-white">{product.category}</Link>
          <span>/</span>
          <span className="text-black dark:text-white font-semibold truncate">{product.title}</span>
        </nav>

        {/* Editorial 2-Column Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Column: Image Gallery & Thumbnail Rail */}
          <div className="lg:col-span-7 flex flex-col-reverse md:flex-row gap-4">
            {/* Thumbnail Rail */}
            {galleryImages.length > 1 && (
              <div className="flex md:flex-col gap-3 overflow-x-auto md:overflow-y-auto">
                {galleryImages.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setSelectedImage(imgUrl)}
                    className={`w-16 h-20 flex-shrink-0 bg-neutral-100 dark:bg-neutral-800 border overflow-hidden transition-all ${
                      selectedImage === imgUrl 
                        ? 'border-black dark:border-white ring-1 ring-black dark:ring-white' 
                        : 'border-neutral-200 dark:border-neutral-800 opacity-70 hover:opacity-100'
                    }`}
                  >
                    <img src={imgUrl} alt="Thumbnail" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Main Stage Image */}
            <div className="flex-1 aspect-[3/4] bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-800 overflow-hidden relative">
              <img
                src={selectedImage}
                alt={product.title}
                className="w-full h-full object-cover object-center"
              />
            </div>
          </div>

          {/* Right Column: Sticky Purchase Details Panel */}
          <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-28">
            <div className="space-y-2 border-b border-neutral-200 dark:border-neutral-800 pb-6">
              <p className="text-xs font-semibold uppercase tracking-mega text-[#8C5A4C]">
                {product.category}
              </p>
              <h1 className="font-serif text-3xl font-semibold text-black dark:text-white">
                {product.title}
              </h1>
              <p className="font-sans text-xl font-medium text-black dark:text-white">
                Rs. {Number(product.price || 0).toLocaleString('en-IN')}
              </p>
            </div>

            {/* Color Swatches */}
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                Color: {selectedColor}
              </span>
              <div className="flex space-x-3">
                {COLORS.map((c) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`w-8 h-8 rounded-full border-2 transition-all flex items-center justify-center ${
                      selectedColor === c.name ? 'border-black dark:border-white scale-110' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: c.hex }}
                    title={c.name}
                  >
                    {c.border && <span className="w-full h-full rounded-full border border-neutral-300" />}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector Pills */}
            <SizeSelector selectedSize={selectedSize} onSelectSize={setSelectedSize} />

            {/* Quantity Stepper */}
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">Quantity</span>
              <div className="flex items-center w-32 border border-neutral-300 dark:border-neutral-700 bg-white dark:bg-neutral-900">
                <button
                  type="button"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-10 h-10 flex items-center justify-center text-sm font-bold hover:bg-neutral-100 dark:hover:bg-neutral-800"
                >
                  -
                </button>
                <span className="flex-1 text-center text-xs font-semibold">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-10 h-10 flex items-center justify-center text-sm font-bold hover:bg-neutral-100 dark:hover:bg-neutral-800"
                >
                  +
                </button>
              </div>
            </div>

            {/* Morphing Add To Cart Button */}
            <button
              onClick={handleAddToCart}
              disabled={isAdding}
              className={`w-full py-4 text-xs font-semibold uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2 rounded-sm ${
                addedSuccess
                  ? 'bg-green-700 text-white'
                  : 'bg-black text-white dark:bg-white dark:text-black hover:opacity-90'
              }`}
            >
              {isAdding ? (
                <span>ADDING TO BAG...</span>
              ) : addedSuccess ? (
                <>
                  <Check size={16} />
                  <span>ADDED TO BAG</span>
                </>
              ) : (
                <>
                  <ShoppingBag size={16} />
                  <span>ADD TO BAG — Rs. {Number((product.price || 0) * quantity).toLocaleString('en-IN')}</span>
                </>
              )}
            </button>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-2 border-t border-b border-neutral-200 dark:border-neutral-800 py-4 text-center text-[10px] uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
              <div className="flex flex-col items-center space-y-1">
                <Truck size={16} />
                <span>Free Express Shipping</span>
              </div>
              <div className="flex flex-col items-center space-y-1">
                <RotateCcw size={16} />
                <span>30-Day Returns</span>
              </div>
              <div className="flex flex-col items-center space-y-1">
                <ShieldCheck size={16} />
                <span>Encrypted Checkout</span>
              </div>
            </div>

            {/* Accordion Info */}
            <div className="space-y-3 pt-2 text-xs divide-y divide-neutral-200 dark:divide-neutral-800">
              {/* Material & Details */}
              <div className="pt-3">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'details' ? '' : 'details')}
                  className="w-full flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-black dark:text-white"
                >
                  <span>Materials & Care</span>
                  {openAccordion === 'details' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openAccordion === 'details' && (
                  <p className="mt-3 text-neutral-600 dark:text-neutral-400 leading-relaxed font-light">
                    {product.description} Crafted with premium sustainable materials designed for long-lasting wear. Dry clean or cold machine wash gentle cycle.
                  </p>
                )}
              </div>

              {/* Shipping & Returns */}
              <div className="pt-3">
                <button
                  onClick={() => setOpenAccordion(openAccordion === 'shipping' ? '' : 'shipping')}
                  className="w-full flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-black dark:text-white"
                >
                  <span>Shipping & Returns</span>
                  {openAccordion === 'shipping' ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                {openAccordion === 'shipping' && (
                  <p className="mt-3 text-neutral-600 dark:text-neutral-400 leading-relaxed font-light">
                    Complimentary standard shipping on all orders. Returns are accepted within 30 days of delivery in original unwashed condition.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
