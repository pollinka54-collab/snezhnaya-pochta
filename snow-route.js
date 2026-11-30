(() => {
  const bands = [...document.querySelectorAll('.snow-route')];
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  const house = document.querySelector('.terem');
  let scheduled = false;
  function paint() {
    scheduled = false;
    const still = reducedMotion.matches || house.hasAttribute('data-still');
    for (const [index, band] of bands.entries()) {
      const box = band.getBoundingClientRect();
      if (box.bottom < 0 || box.top > innerHeight) continue;
      const progress = still ? 0.5 : Math.max(0, Math.min(1,
        (innerHeight * 0.9 - box.top - box.height / 2) / (innerHeight * 0.8)));
      const direction = index ? 1 - progress : progress;
      const path = band.querySelector('path');
      const point = path.getPointAtLength(path.getTotalLength() * direction);
      const flake = band.querySelector('i');
      flake.style.left = point.x / 10 + '%';
      flake.style.top = point.y + '%';
      flake.style.backgroundPositionX = Math.round(progress * 15) / 15 * 100 + '%';
    }
  }
  function queue() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(paint);
    }
  }
  addEventListener('scroll', queue, {passive: true});
  addEventListener('resize', queue);
  addEventListener('load', queue);
  reducedMotion.addEventListener('change', queue);
  new MutationObserver(queue).observe(house, {attributes:true, attributeFilter:['data-still']});
  paint();
})();