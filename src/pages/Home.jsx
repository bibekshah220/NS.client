import React from 'react';
import Hero from '../components/Hero';
import Categories from '../components/Categories';
import Products from './Products';

const Home = ({ onOpenCart }) => {
  return (
    <main>
      <Hero />
      <Categories />
      <Products onOpenCart={onOpenCart} />
    </main>
  );
};

export default Home;
