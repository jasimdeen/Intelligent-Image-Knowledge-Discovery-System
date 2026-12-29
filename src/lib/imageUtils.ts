export interface ResizedImageResult {
  base64: string;
  dataUrl: string;
  mimeType: 'image/jpeg';
  thumbnail: string;
  width: number;
  height: number;
}

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error('Could not decode the selected image.'));
    img.src = src;
  });
}

function renderToJpeg(img: HTMLImageElement, maxSide: number, quality: number): { dataUrl: string; width: number; height: number } {
  const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
  const width = Math.max(1, Math.round(img.width * scale));
  const height = Math.max(1, Math.round(img.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Image processing is not supported in this browser.');
  }
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);
  ctx.drawImage(img, 0, 0, width, height);
  const dataUrl = canvas.toDataURL('image/jpeg', quality);
  return { dataUrl, width, height };
}

export async function resizeImageFile(file: File): Promise<ResizedImageResult> {
  const isImageExt = /\.(jpe?g|png|webp|gif|bmp|avif|heic|heif)$/i.test(file.name);
  if (!file.type.startsWith('image/') && !isImageExt) {
    throw new Error('Please choose a valid image file.');
  }
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await loadImage(objectUrl);
    const full = renderToJpeg(img, 768, 0.78);
    const thumb = renderToJpeg(img, 240, 0.62);
    return {
      base64: full.dataUrl.split(',')[1] || '',
      dataUrl: full.dataUrl,
      mimeType: 'image/jpeg',
      thumbnail: thumb.dataUrl,
      width: full.width,
      height: full.height,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export async function resizeVideoFrame(video: HTMLVideoElement): Promise<ResizedImageResult> {
  const vw = video.videoWidth;
  const vh = video.videoHeight;
  if (!vw || !vh) {
    throw new Error('Camera feed is not ready yet.');
  }
  const rawCanvas = document.createElement('canvas');
  rawCanvas.width = vw;
  rawCanvas.height = vh;
  const rctx = rawCanvas.getContext('2d');
  if (!rctx) {
    throw new Error('Could not capture frame.');
  }
  rctx.drawImage(video, 0, 0, vw, vh);
  const tempUrl = rawCanvas.toDataURL('image/jpeg', 0.9);
  const img = await loadImage(tempUrl);
  const full = renderToJpeg(img, 768, 0.78);
  const thumb = renderToJpeg(img, 240, 0.62);
  return {
    base64: full.dataUrl.split(',')[1] || '',
    dataUrl: full.dataUrl,
    mimeType: 'image/jpeg',
    thumbnail: thumb.dataUrl,
    width: full.width,
    height: full.height,
  };
}
