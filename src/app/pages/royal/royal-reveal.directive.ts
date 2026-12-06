import { Directive, ElementRef, Input, OnDestroy, OnInit, inject } from '@angular/core';

@Directive({
  selector: '[appRoyalReveal]',
  standalone: true,
})
export class RoyalRevealDirective implements OnInit, OnDestroy {
  @Input() revealThreshold = 0.14;
  @Input() revealDelayMs = 0;

  private readonly el = inject(ElementRef<HTMLElement>);
  private observer: IntersectionObserver | null = null;

  ngOnInit(): void {
    const node = this.el.nativeElement;
    node.classList.add('royal-reveal');
    if (this.revealDelayMs > 0) {
      node.style.setProperty('--reveal-delay', `${this.revealDelayMs}ms`);
    }

    if (typeof IntersectionObserver === 'undefined') {
      node.classList.add('is-visible');
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            node.classList.add('is-visible');
            this.observer?.unobserve(node);
          }
        }
      },
      { threshold: this.revealThreshold, rootMargin: '0px 0px -36px 0px' }
    );
    this.observer.observe(node);
  }

  ngOnDestroy(): void {
    this.observer?.disconnect();
  }
}
