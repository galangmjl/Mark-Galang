(() => {
  const gallery = document.querySelector('#design .design-gallery');
  const video = document.querySelector('#design .motion-grid > video');
  const GAP = 6, RATIO = 9 / 16;
  const set = (el, prop, value) => el.style.setProperty(prop, value, 'important');

  function fit() {
    const items = [...gallery.children];
    const n = items.length;
    if (!n) return;

    if (window.matchMedia('(max-width: 700px)').matches) {
      gallery.removeAttribute('style');
      items.forEach(el => el.removeAttribute('style'));
      set(gallery, 'grid-template-columns', 'repeat(3, minmax(0, 1fr))');
      items.forEach(el => {
        set(el, 'aspect-ratio', '9 / 16');
        set(el, 'height', 'auto');
      });
      return;
    }

    const H = video.getBoundingClientRect().height;
    set(gallery, 'display', 'flex');
    set(gallery, 'flex-wrap', 'wrap');
    set(gallery, 'align-content', 'flex-start');
    set(gallery, 'gap', `${GAP}px`);
    set(gallery, 'height', `${H}px`);
    const W = gallery.getBoundingClientRect().width;

    // pick the row count whose cells are closest to 9:16,
    // trimming only top and bottom where possible
    let rows = 1, bestScore = Infinity;
    for (let r = 1; r <= n; r++) {
      const w = (W - GAP * (Math.ceil(n / r) - 1)) / Math.ceil(n / r);
      const h = (H - GAP * (r - 1)) / r;
      if (w <= 0 || h <= 0) continue;
      const diff = Math.log((w / h) / RATIO);
      const score = diff >= 0 ? diff : 10 - diff;
      if (score < bestScore) { bestScore = score; rows = r; }
    }

    const h = (H - GAP * (rows - 1)) / rows;
    let i = 0;
    for (let r = 0; r < rows; r++) {
      const count = Math.ceil((n - i) / (rows - r));
      const w = (W - GAP * (count - 1)) / count;
      for (let c = 0; c < count; c++, i++) {
        set(items[i], 'flex', '0 0 auto');
        set(items[i], 'aspect-ratio', 'auto');
        set(items[i], 'width', `${Math.floor(w * 100) / 100}px`);
        set(items[i], 'height', `${Math.floor(h * 100) / 100}px`);
      }
    }
  }

  new ResizeObserver(fit).observe(video);
  new MutationObserver(fit).observe(gallery, { childList: true });
  fit();
})();