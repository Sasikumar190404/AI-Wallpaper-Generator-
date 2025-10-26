import React, { useState, useCallback } from 'react';
import { PromptForm } from './components/PromptForm';
import { ImageGrid } from './components/ImageGrid';
import { ImageModal } from './components/ImageModal';
import { Loader } from './components/Loader';
import { Welcome } from './components/Welcome';
import type { GeneratedImage } from './types';

// Unsplash API key
const unsplashKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

// Fetch images from Unsplash
const fetchUnsplashImages = async (prompt: string, count = 4): Promise<GeneratedImage[]> => {
  try {
    const response = await fetch(
      `https://api.unsplash.com/photos/random?query=${encodeURIComponent(prompt)}&count=${count}&client_id=${unsplashKey}`
    );
    const data = await response.json();
    const imagesArray = Array.isArray(data) ? data : [data];

    // Filter out any invalid entries
    const validImages = imagesArray.filter((item: any) => item?.urls?.regular);

    return validImages.map((item: any, index: number) => ({
      id: `${Date.now()}-${index}`,
      url: item.urls.regular,
      prompt,
    }));
  } catch (err) {
    console.error("Unsplash API error:", err);
    return []; // return empty array instead of throwing
  }
};


const App: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [images, setImages] = useState<GeneratedImage[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedImage, setSelectedImage] = useState<GeneratedImage | null>(null);

  const handleGenerate = useCallback(async (currentPrompt: string) => {
    if (!currentPrompt || isLoading) return;

    setIsLoading(true);
    setError(null);
    setImages([]);

    try {
      const generatedImages = await fetchUnsplashImages(currentPrompt, 4);
      if (generatedImages.length === 0) {
        setError("No images found for this prompt. Try a different one!");
      } else {
        setImages(generatedImages);
    }
    } catch (err) {
    setError(err instanceof Error ? err.message : 'An unknown error occurred.');
  } finally {
    setIsLoading(false);
  }
}, [isLoading]);

const handleFormSubmit = () => {
  handleGenerate(prompt);
};

const handleRemix = useCallback((remixPrompt: string) => {
  setSelectedImage(null);
  setPrompt(remixPrompt);
  setTimeout(() => handleGenerate(remixPrompt), 100);
}, [handleGenerate]);

const handleDownload = async (url: string, prompt: string) => {
  try {
    const res = await fetch(url);
    const blob = await res.blob();
    const blobUrl = URL.createObjectURL(blob);

    const link = document.createElement('a');
    link.href = blobUrl;
    link.download = `wallpaper-${prompt.substring(0, 20).replace(/\s/g, '_')}.jpeg`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(blobUrl); // Free memory
  } catch (err) {
    console.error("Download failed:", err);
  }
};


return (
  <div className="min-h-screen bg-gray-900 text-gray-100 font-sans flex flex-col">
    <header className="p-4 text-center sticky top-0 bg-gray-900/80 backdrop-blur-sm z-10">
      <h1 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-600">
        AI Wallpaper Generator
      </h1>
      <p className="text-sm text-gray-400 mt-1">Describe your vibe, get your wallpaper.</p>
    </header>

    <main className="flex-grow container mx-auto p-4 flex flex-col items-center justify-center">
      {isLoading && <Loader />}
      {error && <div className="text-red-400 bg-red-900/50 p-3 rounded-lg my-4">{error}</div>}
      {!isLoading && images.length === 0 && !error && <Welcome />}
      {images.length > 0 && !isLoading && (
        <ImageGrid images={images} onImageClick={setSelectedImage} />
      )}
    </main>

    <PromptForm
      prompt={prompt}
      setPrompt={setPrompt}
      onSubmit={handleFormSubmit}
      isLoading={isLoading}
    />

    {selectedImage && (
      <ImageModal
        image={selectedImage}
        onClose={() => setSelectedImage(null)}
        onDownload={handleDownload}
        onRemix={handleRemix}
      />
    )}
  </div>
);
};

export default App;
