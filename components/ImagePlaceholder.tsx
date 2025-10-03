
import React from 'react';
import { PhotoIcon } from './Icons';

export const ImagePlaceholder: React.FC = () => {
  return (
    <div className="text-center text-stone-500 p-4">
      <PhotoIcon className="mx-auto h-16 w-16 text-stone-400" />
      <p className="mt-2">Upload a photo to get started</p>
    </div>
  );
};
