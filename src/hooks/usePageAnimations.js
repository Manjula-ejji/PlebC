import { useEffect } from 'react';

export function usePageAnimations(deps = []) {
  useEffect(() => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const rvEls = [...document.querySelectorAll('.rv, [data-count]')];

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target;
          el.classList.add('in');
          io.unobserve(el);

          if (el.dataset.count && !calm) {
            const end = +el.dataset.count;
            const suf = el.dataset.suffix || '';
            let t0;
            const step = (t) => {
              t0 ??= t;
              const p = Math.min((t - t0) / 1400, 1);
              el.textContent = Math.round(end * (1 - (1 - p) ** 3)) + suf;
              if (p < 1) requestAnimationFrame(step);
            };
            requestAnimationFrame(step);
          }
        });
      },
      { threshold: 0.05 }
    );

    rvEls.forEach((el) => io.observe(el));

    const cards = [...document.querySelectorAll('.card')];
    const onPointerMove = (e) => {
      const c = e.currentTarget;
      const r = c.getBoundingClientRect();
      c.style.setProperty('--x', e.clientX - r.left + 'px');
      c.style.setProperty('--y', e.clientY - r.top + 'px');
    };
    cards.forEach((c) => c.addEventListener('pointermove', onPointerMove));

    const bar = document.querySelector('.bar');
    const line = document.querySelector('.line');
    const onScroll = () => {
      const h = document.documentElement;
      if (bar) {
        const denom = h.scrollHeight - h.clientHeight;
        bar.style.transform = `scaleX(${denom > 0 ? h.scrollTop / denom : 0})`;
      }
      if (line) {
        const r = line.getBoundingClientRect();
        const inner = line.querySelector('i');
        if (inner && r.height > 0) {
          inner.style.transform = `scaleY(${Math.max(
            0,
            Math.min(1, (window.innerHeight * 0.7 - r.top) / r.height)
          )})`;
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => {
      io.disconnect();
      cards.forEach((c) => c.removeEventListener('pointermove', onPointerMove));
      window.removeEventListener('scroll', onScroll);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
