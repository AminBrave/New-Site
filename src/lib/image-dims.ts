import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { imageSize } from 'image-size';

export interface ImageDims { width: number; height: number }

/** Used for remote images and files that cannot be read at build time (16:10). */
export const DEFAULT_DIMS: ImageDims = { width: 1600, height: 1000 };

const cache = new Map<string, ImageDims>();

/**
 * Natural size of a project image, read from `public/` at build time. Giving every <img> its real
 * width and height lets the masonry gallery keep each image's aspect ratio with no layout shift.
 * Remote (https) images fall back to a 16:10 default.
 */
export function imageDims(path: string): ImageDims {
  if (/^(https?:)?\/\//.test(path)) return DEFAULT_DIMS;
  const clean = path.replace(/^\//, '');
  const hit = cache.get(clean);
  if (hit) return hit;
  let dims = DEFAULT_DIMS;
  try {
    const { width, height } = imageSize(readFileSync(join(process.cwd(), 'public', clean)));
    if (width && height) dims = { width, height };
  } catch {
    // Missing or unreadable file: keep the default so the page still builds.
  }
  cache.set(clean, dims);
  return dims;
}
