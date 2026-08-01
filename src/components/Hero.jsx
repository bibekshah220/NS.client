import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    id: 1,
    title: 'AUTUMN / WINTER EDIT',
    subtitle: 'Timeless tailored silhouettes for modern living.',
    image: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2000&auto=format&fit=crop',
    ctaText: 'EXPLORE COLLECTION',
    ctaLink: '/products',
  },
  {
    id: 2,
    title: 'THE UNISEX ESSENTIALS',
    subtitle: 'Minimalist outer layers, unstructured blazers & crisp wool knits.',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?q=80&w=2000&auto=format&fit=crop',
    ctaText: 'DISCOVER MEN & WOMEN',
    ctaLink: '/products',
  },
  {
    id: 3,
    title: 'ARCHITECTURAL TAILORING',
    subtitle: 'Engineered with sustainable wool, organic cotton, and clean lines.',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2000&auto=format&fit=crop',
    ctaText: 'SHOP NEW ARRIVALS',
    ctaLink: '/products',
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
    }, 5500);

    return () => clearInterval(timer);
  }, []);

  const handleNext = () => {
    setCurrentSlide((prev) => (prev + 1) % SLIDES.length);
  };

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  };

  return (
    <section className="relative h-[85vh] md:h-[92vh] w-full overflow-hidden bg-black">
      {/* Background Images Crossfade with Ken-Burns */}
      {SLIDES.map((slide, index) => {
        const isActive = index === currentSlide;
        return (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'
            }`}
          >
            <div
              className={`w-full h-full bg-cover bg-center ${
                isActive ? 'animate-kenburns' : ''
              }`}
              style={{ backgroundImage: `url(${slide.image})` }}
            />
            {/* Dark Gradient Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
          </div>
        );
      })}

      {/* Hero Content Overlay */}
      <div className="relative z-20 container mx-auto h-full px-6 md:px-12 flex flex-col justify-between py-12 md:py-20 text-white">
        {/* Empty top for spacing */}
        <div />

        {/* Main Editorial Text */}
        <div className="max-w-2xl space-y-6">
          <p className="text-xs md:text-sm font-semibold uppercase tracking-mega text-neutral-300">
            N.S FASHION — ATELIER 2026
          </p>

          <h1 className="font-serif text-4xl md:text-6xl font-normal leading-tight tracking-wide">
            {SLIDES[currentSlide].title}
          </h1>

          <p className="text-sm md:text-base text-neutral-300 font-light max-w-lg leading-relaxed">
            {SLIDES[currentSlide].subtitle}
          </p>

          <div className="pt-4">
            <Link
              to={SLIDES[currentSlide].ctaLink}
              className="inline-block bg-white text-black px-8 py-4 text-xs font-semibold uppercase tracking-widest hover:bg-[#8C5A4C] hover:text-white transition-all duration-300 rounded-sm shadow-md"
            >
              {SLIDES[currentSlide].ctaText}
            </Link>
          </div>
        </div>

        {/* Footer controls & scroll indicator */}
        <div className="flex items-center justify-between border-t border-white/20 pt-6">
          {/* Slide dots & arrows */}
          <div className="flex items-center space-x-6">
            <div className="flex space-x-2">
              {SLIDES.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentSlide(i)}
                  className={`h-0.5 transition-all duration-300 ${
                    i === currentSlide ? 'w-8 bg-white' : 'w-4 bg-white/40'
                  }`}
                  aria-label={`Go to slide ${i + 1}`}
                />
              ))}
            </div>

            <div className="hidden sm:flex items-center space-x-2 text-white/80">
              <button
                onClick={handlePrev}
                className="p-1 hover:text-white transition-colors"
                aria-label="Previous slide"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={handleNext}
                className="p-1 hover:text-white transition-colors"
                aria-label="Next slide"
              >
                <ChevronRight size={20} />
              </button>
            </div>
          </div>

          {/* Scroll cue */}
          <div className="flex items-center space-x-2 text-xs uppercase tracking-widest text-neutral-400">
            <span>Scroll</span>
            <ArrowDown size={14} className="animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;