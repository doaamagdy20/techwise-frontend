import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';

const HomePage = ({ setCurrentPage }) => {
  return (
    <>
      <Hero setCurrentPage={setCurrentPage} />
      <Features />
    </>
  );
};

export default HomePage;
