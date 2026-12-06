import { Directive, ElementRef, Input, NgZone, OnDestroy, OnInit, inject } from '@angular/core';

@Directive({
  selector: '[appRoyalReveal]',
  standalone: true,
})
export class RoyalRevealDirective implements OnInit, OnDestroy {
  @Input() revealThreshold = 0.14;
  @Input() revealDelayMs = 0;

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly ngZone = inject(NgZone);
  private observer: IntersectionObserver | null = null;
  private cleanupListeners: (() => void) | null = null;

  ngOnInit(): void {
    const node = this.el.nativeElement;
    node.classList.add('royal-reveal');
    if (this.revealDelayMs > 0) {
      node.style.setProperty('--reveal-delay', `${this.revealDelayMs}ms`);
    }

    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      node.classList.add('is-visible');
      return;
    }

    const isGateLocked = (): boolean => document.body.style.overflow === 'hidden';

    const revealIfReady = (): boolean => {
      if (isGateLocked()) {
        return false;
      }
      const rect = node.getBoundingClientRect();
      const viewportH = window.innerHeight || document.documentElement.clientHeight;
      if (rect.top <= viewportH * 0.92 && rect.bottom >= 16) {
        node.classList.add('is-visible');
        this.teardown();
        return true;
      }
      return false;
    };

    const threshold = Math.min(this.revealThreshold, 0.08);
    this.observer = new IntersectionObserver(
      (entries) => {
        if (isGateLocked()) {
          return;
        }
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.classList.add('is-visible');
            this.teardown();
          }
        }
      },
      { threshold, rootMargin: '0px 0px -12px 0px' }
    );
    this.observer.observe(node);

    this.ngZone.runOutsideAngular(() => {
      const check = () => {
        revealIfReady();
      };
      window.addEventListener('scroll', check, { passive: true });
      window.addEventListener('resize', check, { passive: true });
      window.addEventListener('royal-gate-opened', check);
      this.cleanupListeners = () => {
        window.removeEventListener('scroll', check);
        window.removeEventListener('resize', check);
        window.removeEventListener('royal-gate-opened', check);
      };
    });

    requestAnimationFrame(() => revealIfReady());
  }

  ngOnDestroy(): void {
    this.teardown();
  }

  private teardown(): void {
    this.observer?.disconnect();
    this.observer = null;
    this.cleanupListeners?.();
    this.cleanupListeners = null;
  }
}
