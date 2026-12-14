// Pure scroll -> frame helpers. No DOM, so they are unit-tested.

export function progressToFrame(p, count) {
  const t = Number.isFinite(p) ? Math.min(1, Math.max(0, p)) : 0;
  return Math.round(t * (count - 1));
}

// UV scale/offset that makes an image "cover" a viewport without stretching.
export function coverUV(viewW, viewH, imgW, imgH) {
  const view = viewW / viewH;
  const img = imgW / imgH;
  if (view < img) {
    const sx = view / img;
    return { sx, sy: 1, ox: (1 - sx) / 2, oy: 0 };
  }
  if (view > img) {
    const sy = img / view;
    return { sx: 1, sy, ox: 0, oy: (1 - sy) / 2 };
  }
  return { sx: 1, sy: 1, ox: 0, oy: 0 };
}

// Closest loaded frame to i (ties prefer the earlier frame); -1 if none.
export function nearestLoaded(i, loaded) {
  for (let d = 0; d < loaded.length; d++) {
    if (loaded[i - d]) return i - d;
    if (loaded[i + d]) return i + d;
  }
  return -1;
}
