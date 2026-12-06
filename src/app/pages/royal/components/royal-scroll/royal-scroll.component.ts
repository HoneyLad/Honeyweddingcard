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
  protected readonly unrolled = signal(false);

  @ViewChild('scrollAnchor', { static: true })
  private readonly scrollAnchor!: ElementRef<HTMLElement>;

  private readonly ngZone = inject(NgZone);
  private observer: IntersectionObserver | null = null;
  private removeScrollListener: (() => void) | null = null;

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') {
      this.unrolled.set(true);
      return;
    }

    const triggerCheck = (): boolean => {
      const rect = this.scrollAnchor.nativeElement.getBoundingClientRect();
      if (rect.top <= window.innerHeight * 0.88 && rect.bottom >= 0) {
        this.unrolled.set(true);
        this.cleanupListeners();
        return true;
      }
      return false;
    };

    if (typeof IntersectionObserver !== 'undefined') {
      this.observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              this.ngZone.run(() => {
                this.unrolled.set(true);
                this.cleanupListeners();
              });
            }
          }
        },
        { threshold: 0.02, rootMargin: '0px 0px -10% 0px' }
      );
      this.observer.observe(this.scrollAnchor.nativeElement);
    }

    // Fallback scroll listener guarantees unrolling even during rapid flick-scrolls
    this.ngZone.runOutsideAngular(() => {
      const onScroll = () => {
        const rect = this.scrollAnchor.nativeElement.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.88 && rect.bottom >= 0) {
          this.ngZone.run(() => triggerCheck());
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      this.removeScrollListener = () => window.removeEventListener('scroll', onScroll);
    });

    // If page starts scrolled to the scroll section, open smoothly right after paint
    requestAnimationFrame(() => triggerCheck());
  }

  ngOnDestroy(): void {
    this.cleanupListeners();
  }

  private cleanupListeners(): void {
    this.observer?.disconnect();
    this.observer = null;
    this.removeScrollListener?.();
    this.removeScrollListener = null;
  }
}
