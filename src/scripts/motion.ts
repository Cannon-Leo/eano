import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

const reduce = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function loopVideos() {
  const vids = document.querySelectorAll<HTMLVideoElement>('video[data-loop]');
  if (reduce()) return;
  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      const v = e.target as HTMLVideoElement;
      if (e.isIntersecting) { v.preload = 'auto'; v.play().catch(() => {}); } else v.pause();
    }
  }, { rootMargin: '200px' });
  vids.forEach((v) => io.observe(v));
}

function scrollEffects() {
  if (reduce()) return;
  gsap.registerPlugin(ScrollTrigger);
  // framed hero grows to full bleed (reference section 1)
  document.querySelectorAll<HTMLElement>('[data-expand]').forEach((el) => {
    gsap.fromTo(el, { clipPath: 'inset(1rem round 1.5rem)' }, {
      clipPath: 'inset(0rem round 0rem)', ease: 'none',
      scrollTrigger: { trigger: el, start: 'top top', end: '+=60%', scrub: true },
    });
  });
  // statements fade up in sequence over the pinned video
  document.querySelectorAll<HTMLElement>('[data-statements]').forEach((wrap) => {
    const items = wrap.querySelectorAll('[data-statement]');
    const tl = gsap.timeline({ scrollTrigger: { trigger: wrap, start: 'top top', end: `+=${items.length * 70}%`, scrub: true, pin: true } });
    gsap.set(items, { autoAlpha: 0 });
    items.forEach((it, i) => {
      if (i > 0) {
        tl.fromTo(it, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 1 });
        // the background changes with each line: next render wipes up over the last one
        const layer = wrap.querySelector(`[data-statement-media="${i}"]`);
        if (layer) {
          tl.fromTo(layer, { clipPath: 'inset(100% 0% 0% 0%)' }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'power2.inOut' }, '<-0.25')
            .fromTo(layer.querySelector('video, img'), { scale: 1.12 }, { scale: 1, duration: 1.4, ease: 'power2.out' }, '<');
        }
      }
      else gsap.set(it, { autoAlpha: 1 });
      if (i < items.length - 1) tl.to(it, { autoAlpha: 0, y: -40, duration: 1 }, '+=0.6');
    });
  });
  // inline pill grows into full bleed media (reference section 6)
  document.querySelectorAll<HTMLElement>('[data-pill-expand]').forEach((wrap) => {
    const media = wrap.querySelector('[data-pill-media]');
    if (!media) return;
    gsap.fromTo(media, { clipPath: 'inset(58% 38% 26% 38% round 999px)' }, {
      clipPath: 'inset(0% 0% 0% 0% round 1.5rem)', ease: 'none',
      scrollTrigger: { trigger: wrap, start: 'top top', end: '+=100%', scrub: true, pin: true },
    });
  });
  // gentle reveal for section content
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    gsap.from(el, { autoAlpha: 0, y: 32, duration: 1, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 85%' } });
  });
}

function indexPreview() {
  // product index: preview card follows the cursor (reference section 2)
  document.querySelectorAll<HTMLElement>('[data-index]').forEach((list) => {
    const card = list.querySelector<HTMLElement>('[data-index-card]');
    const img = card?.querySelector('img');
    if (!card || !img) return;
    list.addEventListener('pointermove', (e) => {
      const r = list.getBoundingClientRect();
      card.style.transform = `translate(${e.clientX - r.left}px, ${e.clientY - r.top}px) translate(-50%, -50%) rotate(-2deg)`;
    });
    list.querySelectorAll<HTMLElement>('[data-index-row]').forEach((row) => {
      row.addEventListener('pointerenter', () => { img.src = row.dataset.img || ''; card.classList.add('is-active'); });
      row.addEventListener('pointerleave', () => card.classList.remove('is-active'));
    });
  });
}

export function initMotion() {
  loopVideos();
  scrollEffects();
  indexPreview();
}
