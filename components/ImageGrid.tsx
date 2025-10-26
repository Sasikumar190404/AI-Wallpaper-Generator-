import React from 'react';
import type { GeneratedImage } from '../types';

interface ImageGridProps {
  images: GeneratedImage[];
  onImageClick: (image: GeneratedImage) => void;
}

export const ImageGrid: React.FC<ImageGridProps> = ({ images, onImageClick }) => {
  return (
    <div className="w-full max-w-5xl mb-32 sm:mb-24">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4">
        {images.map((image) => (
          <div
            key={image.id}
            className="group aspect-[9/16] bg-gray-800 rounded-lg overflow-hidden cursor-pointer transform hover:scale-105 transition-transform duration-300 shadow-lg hover:shadow-purple-500/30 relative"
            onClick={() => onImageClick(image)}
          >
            <img
              src={image.url}   // <-- use URL instead of base64
              alt={image.prompt}
              className="w-full h-full object-cover transition-opacity duration-300 group-hover:opacity-90"
            />
            <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-300 flex items-center justify-center">
              <p className="text-white text-lg font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                View
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
