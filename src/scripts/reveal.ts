/* Kaydırınca beliren öğeler ve süreç çizgisinin dolması */
export function initReveal() {
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');

  if (reduce || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    items.forEach((el) => io.observe(el));
  }

  // Süreç çizgisi: kaydırma ilerledikçe dolar
  const tracks = document.querySelectorAll<HTMLElement>('[data-progress]');
  if (!tracks.length) return;
  const ac = new AbortController();
  let ticking = false;
  const update = () => {
    ticking = false;
    const vh = window.innerHeight;
    tracks.forEach((track) => {
      const r = track.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (vh * 0.6 - r.top) / r.height));
      track.style.setProperty('--progress', p.toFixed(4));
      track.querySelectorAll<HTMLElement>('[data-step]').forEach((step) => {
        const s = step.getBoundingClientRect();
        step.classList.toggle('is-active', s.top < vh * 0.6);
      });
    });
  };
  const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
  update();
  window.addEventListener('scroll', onScroll, { passive: true, signal: ac.signal });
  window.addEventListener('resize', onScroll, { signal: ac.signal });
  document.addEventListener('astro:before-swap', () => ac.abort(), { once: true });
}
