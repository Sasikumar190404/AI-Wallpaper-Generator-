import type { AspectRatio } from '../types';

export interface GeneratedImage {
  id: string;
  url: string;
  prompt: string;
}

const unsplashKey = import.meta.env.VITE_UNSPLASH_ACCESS_KEY;

export const generateWallpapers = async (
  prompt: string,
  aspectRatio: AspectRatio
): Promise<GeneratedImage[]> => {
  try {
    const response = await fetch(
      `https://api.unsplash.com/photos/random?query=${encodeURIComponent(prompt)}&count=4&client_id=${unsplashKey}`
    );

    if (!response.ok) {
      throw new Error(`Unsplash API error: ${response.status}`);
    }

    const data = await response.json();
    const imagesArray = Array.isArray(data) ? data : [data];

    // Map to GeneratedImage type
    return imagesArray.map((img: any, index: number) => ({
      id: `${Date.now()}-${index}`,
      url: img.urls.regular,
      prompt,
    }));
  } catch (error) {
    console.error("Unsplash API error:", error);
    throw new Error("Failed to fetch images from Unsplash.");
  }
};
