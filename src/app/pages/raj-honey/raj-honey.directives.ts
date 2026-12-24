import {
  AfterViewInit,
  Directive,
  ElementRef,
  Input,
  NgZone,
  OnDestroy,
  inject,
} from '@angular/core';

type RevealVariant = 'up' | 'fade' | 'zoom' | 'left' | 'right';

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

/**
 * Self-contained scroll reveal — applies inline styles directly so it needs
 * no global CSS and cannot affect any other page.
 */
@Directive({
  selector: '[honeyReveal]',
  standalone: true,
})
export class HoneyRevealDirective implements AfterViewInit, OnDestroy {
  @Input() honeyReveal: RevealVariant | '' = 'up';
  @Input() revealDelay = 0;
  @Input() revealDuration = 900;

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);
  private observer: IntersectionObserver | null = null;
  private cleanup: (() => void) | null = null;
  private revealed = false;

  ngAfterViewInit(): void {
    const node = this.el.nativeElement;

    if (prefersReducedMotion() || typeof IntersectionObserver === 'undefined') {
      node.style.opacity = '1';
      node.style.transform = 'none';
      return;
    }

    node.style.opacity = '0';
    node.style.willChange = 'opacity, transform';
    node.style.transform = this.hiddenTransform();
    node.style.transition =
      `opacity ${this.revealDuration}ms cubic-bezier(0.22, 1, 0.36, 1) ${this.revealDelay}ms,` +
      ` transform ${this.revealDuration}ms cubic-bezier(0.19, 1, 0.22, 1) ${this.revealDelay}ms`;

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            this.reveal();
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -8% 0px' }
    );
    this.observer.observe(node);

    this.zone.runOutsideAngular(() => {
      const check = () => {
        const rect = node.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.92 && rect.bottom >= 0) {
          this.reveal();
        }
      };
      window.addEventListener('honey-opened', check);
      this.cleanup = () => window.removeEventListener('honey-opened', check);
      requestAnimationFrame(check);
    });
  }

  private hiddenTransform(): string {
    switch (this.honeyReveal) {
      case 'fade':
        return 'none';
      case 'zoom':
        return 'scale(0.9)';
      case 'left':
        return 'translateX(-42px)';
      case 'right':
        return 'translateX(42px)';
      default:
        return 'translateY(34px)';
    }
  }

  private reveal(): void {
    if (this.revealed) {
      return;
    }
    this.revealed = true;
    const node = this.el.nativeElement;
    node.style.opacity = '1';
    node.style.transform = 'none';
    window.setTimeout(() => {
      node.style.willChange = 'auto';
    }, this.revealDuration + this.revealDelay + 60);
    this.teardown();
  }

  ngOnDestroy(): void {
    this.teardown();
  }

  private teardown(): void {
    this.observer?.disconnect();
    this.observer = null;
    this.cleanup?.();
    this.cleanup = null;
  }
}

/**
 * Lightweight parallax — translates the host vertically as it scrolls through
 * the viewport. Runs outside Angular and is disabled for reduced motion.
 */
@Directive({
  selector: '[honeyParallax]',
  standalone: true,
})
export class HoneyParallaxDirective implements AfterViewInit, OnDestroy {
  @Input() honeyParallax = 0.18;

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);
  private cleanup: (() => void) | null = null;
  private ticking = false;

  ngAfterViewInit(): void {
    if (prefersReducedMotion() || typeof window === 'undefined') {
      return;
    }
    const node = this.el.nativeElement;
    node.style.willChange = 'transform';

    this.zone.runOutsideAngular(() => {
      const update = () => {
        this.ticking = false;
        const rect = node.getBoundingClientRect();
        const viewH = window.innerHeight;
        if (rect.bottom < -viewH || rect.top > viewH * 2) {
          return;
        }
        const mid = rect.top + rect.height / 2;
        const offset = (mid - viewH / 2) * -this.honeyParallax;
        node.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
      };
      const onScroll = () => {
        if (!this.ticking) {
          this.ticking = true;
          requestAnimationFrame(update);
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('resize', onScroll, { passive: true });
      this.cleanup = () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('resize', onScroll);
      };
      update();
    });
  }

  ngOnDestroy(): void {
    this.cleanup?.();
    this.cleanup = null;
  }
}
