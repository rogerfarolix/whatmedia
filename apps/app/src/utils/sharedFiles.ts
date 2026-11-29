/**
 * Files received through "Share to WhatMedia" (Android Web Share Target): the service worker
 * keeps them in a local cache and opens /app/?shared=1. They are read once, then deleted.
 */
const SHARED_CACHE = 'whatmedia-shared';

export function hasSharedFiles(): boolean {
  return typeof location !== 'undefined' && new URLSearchParams(location.search).has('shared');
}

export async function takeSharedFiles(): Promise<File[]> {
  // Remove ?shared=1 so a reload does not import the files again.
  history.replaceState(null, '', location.pathname);
  if (typeof caches === 'undefined') return [];
  try {
    const cache = await caches.open(SHARED_CACHE);
    const keys = await cache.keys();
    const files: File[] = [];
    for (const req of keys) {
      const res = await cache.match(req);
      if (!res) continue;
      const blob = await res.blob();
      const name = decodeURIComponent(res.headers.get('X-File-Name') ?? 'media');
      files.push(new File([blob], name, { type: blob.type || res.headers.get('Content-Type') || '' }));
    }
    await caches.delete(SHARED_CACHE);
    return files;
  } catch {
    return [];
  }
}
