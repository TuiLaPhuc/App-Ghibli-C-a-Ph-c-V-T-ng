
import React from 'react';

export const Spinner: React.FC = () => {
  return (
    <div className="absolute inset-0 bg-white/70 flex flex-col items-center justify-center rounded-xl">
      <div className="w-16 h-16 border-4 border-teal-500 border-t-transparent rounded-full animate-spin"></div>
      <p className="mt-4 text-stone-600 font-medium">Creating magic...</p>
    </div>
  );
};
