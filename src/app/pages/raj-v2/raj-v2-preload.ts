const decodedUrls = new Set<string>();
const inflightLoads = new Map<string, Promise<boolean>>();

export function isImageDecoded(src: string): boolean {
  return decodedUrls.has(src);
}

export function markImageDecoded(src: string): void {
  if (src) {
    decodedUrls.add(src);
  }
}

export function preloadSingleImage(src: string): Promise<boolean> {
  if (!src || typeof window === 'undefined') {
    return Promise.resolve(false);
  }
  if (decodedUrls.has(src)) {
    return Promise.resolve(true);
  }
  const existing = inflightLoads.get(src);
  if (existing) {
    return existing;
  }

  const job = new Promise<boolean>((resolve) => {
    const img = new Image();
    img.decoding = 'async';

    const finish = (ok: boolean) => {
      if (ok) {
        decodedUrls.add(src);
      }
      inflightLoads.delete(src);
      resolve(ok);
    };

    img.onload = () => {
      if (typeof img.decode === 'function') {
        img
          .decode()
          .then(() => finish(true))
          .catch(() => finish(true));
      } else {
        finish(true);
      }
    };
    img.onerror = () => finish(false);
    img.src = src;

    if (img.complete && img.naturalWidth > 0) {
      finish(true);
    }
  });

  inflightLoads.set(src, job);
  return job;
}

/**
 * Prioritizes current and nearby indices (±1, ±2), then gently warms remaining gallery URLs.
 */
export function warmGalleryImages(urls: readonly string[], centerIndex: number): void {
  if (typeof window === 'undefined' || urls.length === 0) {
    return;
  }

  const len = urls.length;
  const order: string[] = [];
  const seen = new Set<string>();

  const pushAt = (rawIdx: number) => {
    const idx = ((rawIdx % len) + len) % len;
    const url = urls[idx];
    if (url && !seen.has(url)) {
      seen.add(url);
      order.push(url);
    }
  };

  pushAt(centerIndex);
  pushAt(centerIndex + 1);
  pushAt(centerIndex - 1);
  pushAt(centerIndex + 2);
  pushAt(centerIndex - 2);
  for (let offset = 3; offset < len; offset++) {
    pushAt(centerIndex + offset);
  }

  // Eagerly fetch immediate neighbors first, then warm remaining slots quietly in sequence.
  const immediate = order.slice(0, 5);
  const rest = order.slice(5);

  void Promise.all(immediate.map((url) => preloadSingleImage(url))).then(async () => {
    for (const url of rest) {
      await preloadSingleImage(url);
    }
  });
}
