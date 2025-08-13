import { Component, signal, AfterViewInit, OnDestroy } from '@angular/core';
import { NavbarComponent } from './components/navbar/navbar';
import { HeroComponent } from './components/hero/hero';
import { AboutComponent } from './components/about/about';
import { Skills } from './components/skills/skills';
import { Projects } from './components/projects/projects';
import { Education } from './components/education/education';
import { Contact } from './components/contact/contact';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    NavbarComponent,
    HeroComponent,
    AboutComponent,
    Skills,
    Projects,
    Education,
    Contact
  ],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App implements AfterViewInit, OnDestroy {
  protected readonly title = signal('portfolio');

  private intersectionObserver: IntersectionObserver | null = null;
  private cleanupScroll?: () => void;
  private cleanupFns: Array<() => void> = [];

  ngAfterViewInit(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') {
      return;
    }

    // Ensure initial load starts at the top/home even if a stale hash exists
    setTimeout(() => {
      if (window.location.hash && window.location.hash !== '#home') {
        history.replaceState(null, '', window.location.pathname);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    }, 0);

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const animatedElements: HTMLElement[] = Array.from(
      document.querySelectorAll(
        [
          // Opt-in via classes/attributes
          '[data-reveal]',
          '.reveal',
          '.reveal-left',
          '.reveal-right',
          '.reveal-up',
          '.reveal-zoom',
          // Sensible defaults across site
          'section',
          '.section-header',
          '.project-card',
          '.skill-category',
          '.timeline-item',
          '.certificate-card',
          '.info-item',
          '.contact-form',
          '.hero-title',
          '.hero-buttons',
          '.hero-stats .stat-item',
          '.about-card',
          '.profile-card',
          '.profile-stats .stat-item',
          '.skills-tags .skill-tag',
          '.project-tech .tech-tag',
        ].join(', ')
      )
    ) as HTMLElement[];

    animatedElements.forEach((el, index) => {
      // Respect explicit data-reveal direction if provided
      const explicit = (el.getAttribute('data-reveal') || '').toLowerCase();
      const hasDirectionClass =
        el.classList.contains('reveal-left') ||
        el.classList.contains('reveal-right') ||
        el.classList.contains('reveal-up') ||
        el.classList.contains('reveal-zoom');

      if (!hasDirectionClass) {
        if (explicit === 'left' || explicit === 'right' || explicit === 'up' || explicit === 'zoom') {
          el.classList.add(`reveal-${explicit}`);
        } else {
          // Default alternating pattern
          const useRight = index % 2 === 0;
          el.classList.add(useRight ? 'reveal-right' : 'reveal-left');
        }
      }
    });

    if (prefersReducedMotion) {
      animatedElements.forEach((el) => el.classList.add('in-view'));
      return;
    }

    this.intersectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const element = entry.target as HTMLElement;
            // Stagger within the same parent for nicer cascade
            const siblings = Array.from(
              element.parentElement?.children || []
            ) as HTMLElement[];
            const index = siblings.indexOf(element);
            const customDelay = element.getAttribute('data-delay');
            const delayMs = customDelay ? parseInt(customDelay, 10) : Math.min(index * 80, 600);
            if (!Number.isNaN(delayMs)) {
              element.style.animationDelay = `${delayMs}ms`;
            }
            element.classList.add('in-view');
            this.intersectionObserver?.unobserve(element);
          }
        });
      },
      {
        threshold: [0, 0.15, 0.4],
        rootMargin: '0px 0px -10% 0px',
      }
    );

    animatedElements.forEach((el) => this.intersectionObserver?.observe(el));

    // Enhance: custom cursor and magnetic buttons/tilt cards
    this.initCustomCursor();
    this.initTiltEffects();
    this.initParallax3D();
  }

  ngOnDestroy(): void {
    if (this.intersectionObserver) {
      this.intersectionObserver.disconnect();
    }
    if (this.cleanupScroll) {
      this.cleanupScroll();
    }
    this.cleanupFns.forEach((fn) => fn());
  }

  private initCustomCursor(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;

    const dot = document.createElement('div');
    const ring = document.createElement('div');
    dot.className = 'cursor-dot';
    ring.className = 'cursor-ring';
    document.body.appendChild(dot);
    document.body.appendChild(ring);

    let mouseX = 0, mouseY = 0;
    let ringX = 0, ringY = 0;

    const onMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
    };

    const raf = () => {
      ringX += (mouseX - ringX) * 0.15;
      ringY += (mouseY - ringY) * 0.15;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0)`;
      requestAnimationFrame(raf);
    };

    const onEnter = () => document.body.classList.add('cursor-active');
    const onLeave = () => document.body.classList.remove('cursor-active');

    window.addEventListener('mousemove', onMove);
    window.addEventListener('mouseenter', onEnter);
    window.addEventListener('mouseleave', onLeave);
    requestAnimationFrame(raf);

    this.cleanupFns.push(() => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('mouseenter', onEnter);
      window.removeEventListener('mouseleave', onLeave);
      dot.remove();
      ring.remove();
    });
  }

  private initTiltEffects(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    const tiltSelector = '.project-card, .btn, .skill-category, .tech-item';
    const elements = Array.from(document.querySelectorAll(tiltSelector)) as HTMLElement[];

    const handleEnter = (el: HTMLElement) => () => {
      el.style.transition = 'transform 120ms ease';
      el.style.willChange = 'transform';
      el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1.02)';
    };

    const handleMove = (el: HTMLElement) => (e: MouseEvent) => {
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const rotateX = Math.max(Math.min((+15 * dy) / (rect.height / 2), 15), -15);
      const rotateY = Math.max(Math.min((-15 * dx) / (rect.width / 2), 15), -15);
      el.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    };

    const handleLeave = (el: HTMLElement) => () => {
      el.style.transition = 'transform 220ms ease';
      el.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) scale(1)';
    };

    const listeners: Array<() => void> = [];
    elements.forEach((el) => {
      const onEnter = handleEnter(el);
      const onMove = handleMove(el);
      const onLeave = handleLeave(el);
      el.addEventListener('mouseenter', onEnter);
      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
      listeners.push(() => {
        el.removeEventListener('mouseenter', onEnter);
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
      });
    });

    this.cleanupFns.push(() => listeners.forEach((off) => off()));
  }

  private initParallax3D(): void {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    // Disable on touch devices to avoid jitter
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;

    const root = document.getElementById('site-3d');
    if (!root) return;

    const groups = Array.from(document.querySelectorAll('.parallax-group')) as HTMLElement[];
    if (groups.length === 0) return;

    let mouseX = 0, mouseY = 0;
    let targetRotX = 0, targetRotY = 0;

    const onMove = (e: MouseEvent) => {
      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      mouseX = (e.clientX - cx) / cx; // -1..1
      mouseY = (e.clientY - cy) / cy; // -1..1
      targetRotY = mouseX * 4; // yaw
      targetRotX = -mouseY * 4; // pitch
    };

    // Remove Z/rotation on the whole site to avoid text blurring
    const onScroll = () => { /* no-op; keep for cleanup */ };

    const raf = () => {
      // Move groups by depth (2D only)
      groups.forEach((el) => {
        const depth = parseFloat(el.getAttribute('data-depth') || '0');
        const tx = -mouseX * depth * 20;
        const ty = -mouseY * depth * 20;
        el.style.transform = `translate3d(${tx.toFixed(1)}px, ${ty.toFixed(1)}px, 0)`;
      });

      requestAnimationFrame(raf);
    };

    window.addEventListener('mousemove', onMove);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    requestAnimationFrame(raf);

    this.cleanupFns.push(() => {
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('scroll', onScroll as EventListener);
    });
  }
}
