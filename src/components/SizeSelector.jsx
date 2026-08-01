import React from 'react';

const SIZES = ['XS', 'S', 'M', 'L', 'XL'];

const SizeSelector = ({ selectedSize, onSelectSize }) => {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-center text-xs tracking-wider uppercase text-neutral-600 dark:text-neutral-400">
        <span className="font-semibold">Select Size</span>
        <button className="underline hover:text-black dark:hover:text-white transition-colors">
          Size Guide
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {SIZES.map((size) => {
          const isSelected = selectedSize === size;
          return (
            <button
              key={size}
              type="button"
              onClick={() => onSelectSize(size)}
              className={`min-w-[48px] h-10 px-3 text-xs font-semibold uppercase tracking-wider transition-all duration-200 border rounded-sm flex items-center justify-center ${
                isSelected
                  ? 'bg-black text-white border-black dark:bg-white dark:text-black dark:border-white'
                  : 'bg-white text-black border-neutral-300 hover:border-black dark:bg-neutral-900 dark:text-neutral-200 dark:border-neutral-700 dark:hover:border-neutral-400'
              }`}
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default SizeSelector;
