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
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';

@Component({
  selector: 'app-raj-v1-scroll',
  standalone: true,
  templateUrl: './raj-v1-scroll.component.html',
  styleUrl: './raj-v1-scroll.component.scss',
})
export class RajV1ScrollComponent implements AfterViewInit, OnDestroy {
  readonly lang = input.required<InviteLang>();

  protected readonly data = RAJ_KANKOTRI_DATA;
  protected readonly stage1Open = signal(false);
  protected readonly stage2Open = signal(false);
  protected readonly stage3Open = signal(false);
  protected readonly mobileEldersOpen = signal(false);

  @ViewChild('anchor1', { static: true }) private anchor1!: ElementRef<HTMLElement>;
  @ViewChild('anchor2', { static: true }) private anchor2!: ElementRef<HTMLElement>;
  @ViewChild('anchor3', { static: true }) private anchor3!: ElementRef<HTMLElement>;

  private readonly ngZone = inject(NgZone);
  private observers: IntersectionObserver[] = [];
  private removeScroll: (() => void) | null = null;

  protected toggleMobileElders(): void {
    this.mobileEldersOpen.update((v) => !v);
  }

  ngAfterViewInit(): void {
    if (typeof window === 'undefined') {
      this.stage1Open.set(true);
      this.stage2Open.set(true);
      this.stage3Open.set(true);
      return;
    }

    const targets = [
      { el: this.anchor1.nativeElement, setter: this.stage1Open },
      { el: this.anchor2.nativeElement, setter: this.stage2Open },
      { el: this.anchor3.nativeElement, setter: this.stage3Open },
    ];

    const checkAll = () => {
      const limit = window.innerHeight * 0.9;
      for (const item of targets) {
        if (!item.setter()) {
          const rect = item.el.getBoundingClientRect();
          if (rect.top <= limit && rect.bottom >= -50) {
            item.setter.set(true);
          }
        }
      }
    };

    if (typeof IntersectionObserver !== 'undefined') {
      for (const item of targets) {
        const obs = new IntersectionObserver(
          (entries) => {
            if (entries.some((e) => e.isIntersecting)) {
              this.ngZone.run(() => item.setter.set(true));
              obs.disconnect();
            }
          },
          { threshold: 0.02, rootMargin: '0px 0px -8% 0px' }
        );
        obs.observe(item.el);
        this.observers.push(obs);
      }
    }

    this.ngZone.runOutsideAngular(() => {
      const onScroll = () => this.ngZone.run(checkAll);
      window.addEventListener('scroll', onScroll, { passive: true });
      window.addEventListener('raj-cover-opened', onScroll);
      this.removeScroll = () => {
        window.removeEventListener('scroll', onScroll);
        window.removeEventListener('raj-cover-opened', onScroll);
      };
    });

    requestAnimationFrame(checkAll);
  }

  ngOnDestroy(): void {
    for (const obs of this.observers) {
      obs.disconnect();
    }
    this.observers = [];
    this.removeScroll?.();
    this.removeScroll = null;
  }
}
