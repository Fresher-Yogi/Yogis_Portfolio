import SplitType from 'split-type';
import { gsap, ScrollTrigger, registerGsap } from '@/lib/gsap';

export function initPortfolioAnimations(): () => void {
  if (typeof window === 'undefined') {
    return () => undefined;
  }

  registerGsap();

  const splitInstances: SplitType[] = [];
  const lineMasks: HTMLElement[] = [];
  let mediaManager: ReturnType<typeof gsap.matchMedia> | null = null;

  const refresh = () => {
    ScrollTrigger.refresh();
  };

  const context = gsap.context(() => {
    mediaManager = gsap.matchMedia();

    mediaManager.add('(prefers-reduced-motion: no-preference)', () => {
      const headline = document.querySelector<HTMLElement>(
        '[data-hero-headline]',
      );
      let heroLines: Element[] = [];

      if (headline) {
        const split = new SplitType(headline, {
          types: 'lines',
          lineClass: 'split-line',
        });
        splitInstances.push(split);
        heroLines = split.lines ?? [];

        heroLines.forEach((line) => {
          const mask = document.createElement('div');
          mask.className = 'split-line-mask';
          line.parentNode?.insertBefore(mask, line);
          mask.appendChild(line);
          lineMasks.push(mask);
        });
      }

      const heroMedia = document.querySelector('[data-hero-media]');

      if (heroMedia) {
        const heroTimeline = gsap.timeline({
          defaults: { ease: 'power3.out' },
        });

        heroTimeline
          .from('[data-hero-status]', { y: 14, autoAlpha: 0, duration: 0.4 }, 0)
          .from(
            '[data-hero-media]',
            {
              clipPath: 'inset(0 0 100% 0)',
              duration: 0.8,
              ease: 'power4.inOut',
            },
            0.05,
          );

        if (heroLines.length > 0) {
          heroTimeline.from(
            heroLines,
            { yPercent: 110, duration: 0.75, stagger: 0.05 },
            0.1,
          );
        }

        heroTimeline
          .from('[data-hero-sub]', { y: 16, autoAlpha: 0, duration: 0.5 }, 0.3)
          .from(
            '[data-hero-cta] > *',
            { y: 14, autoAlpha: 0, duration: 0.45, stagger: 0.06 },
            0.38,
          )
          .from(
            '[data-hero-socials] li',
            { y: 10, autoAlpha: 0, duration: 0.35, stagger: 0.05 },
            0.45,
          );
      }

      gsap.utils
        .toArray<HTMLElement>('[data-section-header]')
        .forEach((header) => {
          const title = header.querySelector('h2');

          if (!title) {
            return;
          }

          gsap.from(title, {
            clipPath: 'inset(0 0 100% 0)',
            y: 24,
            duration: 0.9,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: header,
              start: 'top 88%',
              once: true,
            },
          });
        });

      gsap.utils
        .toArray<HTMLElement>(
          '[data-about-media], [data-project-media]',
        )
        .forEach((media) => {
          gsap.from(media, {
            clipPath: 'inset(0 0 100% 0)',
            duration: 1,
            ease: 'power4.inOut',
            scrollTrigger: {
              trigger: media,
              start: 'top 88%',
              once: true,
            },
          });
        });

      const rowGroups: Array<{ selector: string; trigger: string }> = [
        { selector: '[data-skill-row]', trigger: '#skills' },
        { selector: '[data-approach-card]', trigger: '#approach' },
        { selector: '[data-timeline-row]', trigger: '#education' },
      ];

      rowGroups.forEach(({ selector, trigger }) => {
        const rows = gsap.utils.toArray<HTMLElement>(selector);

        if (rows.length === 0) {
          return;
        }

        gsap.from(rows, {
          y: 24,
          autoAlpha: 0,
          duration: 0.6,
          stagger: 0.07,
          ease: 'power3.out',
          scrollTrigger: {
            trigger,
            start: 'top 75%',
            once: true,
          },
        });
      });
    });

    mediaManager.add(
      '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
      () => {
        const aboutImage = document.querySelector<HTMLElement>(
          '[data-about-media] img',
        );

        if (aboutImage) {
          gsap.fromTo(
            aboutImage,
            { yPercent: -6, scale: 1.12 },
            {
              yPercent: 6,
              scale: 1.12,
              ease: 'none',
              scrollTrigger: {
                trigger: '[data-about-media]',
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.6,
              },
            },
          );
        }
      },
    );
  });

  if (document.fonts) {
    document.fonts.ready.then(refresh).catch(() => undefined);
  }

  window.addEventListener('load', refresh);

  return () => {
    window.removeEventListener('load', refresh);

    if (mediaManager) {
      mediaManager.revert();
    }

    context.revert();

    splitInstances.forEach((split) => {
      split.revert();
    });

    lineMasks.forEach((mask) => mask.remove());
  };
}
