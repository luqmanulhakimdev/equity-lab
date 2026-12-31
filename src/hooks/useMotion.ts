import { useEffect } from 'react';

/**
 * Updates CSS custom property `--scroll-y` on document root via rAF
 * for smooth GPU-composited parallax layers.
 */
export function useParallaxScroll() {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      document.documentElement.style.setProperty('--scroll-y', '0');
      return;
    }

    let rafId = 0;
    const update = () => {
      document.documentElement.style.setProperty('--scroll-y', `${window.scrollY}`);
      rafId = 0;
    };

    const onScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, []);
}

/**
 * Observes all `[data-reveal="pop"]` elements inside the active view
 * and adds `.is-visible` when they intersect the viewport.
 */
export function useScrollPopReveal(dependencyKey: string) {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal="pop"]'));
    if (nodes.length === 0) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || typeof IntersectionObserver === 'undefined') {
      nodes.forEach((node) => {
        node.dataset.revealed = 'true';
      });
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.revealed = 'true';
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -32px 0px',
      }
    );

    nodes.forEach((node) => {
      const rect = node.getBoundingClientRect();
      if (rect.top < window.innerHeight * 0.96) {
        node.dataset.revealed = 'true';
      } else {
        observer.observe(node);
      }
    });

    return () => observer.disconnect();
  }, [dependencyKey]);
}
