/* Personal Hub — progressive motion and reading progress. */
(() => {
  const root = document.documentElement;
  const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  const targets = [
    ...document.querySelectorAll(
      'main > section, main > article, main .album, main .ph-card--interactive, main .project-card, main .glass'
    )
  ];

  if (!reduceMotion && 'IntersectionObserver' in window && targets.length) {
    root.classList.add('ph-motion-enabled');

    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('ph-motion-visible');
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -36px 0px' });

    const siblings = new Map();
    targets.forEach((element) => {
      const parent = element.parentElement;
      const index = siblings.get(parent) || 0;
      siblings.set(parent, index + 1);
      element.classList.add('ph-motion-target');
      element.style.setProperty('--ph-motion-delay', Math.min(index, 5) * 65 + 'ms');
      observer.observe(element);
    });
  }

  if (!reduceMotion && document.body && document.documentElement.scrollHeight > window.innerHeight + 80) {
    const progress = document.createElement('div');
    progress.className = 'ph-reading-progress';
    progress.setAttribute('aria-hidden', 'true');
    document.body.append(progress);

    let scheduled = false;
    const updateProgress = () => {
      if (scheduled) return;
      scheduled = true;
      window.requestAnimationFrame(() => {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const value = maxScroll > 0 ? window.scrollY / maxScroll : 0;
        root.style.setProperty('--ph-scroll-progress', String(Math.min(1, Math.max(0, value))));
        scheduled = false;
      });
    };

    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    updateProgress();
  }
})();
