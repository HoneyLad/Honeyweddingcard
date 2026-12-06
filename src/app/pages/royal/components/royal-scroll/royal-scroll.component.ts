import {
  AfterViewInit,
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  ViewChild,
  inject,
  input,
  signal,
} from '@angular/core';
import { InviteLang, KANKOTRI_DATA } from '../../../../data/kankotri.data';

@Component({
  selector: 'app-royal-scroll',
  standalone: true,
  imports: [],
  templateUrl: './royal-scroll.component.html',
  styleUrl: './royal-scroll.component.scss',
})
export class RoyalScrollComponent implements AfterViewInit, OnDestroy {
  readonly lang = input.required<InviteLang>();
  protected readonly data = KANKOTRI_DATA;
  protected readonly upperUnrolled = signal(false);
  protected readonly lowerUnrolled = signal(false);

  @ViewChild('upperScroll', { static: true })
  private readonly upperScroll!: ElementRef<HTMLElement>;

  @ViewChild('lowerScroll', { static: true })
  private readonly lowerScroll!: ElementRef<HTMLElement>;

  private readonly ngZone = inject(NgZone);
  private cleanupFns: Array<() => void> = [];
  private timers: Array<ReturnType<typeof setTimeout>> = [];

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') {
      this.upperUnrolled.set(true);
      this.lowerUnrolled.set(true);
      return;
    }

    this.watchPatrika(this.upperScroll.nativeElement, 0.74, 420, true, () => {
      this.upperUnrolled.set(true);

      // Start watching Lekhan Patra 2 after Patrika 1 has mostly unrolled and pushed it down
      const lowerTimer = setTimeout(() => {
        this.watchPatrika(this.lowerScroll.nativeElement, 0.78, 420, false, () => {
          this.lowerUnrolled.set(true);
        });
      }, 1500);
      this.timers.push(lowerTimer);
    });
  }

  ngOnDestroy(): void {
    for (const timer of this.timers) {
      clearTimeout(timer);
    }
    this.timers = [];
    for (const fn of this.cleanupFns) {
      fn();
    }
    this.cleanupFns = [];
  }

  private watchPatrika(
    element: HTMLElement,
    viewportRatio: number,
    pauseMs: number,
    requireScroll: boolean,
    onReveal: () => void
  ): void {
    let triggered = false;
    let observer: IntersectionObserver | null = null;
    let removeListeners: (() => void) | null = null;

    const cleanup = () => {
      observer?.disconnect();
      observer = null;
      removeListeners?.();
      removeListeners = null;
    };

    const scheduleOpen = () => {
      if (triggered) {
        return;
      }
      triggered = true;
      cleanup();
      const timer = setTimeout(() => {
        this.ngZone.run(onReveal);
      }, pauseMs);
      this.timers.push(timer);
    };

    const checkPosition = () => {
      if (triggered || document.body.style.overflow === 'hidden') {
        return;
      }
      if (requireScroll && window.scrollY <= 24) {
        return;
      }
      const rect = element.getBoundingClientRect();
      if (rect.top <= window.innerHeight * viewportRatio && rect.bottom >= 0) {
        scheduleOpen();
      }
    };

    if (typeof IntersectionObserver !== 'undefined') {
      observer = new IntersectionObserver(
        (entries) => {
          if (triggered || document.body.style.overflow === 'hidden') {
            return;
          }
          for (const entry of entries) {
            if (entry.isIntersecting) {
              checkPosition();
            }
          }
        },
        { threshold: [0.05, 0.25, 0.5], rootMargin: '0px 0px -18% 0px' }
      );
      observer.observe(element);
    }

    this.ngZone.runOutsideAngular(() => {
      window.addEventListener('scroll', checkPosition, { passive: true });
      window.addEventListener('resize', checkPosition, { passive: true });
      window.addEventListener('royal-gate-opened', checkPosition);
      removeListeners = () => {
        window.removeEventListener('scroll', checkPosition);
        window.removeEventListener('resize', checkPosition);
        window.removeEventListener('royal-gate-opened', checkPosition);
      };
    });

    this.cleanupFns.push(cleanup);
    requestAnimationFrame(() => checkPosition());
  }
}
