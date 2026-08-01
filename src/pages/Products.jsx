import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Product from '../components/Product';
import ProductSkeleton from '../components/ProductSkeleton';
import AdminProductModal from '../components/AdminProductModal';
import AdminCategoryModal from '../components/AdminCategoryModal';
import { Plus, Upload, Trash2, PackageOpen, Layers } from 'lucide-react';
import toast from 'react-hot-toast';

const Products = ({ onOpenCart }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'All';
  const genderParam = searchParams.get('gender');
  const searchParam = searchParams.get('search');

  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState(['All', 'Outerwear', 'T-Shirts', 'Shirts', 'Bottoms', 'Shoes', 'Bags', 'Sunglasses', 'Beauty']);
  const [activeCategory, setActiveCategory] = useState(categoryParam);
  const [loading, setLoading] = useState(true);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);
  const [isCategoryModalOpen, setIsCategoryModalOpen] = useState(false);

  const fetchCategories = async () => {
    try {
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/categories`, { credentials: 'include' });
      const data = await res.json();
      if (data.success && data.categories) {
        const names = ['All', ...data.categories.map((c) => c.name)];
        setCategories(names);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const fetchProducts = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/products`, {
        credentials: 'include',
      });
      const data = await res.json();

      if (data.success && data.products) {
        setProducts(data.products);
        applyFilters(data.products, activeCategory, genderParam, searchParam);
      } else {
        setProducts([]);
        applyFilters([], activeCategory, genderParam, searchParam);
      }
    } catch (error) {
      setProducts([]);
      applyFilters([], activeCategory, genderParam, searchParam);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = (itemList, category, gender, search) => {
    let result = [...itemList];

    // Filter by Category
    if (category && category !== 'All') {
      result = result.filter(
        (item) => item.category?.toLowerCase() === category.toLowerCase()
      );
    }

    // Filter by Gender / Target
    if (gender) {
      result = result.filter(
        (item) =>
          !item.gender ||
          item.gender === 'unisex' ||
          item.gender === gender ||
          (gender === 'mens-clothing' && item.target === 'boys') ||
          (gender === 'womens-clothing' && item.target === 'girls')
      );
    }

    // Filter by Search Query
    if (search) {
      const q = search.toLowerCase();
      result = result.filter(
        (item) =>
          item.title?.toLowerCase().includes(q) ||
          item.description?.toLowerCase().includes(q) ||
          item.category?.toLowerCase().includes(q)
      );
    }

    setFilteredProducts(result);
  };

  const handleCategoryClick = (cat) => {
    setActiveCategory(cat);
    searchParams.set('category', cat);
    setSearchParams(searchParams);
    applyFilters(products, cat, genderParam, searchParam);
  };

  const handleProductCreated = (newProduct) => {
    const updated = [newProduct, ...products];
    setProducts(updated);
    applyFilters(updated, activeCategory, genderParam, searchParam);
  };

  const handleProductDeleted = (deletedId) => {
    const updated = products.filter((p) => String(p._id || p.id) !== String(deletedId));
    setProducts(updated);
    applyFilters(updated, activeCategory, genderParam, searchParam);
  };

  const handleClearAllProducts = async () => {
    if (!window.confirm('Are you sure you want to remove ALL products from the database?')) return;
    try {
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/products/all/clear`, {
        method: 'DELETE',
        credentials: 'include',
      });
      const data = await res.json();
      if (data.success) {
        toast.success('All dummy products cleared!');
        setProducts([]);
        setFilteredProducts([]);
      }
    } catch (error) {
      toast.error('Failed to clear products');
    }
  };

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  useEffect(() => {
    setActiveCategory(categoryParam);
    applyFilters(products, categoryParam, genderParam, searchParam);
  }, [categoryParam, genderParam, searchParam]);

  return (
    <section className="min-h-screen w-full py-12 bg-white dark:bg-[#121212] transition-colors">
      <div className="container mx-auto px-6 md:px-12">
        
        {/* Section Header & Admin Action Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6 border-b border-neutral-200 dark:border-neutral-800 pb-8">
          <div className="max-w-xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-mega text-[#8C5A4C]">
              {genderParam ? `${genderParam.replace('-', ' ')} Division` : 'Storefront Catalog'}
            </p>
            <h2 className="font-serif text-3xl md:text-4xl font-normal text-black dark:text-white">
              {searchParam ? `Search Results for "${searchParam}"` : 'Merchandise Collection'}
            </h2>
            <p className="text-xs md:text-sm text-neutral-500 font-light">
              Storefront catalog — upload custom products directly to Cloudinary & DB.
            </p>
          </div>

          {/* Admin Actions */}
          <div className="flex flex-wrap items-center gap-3">
            {products.length > 0 && (
              <button
                onClick={handleClearAllProducts}
                className="inline-flex items-center space-x-2 px-4 py-3 border border-red-300 dark:border-red-800 text-red-600 dark:text-red-400 text-xs font-semibold uppercase tracking-wider hover:bg-red-50 dark:hover:bg-red-950/30 transition-colors rounded-sm"
                title="Clear all products in DB"
              >
                <Trash2 size={15} />
                <span>Clear DB</span>
              </button>
            )}

            <button
              onClick={() => setIsCategoryModalOpen(true)}
              className="inline-flex items-center space-x-2 px-4 py-3 border border-neutral-300 dark:border-neutral-700 text-black dark:text-white text-xs font-semibold uppercase tracking-wider hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors rounded-sm shadow-sm"
            >
              <Layers size={15} />
              <span>Admin: Categories</span>
            </button>

            <button
              onClick={() => setIsAdminModalOpen(true)}
              className="inline-flex items-center space-x-2 px-5 py-3 bg-black text-white dark:bg-white dark:text-black text-xs font-semibold uppercase tracking-widest hover:opacity-90 transition-opacity rounded-sm shadow-md"
            >
              <Plus size={16} />
              <span>Admin: Upload Product</span>
            </button>
          </div>
        </div>

        {/* Dynamic Category Filter Pills */}
        <div className="flex justify-center items-center gap-3 overflow-x-auto pb-6 mb-8 border-b border-neutral-200 dark:border-neutral-800">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategoryClick(cat)}
              className={`px-5 py-2 text-xs font-semibold uppercase tracking-widest transition-all rounded-sm whitespace-nowrap ${
                activeCategory.toLowerCase() === cat.toLowerCase()
                  ? 'bg-black text-white dark:bg-white dark:text-black'
                  : 'bg-white text-neutral-700 border border-neutral-300 hover:border-black dark:bg-neutral-900 dark:text-neutral-300 dark:border-neutral-800 dark:hover:border-neutral-500'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Skeleton Grid when Loading */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {Array.from({ length: 8 }).map((_, idx) => (
              <ProductSkeleton key={idx} />
            ))}
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-24 space-y-6 max-w-md mx-auto">
            <div className="w-16 h-16 rounded-full bg-neutral-100 dark:bg-neutral-800 flex items-center justify-center mx-auto text-neutral-400">
              <PackageOpen size={32} />
            </div>
            <div className="space-y-2">
              <h3 className="font-serif text-2xl font-semibold text-black dark:text-white">Catalog is Blank</h3>
              <p className="text-xs text-neutral-500 font-light uppercase tracking-wider">
                No dummy images or products. Admin can upload custom products using Cloudinary file upload.
              </p>
            </div>
            <button
              onClick={() => setIsAdminModalOpen(true)}
              className="inline-flex items-center space-x-2 px-8 py-4 bg-black text-white dark:bg-white dark:text-black text-xs font-semibold uppercase tracking-widest hover:opacity-90 transition-opacity rounded-sm shadow-lg"
            >
              <Plus size={16} />
              <span>Upload First Product</span>
            </button>
          </div>
        ) : (
          /* Product Grid */
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
            {filteredProducts.map((product) => (
              <Product 
                key={product._id || product.id} 
                product={product} 
                onOpenCart={onOpenCart} 
                onDeleteProduct={handleProductDeleted}
              />
            ))}
          </div>
        )}
      </div>

      {/* Admin Upload Product Modal */}
      <AdminProductModal
        isOpen={isAdminModalOpen}
        onClose={() => setIsAdminModalOpen(false)}
        onProductCreated={handleProductCreated}
      />

      {/* Admin Category Controls Modal */}
      <AdminCategoryModal
        isOpen={isCategoryModalOpen}
        onClose={() => setIsCategoryModalOpen(false)}
        onCategoryUpdated={fetchCategories}
      />
    </section>
  );
};

export default Products;
