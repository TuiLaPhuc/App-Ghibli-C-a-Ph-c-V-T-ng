
import React from 'react';

export const Header: React.FC = () => {
  return (
    <header className="text-center">
      <h1 className="text-4xl md:text-5xl font-bold text-teal-800 tracking-tight">
        Ghibli Style AI
      </h1>
      <p className="mt-3 max-w-2xl mx-auto text-lg text-stone-600">
        Transform your photos into enchanting Ghibli-esque masterpieces.
      </p>
    </header>
  );
};
