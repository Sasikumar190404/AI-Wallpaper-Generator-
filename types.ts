// types.ts
export type AspectRatio = '9:16' | '16:9' | '1:1';

export interface GeneratedImage {
  id: string;
  url: string;    // <-- changed from base64 to url
  prompt: string;
}
