import { AfterViewInit, Directive, ElementRef, Input, NgZone, OnDestroy, inject } from '@angular/core';

@Directive({
  selector: '[appRajReveal]',
  standalone: true,
})
export class RajRevealDirective implements AfterViewInit, OnDestroy {
  @Input() revealDelayMs = 0;
  @Input() revealThreshold = 0.04;

  private readonly el = inject(ElementRef<HTMLElement>);
  private readonly ngZone = inject(NgZone);
  private observer: IntersectionObserver | null = null;
  private cleanupExtra: (() => void) | null = null;

  ngAfterViewInit(): void {
    const node = this.el.nativeElement;
    node.classList.add('raj-reveal');
    if (this.revealDelayMs > 0) {
      node.style.setProperty('--raj-delay', `${this.revealDelayMs}ms`);
    }

    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
      node.classList.add('is-revealed');
      return;
    }

    const isLocked = (): boolean => document.body.style.overflow === 'hidden';

    const revealIfVisible = (): void => {
      if (isLocked()) {
        return;
      }
      const rect = node.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.94 && rect.bottom >= -40) {
        node.classList.add('is-revealed');
        this.teardown();
      }
    };

    this.observer = new IntersectionObserver(
      (entries) => {
        if (isLocked()) {
          return;
        }
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.classList.add('is-revealed');
            this.teardown();
          }
        }
      },
      { threshold: this.revealThreshold, rootMargin: '0px 0px -16px 0px' }
    );
    this.observer.observe(node);

    this.ngZone.runOutsideAngular(() => {
      const onTrigger = () => revealIfVisible();
      window.addEventListener('scroll', onTrigger, { passive: true });
      window.addEventListener('raj-cover-opened', onTrigger);
      this.cleanupExtra = () => {
        window.removeEventListener('scroll', onTrigger);
        window.removeEventListener('raj-cover-opened', onTrigger);
      };
    });

    requestAnimationFrame(() => revealIfVisible());
  }

  ngOnDestroy(): void {
    this.teardown();
  }

  private teardown(): void {
    this.observer?.disconnect();
    this.observer = null;
    this.cleanupExtra?.();
    this.cleanupExtra = null;
  }
}
