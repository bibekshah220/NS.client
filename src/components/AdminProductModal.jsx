import React, { useState } from 'react';
import { X, Upload, Plus, Image as ImageIcon, CheckCircle, CloudUpload } from 'lucide-react';
import toast from 'react-hot-toast';

const CATEGORIES = [
  'Outerwear',
  'T-Shirts',
  'Shirts',
  'Bottoms',
  'Shoes',
  'Bags',
  'Sunglasses',
  'Beauty',
];

const AdminProductModal = ({ isOpen, onClose, onProductCreated }) => {
  const [formData, setFormData] = useState({
    title: '',
    price: '',
    category: 'Outerwear',
    gender: 'unisex',
    description: '',
    thumbnail: '',
    secondaryImage: '',
  });

  const [primaryPreview, setPrimaryPreview] = useState('');
  const [secondaryPreview, setSecondaryPreview] = useState('');
  const [uploadingImage, setUploadingImage] = useState(false);
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Convert File to Base64 and upload to Cloudinary
  const handleFileUpload = async (e, field) => {
    const file = e.target.files[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      return toast.error('Please select a valid image file (PNG, JPG, WEBP).');
    }

    setUploadingImage(true);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onloadend = async () => {
      const base64Data = reader.result;

      if (field === 'thumbnail') {
        setPrimaryPreview(base64Data);
      } else {
        setSecondaryPreview(base64Data);
      }

      try {
        const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/products/upload-image`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ image: base64Data }),
        });

        const data = await res.json();

        if (data.success && data.url) {
          setFormData((prev) => ({
            ...prev,
            [field]: data.url,
          }));
          toast.success(`${field === 'thumbnail' ? 'Primary' : 'Secondary'} image uploaded to Cloudinary!`);
        } else {
          setFormData((prev) => ({
            ...prev,
            [field]: base64Data,
          }));
        }
      } catch (error) {
        setFormData((prev) => ({
          ...prev,
          [field]: base64Data,
        }));
      } finally {
        setUploadingImage(false);
      }
    };
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.title || !formData.price || !formData.thumbnail) {
      return toast.error('Please fill in title, price, and select/upload a primary image.');
    }

    setLoading(true);

    try {
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/products`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(formData),
      });

      const data = await res.json();

      if (data.success) {
        toast.success(data.message || 'Product saved to database successfully!');
        setFormData({
          title: '',
          price: '',
          category: 'Outerwear',
          gender: 'unisex',
          description: '',
          thumbnail: '',
          secondaryImage: '',
        });
        setPrimaryPreview('');
        setSecondaryPreview('');
        if (onProductCreated) onProductCreated(data.product);
        onClose();
      } else {
        toast.error(data.message || 'Failed to upload product.');
      }
    } catch (error) {
      toast.error('Network error uploading product.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity"
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-xl bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-6 md:p-8 rounded-sm shadow-2xl z-10 text-black dark:text-white space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-neutral-200 dark:border-neutral-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-[#8C5A4C]/10 text-[#8C5A4C] flex items-center justify-center">
              <CloudUpload size={18} />
            </div>
            <div>
              <h2 className="font-serif text-lg font-semibold uppercase tracking-wider">
                Upload Merchandise to Cloudinary
              </h2>
              <p className="text-[10px] text-neutral-500 uppercase tracking-widest">
                Select local image files to host on Cloudinary & DB
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-neutral-400 hover:text-black dark:hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title & Price */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 space-y-1">
              <label className="text-[10px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                Product Title *
              </label>
              <input
                type="text"
                name="title"
                required
                placeholder="e.g. Tailored Wool Double Blazer"
                value={formData.title}
                onChange={handleChange}
                className="w-full px-3 py-2.5 bg-[#F9FAFB] dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-xs rounded-sm focus:outline-none focus:border-black"
              />
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                Price (Rs. NPR) *
              </label>
              <input
                type="number"
                name="price"
                step="1"
                required
                placeholder="2500"
                value={formData.price}
                onChange={handleChange}
                className="w-full px-3 py-2.5 bg-[#F9FAFB] dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-xs rounded-sm focus:outline-none focus:border-black"
              />
            </div>
          </div>

          {/* Category & Gender */}
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                Category *
              </label>
              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                className="w-full px-3 py-2.5 bg-[#F9FAFB] dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-xs rounded-sm focus:outline-none focus:border-black"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
                Division / Gender
              </label>
              <select
                name="gender"
                value={formData.gender}
                onChange={handleChange}
                className="w-full px-3 py-2.5 bg-[#F9FAFB] dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-xs rounded-sm focus:outline-none focus:border-black"
              >
                <option value="unisex">Unisex</option>
                <option value="mens-clothing">Men's / Boys</option>
                <option value="womens-clothing">Women's / Girls</option>
              </select>
            </div>
          </div>

          {/* Primary Cloudinary Image Upload */}
          <div className="space-y-2 border-t border-neutral-200 dark:border-neutral-800 pt-3">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 flex items-center justify-between">
              <span>Primary Product Image * (File Upload or URL)</span>
              {formData.thumbnail && <span className="text-green-600 flex items-center gap-1"><CheckCircle size={12}/> Ready</span>}
            </label>
            
            <div className="flex items-center gap-3">
              <label className="cursor-pointer inline-flex items-center space-x-2 px-4 py-2.5 bg-neutral-900 text-white dark:bg-white dark:text-black text-xs font-semibold uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity">
                <Upload size={14} />
                <span>Choose Image File</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, 'thumbnail')}
                  className="hidden"
                />
              </label>
              <span className="text-xs text-neutral-400 uppercase tracking-widest">OR</span>
              <input
                type="url"
                name="thumbnail"
                placeholder="Paste Image URL"
                value={formData.thumbnail}
                onChange={handleChange}
                className="flex-1 px-3 py-2.5 bg-[#F9FAFB] dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-xs rounded-sm focus:outline-none focus:border-black"
              />
            </div>

            {(primaryPreview || formData.thumbnail) && (
              <div className="mt-2 w-20 h-24 border border-neutral-300 dark:border-neutral-700 overflow-hidden rounded-sm relative">
                <img
                  src={primaryPreview || formData.thumbnail}
                  alt="Primary Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Secondary Hover Image Upload */}
          <div className="space-y-2">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 flex items-center justify-between">
              <span>Secondary Hover Image (Optional)</span>
              {formData.secondaryImage && <span className="text-green-600 flex items-center gap-1"><CheckCircle size={12}/> Ready</span>}
            </label>

            <div className="flex items-center gap-3">
              <label className="cursor-pointer inline-flex items-center space-x-2 px-4 py-2.5 bg-neutral-100 text-black dark:bg-neutral-800 dark:text-white border border-neutral-300 dark:border-neutral-700 text-xs font-semibold uppercase tracking-wider rounded-sm hover:opacity-90 transition-opacity">
                <Upload size={14} />
                <span>Choose Secondary File</span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, 'secondaryImage')}
                  className="hidden"
                />
              </label>
              <span className="text-xs text-neutral-400 uppercase tracking-widest">OR</span>
              <input
                type="url"
                name="secondaryImage"
                placeholder="Paste Secondary URL"
                value={formData.secondaryImage}
                onChange={handleChange}
                className="flex-1 px-3 py-2.5 bg-[#F9FAFB] dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-xs rounded-sm focus:outline-none focus:border-black"
              />
            </div>

            {(secondaryPreview || formData.secondaryImage) && (
              <div className="mt-2 w-20 h-24 border border-neutral-300 dark:border-neutral-700 overflow-hidden rounded-sm relative">
                <img
                  src={secondaryPreview || formData.secondaryImage}
                  alt="Secondary Preview"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
          </div>

          {/* Description */}
          <div className="space-y-1 border-t border-neutral-200 dark:border-neutral-800 pt-3">
            <label className="text-[10px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
              Product Description
            </label>
            <textarea
              name="description"
              rows="2"
              placeholder="Enter materials, sizing details, and features..."
              value={formData.description}
              onChange={handleChange}
              className="w-full px-3 py-2.5 bg-[#F9FAFB] dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-xs rounded-sm focus:outline-none focus:border-black"
            />
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex justify-end space-x-3 border-t border-neutral-200 dark:border-neutral-800">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-3 border border-neutral-300 dark:border-neutral-700 text-xs font-semibold uppercase tracking-widest hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors rounded-sm"
            >
              Cancel
            </button>

            <button
              type="submit"
              disabled={loading || uploadingImage}
              className="px-6 py-3 bg-black text-white dark:bg-white dark:text-black text-xs font-semibold uppercase tracking-widest hover:opacity-90 transition-opacity flex items-center space-x-2 rounded-sm"
            >
              <Plus size={16} />
              <span>{loading ? 'SAVING TO DB...' : uploadingImage ? 'UPLOADING IMAGE...' : 'POST PRODUCT TO STORE'}</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminProductModal;
