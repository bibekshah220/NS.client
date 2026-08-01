import React, { useState, useEffect } from 'react';
import { X, Plus, Trash2, FolderPlus, Layers, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';

const AdminCategoryModal = ({ isOpen, onClose, onCategoryUpdated }) => {
  const [categories, setCategories] = useState([]);
  const [newCatName, setNewCatName] = useState('');
  const [loading, setLoading] = useState(false);
  const [adding, setAdding] = useState(false);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/categories`, {
        credentials: 'include',
      });
      const data = await res.json();
      if (data.success && data.categories) {
        setCategories(data.categories);
      }
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (isOpen) {
      fetchCategories();
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleAddCategory = async (e) => {
    e.preventDefault();
    if (!newCatName || !newCatName.trim()) {
      return toast.error('Please enter a category name.');
    }

    setAdding(true);
    try {
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/categories`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ name: newCatName.trim() }),
      });
      const data = await res.json();

      if (data.success) {
        toast.success(data.message || 'Category added successfully!');
        setNewCatName('');
        fetchCategories();
        if (onCategoryUpdated) onCategoryUpdated();
      } else {
        toast.error(data.message || 'Failed to add category.');
      }
    } catch (error) {
      toast.error('Network error adding category.');
    } finally {
      setAdding(false);
    }
  };

  const handleDeleteCategory = async (id, name) => {
    if (!window.confirm(`Are you sure you want to delete category "${name}"?`)) return;

    try {
      const res = await fetch(`${import.meta.env.VITE_SERVER_URL}/api/categories/${id}`, {
        method: 'DELETE',
        credentials: 'include',
      });
      const data = await res.json();

      if (data.success) {
        toast.success(data.message || 'Category deleted!');
        fetchCategories();
        if (onCategoryUpdated) onCategoryUpdated();
      } else {
        toast.error(data.message || 'Failed to delete category.');
      }
    } catch (error) {
      toast.error('Network error deleting category.');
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
      <div className="relative w-full max-w-lg bg-white dark:bg-neutral-900 border border-neutral-200 dark:border-neutral-800 p-6 md:p-8 rounded-sm shadow-2xl z-10 text-black dark:text-white space-y-6">
        {/* Header */}
        <div className="flex justify-between items-center border-b border-neutral-200 dark:border-neutral-800 pb-4">
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 rounded-full bg-[#8C5A4C]/10 text-[#8C5A4C] flex items-center justify-center">
              <Layers size={18} />
            </div>
            <div>
              <h2 className="font-serif text-lg font-semibold uppercase tracking-wider">
                Manage Store Categories
              </h2>
              <p className="text-[10px] text-neutral-500 uppercase tracking-widest">
                Create new categories or remove outdated ones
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

        {/* Add New Category Form */}
        <form onSubmit={handleAddCategory} className="space-y-2">
          <label className="text-[10px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400">
            Create New Category
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="e.g. Traditional Wear, Jackets, Accessories..."
              value={newCatName}
              onChange={(e) => setNewCatName(e.target.value)}
              className="flex-1 px-3 py-2.5 bg-[#F9FAFB] dark:bg-neutral-800 border border-neutral-300 dark:border-neutral-700 text-xs rounded-sm focus:outline-none focus:border-black"
            />
            <button
              type="submit"
              disabled={adding}
              className="px-5 py-2.5 bg-black text-white dark:bg-white dark:text-black text-xs font-semibold uppercase tracking-wider hover:opacity-90 transition-opacity flex items-center space-x-1.5 rounded-sm whitespace-nowrap"
            >
              <Plus size={14} />
              <span>{adding ? 'Adding...' : 'Add'}</span>
            </button>
          </div>
        </form>

        {/* Existing Categories List */}
        <div className="space-y-2 border-t border-neutral-200 dark:border-neutral-800 pt-4">
          <div className="flex justify-between items-center text-[10px] font-semibold uppercase tracking-wider text-neutral-600 dark:text-neutral-400 mb-2">
            <span>Active Categories ({categories.length})</span>
            <span>Actions</span>
          </div>

          <div className="max-h-60 overflow-y-auto space-y-1.5 pr-1">
            {categories.map((cat) => (
              <div
                key={cat._id || cat.name}
                className="flex justify-between items-center px-3 py-2 bg-neutral-50 dark:bg-neutral-800/60 border border-neutral-200 dark:border-neutral-800 rounded-sm text-xs"
              >
                <span className="font-medium text-black dark:text-white uppercase tracking-wider">
                  {cat.name}
                </span>

                <button
                  onClick={() => handleDeleteCategory(cat._id, cat.name)}
                  className="p-1 text-neutral-400 hover:text-red-500 transition-colors"
                  title={`Delete ${cat.name} Category`}
                >
                  <Trash2 size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="pt-2 flex justify-end border-t border-neutral-200 dark:border-neutral-800">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 border border-neutral-300 dark:border-neutral-700 text-xs font-semibold uppercase tracking-widest hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors rounded-sm"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminCategoryModal;
