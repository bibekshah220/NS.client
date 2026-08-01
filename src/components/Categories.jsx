import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const CATEGORY_CARDS = [
  {
    title: 'Outerwear',
    tagline: 'Felted Wool Trench & Overcoats',
    link: '/products?category=Outerwear',
    image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'T-Shirts',
    tagline: 'Heavyweight Cotton Crew & Graphic Tees',
    link: '/products?category=T-Shirts',
    image: 'https://images.unsplash.com/photo-1521572267360-ee0c2909d518?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Shirts',
    tagline: 'Oxford Button-Downs & Silk Resort Shirts',
    link: '/products?category=Shirts',
    image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Bottoms',
    tagline: 'Pleated Chinos & Tailored Trousers',
    link: '/products?category=Bottoms',
    image: 'https://images.unsplash.com/photo-1624378439575-d8705ad7ae80?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Shoes',
    tagline: 'Unisex Footwear & Heritage Runners',
    link: '/products?category=Shoes',
    image: 'https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Bags',
    tagline: 'Structured Totes & Leather Sling Bags',
    link: '/products?category=Bags',
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?q=80&w=800&auto=format&fit=crop',
  },
  {
    title: 'Sunglasses',
    tagline: 'Bio-Acetate Frames & Tinted Lenses',
    link: '/products?category=Sunglasses',
    image: 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?q=80&w=800&auto=format&fit=crop',
  },
];

const Categories = () => {
  return (
    <section className="py-16 bg-white dark:bg-[#121212] transition-colors border-b border-neutral-200 dark:border-neutral-800">
      <div className="container mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 space-y-4 md:space-y-0">
          <div>
            <p className="text-xs font-semibold uppercase tracking-mega text-[#8C5A4C] mb-2">
              Curated Divisions
            </p>
            <h2 className="font-serif text-3xl md:text-5xl font-normal text-black dark:text-white">
              Shop By Category
            </h2>
          </div>
          <Link
            to="/products"
            className="text-xs font-semibold uppercase tracking-widest text-black dark:text-white hover:text-[#8C5A4C] transition-colors inline-flex items-center space-x-1"
          >
            <span>View All Categories</span>
            <ArrowUpRight size={16} />
          </Link>
        </div>

        {/* 6 Category Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {CATEGORY_CARDS.map((cat) => (
            <Link
              key={cat.title}
              to={cat.link}
              className="group relative block aspect-[3/4] overflow-hidden bg-neutral-100 dark:bg-neutral-800 border border-neutral-200 dark:border-neutral-800 rounded-sm"
            >
              {/* Cover Image */}
              <img
                src={cat.image}
                alt={cat.title}
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Dark Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent transition-opacity duration-300" />

              {/* Card Label & Details */}
              <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end text-white">
                <div className="flex justify-between items-center mb-1">
                  <h3 className="font-serif text-2xl font-semibold tracking-wide">
                    {cat.title}
                  </h3>
                  <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                    <ArrowUpRight size={16} className="text-white" />
                  </div>
                </div>

                <p className="text-xs text-neutral-300 font-light tracking-wide">
                  {cat.tagline}
                </p>

                <span className="mt-4 text-[10px] font-semibold uppercase tracking-widest text-white underline underline-offset-4 opacity-80 group-hover:opacity-100">
                  Shop Collection
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Categories;
