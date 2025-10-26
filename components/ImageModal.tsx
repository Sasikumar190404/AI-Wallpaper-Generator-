import React, { useEffect } from 'react';
import type { GeneratedImage } from '../types';
import { CloseIcon, DownloadIcon, RemixIcon } from './icons';

interface ImageModalProps {
  image: GeneratedImage;
  onClose: () => void;
  onDownload: (url: string, prompt: string) => void;
  onRemix: (prompt: string) => void;
}

export const ImageModal: React.FC<ImageModalProps> = ({ image, onClose, onDownload, onRemix }) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onClose]);

  return (
    <div 
      className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center animate-fade-in"
      onClick={onClose}
    >
      <div 
        className="relative w-full h-full max-w-md max-h-[95vh] flex flex-col gap-4 p-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex-grow flex items-center justify-center">
          <img
            src={image.url}
            alt={image.prompt}
            className="max-w-full max-h-full object-contain rounded-lg shadow-2xl shadow-purple-900/50"
          />
        </div>
        
        <div className="flex-shrink-0 flex items-center justify-center gap-4">
          <button
            onClick={() => onDownload(image.url, image.prompt)}
            className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white font-semibold rounded-lg shadow-md hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-green-500 transition-all duration-300"
          >
            <DownloadIcon />
            Download
          </button>
          <button
            onClick={() => onRemix(image.prompt)}
            className="flex items-center gap-2 px-4 py-2 bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:bg-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-purple-500 transition-all duration-300"
          >
            <RemixIcon />
            Remix
          </button>
        </div>
      </div>
      
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white/70 hover:text-white transition-colors"
      >
        <CloseIcon />
      </button>
    </div>
  );
};
