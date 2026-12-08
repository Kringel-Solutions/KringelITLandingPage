(() => {
  'use strict';
  const canvas = document.querySelector('#bg');
  if (!canvas) return;
  const ctx = canvas.getContext('2d', { alpha: false });
  if (!ctx) return;

  // Restore the original soft, curved light field at its small native resolution.
  // The canvas scales to the viewport; page content is never hidden or animated.
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const darkSection = document.querySelector('.case-section');
  const clamp = (value, low = 0, high = 1) => Math.min(high, Math.max(low, value));
  const smooth = value => { const t = clamp(value); return t * t * (3 - 2 * t); };
  const mix = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
  const white = [255, 255, 255], rim = [210, 218, 255], core = [143, 213, 241];
  const keys = [
    [0, .40, .33, .23], [1, .85, .24, .23], [2, .60, .40, .25],
    [3, .92, .30, .27], [4, .40, .33, .23],
  ];
  const image = ctx.createImageData(canvas.width, canvas.height);
  const current = keys[0].slice(1);
  let target = [...current], scroll = 0, aspect = 1, visible = true;
  let frame = 0, lastDraw = null;

  function draw(time) {
    let [tip, half, soft] = current;
    tip += Math.sin(time * .00033 + 1.3) * .025;
    half += Math.sin(time * .0005) * .015;
    const center = .5 + Math.sin(scroll * .55) * .12;
    const points = Array.from({length: 49}, (_, i) => {
      const y = -.3 + (tip + .3) * i / 48;
      return [half * aspect * Math.pow(Math.max(0, 1 - y / tip), .72), y];
    });
    const segments = points.slice(0, -1).map((a, i) => {
      const b = points[i + 1], dx = b[0] - a[0], dy = b[1] - a[1];
      return [a[0], a[1], dx, dy, Math.max(1e-12, dx * dx + dy * dy)];
    });
    for (let y = 0; y < canvas.height; y++) {
      const py = (y + .5) / canvas.height;
      const boundary = py < tip ? half * aspect * Math.pow(Math.max(0, 1 - py / tip), .72) : -1;
      for (let x = 0; x < canvas.width; x++) {
        const px = Math.abs((x + .5) / canvas.width - center) * aspect;
        let nearest = Infinity;
        for (const [ax, ay, dx, dy, length] of segments) {
          const fraction = clamp(((px - ax) * dx + (py - ay) * dy) / length);
          const ex = px - ax - fraction * dx, ey = py - ay - fraction * dy;
          nearest = Math.min(nearest, ex * ex + ey * ey);
        }
        const distance = Math.sqrt(nearest) * (px < boundary ? -1 : 1) - .25;
        const glow = (1 - smooth((distance + soft) / (2 * soft))) * .82;
        const color = glow < .38
          ? mix(white, rim, smooth(glow / .38))
          : mix(rim, core, smooth((glow - .38) / .62));
        const index = (y * canvas.width + x) * 4;
        image.data[index] = color[0]; image.data[index + 1] = color[1];
        image.data[index + 2] = color[2]; image.data[index + 3] = 255;
      }
    }
    ctx.putImageData(image, 0, 0);
  }

  const canAnimate = () => !reduced.matches && !document.hidden && visible;
  function requestFrame() {
    if (!frame && canAnimate()) frame = requestAnimationFrame(tick);
  }
  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
    lastDraw = null;
  }
  function tick(time) {
    frame = 0;
    if (!canAnimate()) return;
    // Rasterize at up to 30 fps; interpolation is based on elapsed time.
    const delta = lastDraw === null ? 34 : time - lastDraw;
    if (delta >= 1000 / 30) {
      const blend = 1 - Math.exp(-delta / 140);
      current.forEach((value, i) => { current[i] = value + (target[i] - value) * blend; });
      draw(time);
      lastDraw = time;
    }
    requestFrame();
  }
  function updateViewport() {
    scroll = Math.max(0, window.scrollY / Math.max(1, window.innerHeight));
    aspect = window.innerWidth / Math.max(1, window.innerHeight);
    const phase = scroll % 4;
    const i = Math.min(keys.length - 2, Math.floor(phase));
    const t = smooth(phase - i);
    target = keys[i].slice(1).map((value, j) => value + (keys[i + 1][j + 1] - value) * t);
    const bounds = darkSection?.getBoundingClientRect();
    visible = !bounds || bounds.top > 0 || bounds.bottom < window.innerHeight;
    canvas.hidden = reduced.matches;
    if (canAnimate()) requestFrame(); else pause();
  }
  window.addEventListener('scroll', updateViewport, {passive: true});
  window.addEventListener('resize', updateViewport, {passive: true});
  document.addEventListener('visibilitychange', updateViewport);
  reduced.addEventListener('change', updateViewport);
  updateViewport();
})();
