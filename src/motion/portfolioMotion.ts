import { animate, createScope, createTimeline, onScroll, stagger, svg, text } from 'animejs';
import { computeRingGeometry, getActiveRingIndex } from '../utils/ringMath.ts';

export type PortfolioMotionOptions = {
  reducedEffects: boolean;
  onActiveServiceChange?: (index: number) => void;
};

/**
 * Initializes all Anime.js v5 motion choreography inside a React root container.
 * Uses createScope for React StrictMode safety and tears down cleanly when reducedEffects is enabled.
 */
export function initPortfolioMotion(
  rootElement: HTMLElement,
  options: PortfolioMotionOptions,
): () => void {
  if (options.reducedEffects) {
    return () => {};
  }

  const scope = createScope({
    root: rootElement,
    mediaQueries: {
      reducedMotion: '(prefers-reduced-motion: reduce)',
    },
  });

  let ringScope: ReturnType<typeof createScope> | null = null;
  let resizeTimer = 0;
  let resizeObserver: ResizeObserver | null = null;

  const handleAnchorClick = (event: MouseEvent) => {
    const target = event.target as HTMLElement | null;
    const anchor = target?.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!anchor) return;

    const href = anchor.getAttribute('href');
    if (!href || href === '#' || href === '#services') return;

    const section = document.getElementById(href.slice(1));
    if (!section) return;

    event.preventDefault();
    window.history.pushState(null, '', href);
    const htmlEl = document.documentElement;
    const prevBehavior = htmlEl.style.scrollBehavior;
    htmlEl.style.scrollBehavior = 'auto';
    const targetTop = section.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: targetTop, behavior: 'instant' });
    window.requestAnimationFrame(() => {
      htmlEl.style.scrollBehavior = prevBehavior;
    });
  };

  rootElement.addEventListener('click', handleAnchorClick);

  scope.add((activeScope) => {
    if (activeScope?.matches.reducedMotion) {
      return;
    }

    // 1. Hero boot sequence choreography (< 1.1s total)
    const heroTimeline = createTimeline({
      defaults: {
        ease: 'outExpo',
        duration: 650,
      },
    });

    heroTimeline
      .add('.js-hero-status', {
        opacity: [0, 1],
        y: [12, 0],
        duration: 420,
      })
      .add(
        '.js-hero-title',
        {
          opacity: [0, 1],
          y: [20, 0],
        },
        '-=280',
      )
      .add(
        '.js-hero-subtitle',
        {
          opacity: [0, 1],
          y: [16, 0],
        },
        '-=460',
      )
      .add(
        '.js-hero-cta > *',
        {
          opacity: [0, 1],
          y: [12, 0],
          delay: stagger(80),
          duration: 500,
        },
        '-=440',
      )
      .add(
        '.js-hero-pillar',
        {
          opacity: [0, 1],
          y: [14, 0],
          delay: stagger(80),
          duration: 520,
        },
        '-=420',
      )
      .add(
        '.js-hero-card',
        {
          opacity: [0, 1],
          y: [20, 0],
          scale: [0.985, 1],
          duration: 680,
        },
        '-=580',
      );

    // Scramble boot telemetry readout
    const scrambleTarget = rootElement.querySelector<HTMLElement>('.js-hero-scramble');
    if (scrambleTarget) {
      animate(scrambleTarget, {
        textContent: text.scrambleText({
          chars: 'A-Z0-9/_',
          duration: 850,
          revealDelay: 120,
          cursor: '_',
        }),
      });
    }

    // 2. Hero blueprint SVG line-draw accent
    const heroPaths = rootElement.querySelectorAll('.js-blueprint-line');
    if (heroPaths.length > 0) {
      animate(svg.createDrawable('.js-blueprint-line'), {
        draw: ['0 0', '0 1'],
        ease: 'inOutQuad',
        duration: 1050,
        delay: stagger(120, { start: 300 }),
      });
    }

    // 3. Subtle status indicator pulse (transform/opacity only)
    animate('.js-status-pulse', {
      scale: [1, 1.35, 1],
      opacity: [1, 0.5, 1],
      duration: 2400,
      ease: 'inOutSine',
      loop: true,
    });

    // 4. Signature effect: Scroll-driven 3D Ring in ServicesSection
    const rail = rootElement.querySelector<HTMLElement>('.js-ring-rail');
    if (rail) {
      let measuredWidth = 0;

      const mountRing = () => {
        if (ringScope) {
          ringScope.revert();
          ringScope = null;
        }

        const ringEl = rail.querySelector<HTMLElement>('.ring');
        const sceneEl = rail.querySelector<HTMLElement>('.ring-scene');
        const gridEl = rail.querySelector<HTMLElement>('.ring-bg-grid');
        const panels = Array.from(rail.querySelectorAll<HTMLElement>('.ring-panel'));
        const progressFill = rail.querySelector<HTMLElement>('.js-ring-progress-fill');

        if (!ringEl || !sceneEl || panels.length < 2) {
          return;
        }

        measuredWidth = panels[0]?.offsetWidth || 380;
        const geo = computeRingGeometry(panels.length, measuredWidth, 0.55);

        ringEl.style.setProperty('--n', String(panels.length));
        ringEl.style.setProperty('--radius', `${geo.radius}px`);
        panels.forEach((panel, index) => {
          panel.style.setProperty('--i', String(index));
        });

        let lastActiveIndex = -1;

        ringScope = createScope({ root: rail });
        ringScope.add(() => {
          const scroll = onScroll({
            target: rail,
            enter: 'top top',
            leave: 'bottom bottom',
            sync: true,
            onUpdate: (self) => {
              const clamped = Math.min(1, Math.max(0, self.progress));
              if (progressFill) {
                progressFill.style.transform = `scaleX(${clamped.toFixed(4)})`;
              }

              const nextIndex = getActiveRingIndex(clamped, panels.length);
              if (nextIndex !== lastActiveIndex) {
                lastActiveIndex = nextIndex;
                options.onActiveServiceChange?.(nextIndex);
              }
            },
          });

          const tl = createTimeline({
            defaults: { ease: 'linear' },
            autoplay: scroll,
          });

          tl.add(
            ringEl,
            {
              rotateY: [0, geo.maxRotationDeg],
            },
            0,
          ).add(
            sceneEl,
            {
              rotateX: [16, 6],
              z: [-240, -60],
            },
            0,
          );

          if (gridEl) {
            tl.add(
              gridEl,
              {
                rotateZ: [0, 6],
                translateY: ['0%', '-5%'],
              },
              0,
            );
          }
        });
      };

      mountRing();

      resizeObserver = new ResizeObserver(() => {
        window.clearTimeout(resizeTimer);
        resizeTimer = window.setTimeout(() => {
          const firstPanel = rail.querySelector<HTMLElement>('.ring-panel');
          const nextWidth = firstPanel?.offsetWidth || 0;
          if (Math.abs(nextWidth - measuredWidth) >= 4) {
            mountRing();
          }
        }, 160);
      });
      resizeObserver.observe(rail);
    }

    // 5. Scroll-triggered section headers
    const sectionHeaders = rootElement.querySelectorAll<HTMLElement>('.js-reveal-header');
    sectionHeaders.forEach((header) => {
      animate(header, {
        opacity: [0, 1],
        y: [18, 0],
        duration: 580,
        ease: 'outCubic',
        autoplay: onScroll({
          target: header,
          enter: 'bottom-=40 top',
          repeat: false,
        }),
      });
    });

    // 6. Scroll-triggered staggered card groups
    const cardGroups: Array<{ container: string; items: string }> = [
      { container: '#services', items: '.js-service-card' },
      { container: '#case-studies', items: '.js-case-card' },
      { container: '#process', items: '.js-process-card' },
      { container: '#about-faq', items: '.js-about-reveal' },
      { container: '#contact', items: '.js-contact-reveal' },
    ];

    cardGroups.forEach(({ container, items }) => {
      const containerEl = rootElement.querySelector(container);
      const itemEls = rootElement.querySelectorAll(items);
      if (!containerEl || itemEls.length === 0) return;

      animate(items, {
        opacity: [0, 1],
        y: [22, 0],
        duration: 600,
        delay: stagger(90),
        ease: 'outCubic',
        autoplay: onScroll({
          target: containerEl,
          enter: 'bottom-=60 top',
          repeat: false,
        }),
      });
    });

    // 7. Process connector line draw on scroll
    const processSection = rootElement.querySelector('#process');
    const processLine = rootElement.querySelectorAll('.js-process-line');
    if (processSection && processLine.length > 0) {
      animate(svg.createDrawable('.js-process-line'), {
        draw: ['0 0', '0 1'],
        duration: 950,
        ease: 'outCubic',
        autoplay: onScroll({
          target: processSection,
          enter: 'bottom-=80 top',
          repeat: false,
        }),
      });
    }
  });

  return () => {
    rootElement.removeEventListener('click', handleAnchorClick);
    window.clearTimeout(resizeTimer);
    resizeObserver?.disconnect();
    ringScope?.revert();
    scope.revert();
  };
}

/**
 * Animates CaseStudyModal entrance cleanly, respecting prefers-reduced-motion.
 */
export function animateModalEntrance(modalElement: HTMLElement): () => void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    return () => {};
  }

  const anim = animate(modalElement, {
    opacity: [0, 1],
    y: [18, 0],
    scale: [0.985, 1],
    duration: 280,
    ease: 'outCubic',
  });

  return () => {
    anim.revert();
  };
}

/**
 * Animates newly filtered case study cards cleanly on category switch.
 */
export function animateFilteredCards(gridElement: HTMLElement): () => void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced) {
    return () => {};
  }

  const cards = gridElement.querySelectorAll('.js-case-card');
  if (cards.length === 0) {
    return () => {};
  }

  const anim = animate(cards, {
    opacity: [0, 1],
    y: [14, 0],
    duration: 340,
    delay: stagger(60),
    ease: 'outCubic',
  });

  return () => {
    anim.revert();
  };
}
