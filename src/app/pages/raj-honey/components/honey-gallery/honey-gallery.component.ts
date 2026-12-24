import {
  Component,
  OnDestroy,
  OnInit,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { InviteLang } from '../../../../data/raj-kankotri.data';
import { RAJ_ENGAGEMENT_PHOTOS, formatDigitDisplay } from '../../../raj-shared/raj-invite.utils';
import { HoneyRevealDirective } from '../../raj-honey.directives';
import { HoneyOrnamentComponent } from '../honey-ornament/honey-ornament.component';

export type GalleryViewMode = 'stage' | 'mosaic';

@Component({
  selector: 'app-honey-gallery',
  standalone: true,
  imports: [HoneyRevealDirective, HoneyOrnamentComponent],
  templateUrl: './honey-gallery.component.html',
  styleUrl: './honey-gallery.component.scss',
})
export class HoneyGalleryComponent implements OnInit, OnDestroy {
  readonly lang = input.required<InviteLang>();
  readonly openPhoto = output<number>();

  protected readonly photos = RAJ_ENGAGEMENT_PHOTOS;
  protected readonly activeIndex = signal(0);
  protected readonly viewMode = signal<GalleryViewMode>('stage');
  protected readonly isAutoPlaying = signal(true);
  protected readonly isHovered = signal(false);

  private autoTimer: ReturnType<typeof setInterval> | null = null;
  private dragStartX: number | null = null;

  protected readonly activePhoto = computed(() => this.photos[this.activeIndex()]);

  protected readonly counterText = computed(() => {
    const l = this.lang();
    const cur = formatDigitDisplay(String(this.activeIndex() + 1).padStart(2, '0'), l);
    const tot = formatDigitDisplay(String(this.photos.length).padStart(2, '0'), l);
    return `${cur} / ${tot}`;
  });

  ngOnInit(): void {
    if (typeof window === 'undefined') {
      return;
    }
    const reduced =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      this.isAutoPlaying.set(false);
      return;
    }
    this.autoTimer = setInterval(() => {
      if (this.isAutoPlaying() && !this.isHovered() && this.viewMode() === 'stage') {
        this.stepSlide(1);
      }
    }, 4500);
  }

  ngOnDestroy(): void {
    if (this.autoTimer !== null) {
      clearInterval(this.autoTimer);
      this.autoTimer = null;
    }
  }

  protected setViewMode(mode: GalleryViewMode): void {
    this.viewMode.set(mode);
  }

  protected toggleAutoPlay(): void {
    this.isAutoPlaying.update((v) => !v);
  }

  protected selectSlide(index: number): void {
    if (index === this.activeIndex()) {
      this.openPhoto.emit(index);
      return;
    }
    this.activeIndex.set(index);
  }

  protected stepSlide(delta: number): void {
    const len = this.photos.length;
    this.activeIndex.update((i) => (i + delta + len) % len);
  }

  protected onStagePointerDown(event: PointerEvent): void {
    this.dragStartX = event.clientX;
  }

  protected onStagePointerUp(event: PointerEvent): void {
    if (this.dragStartX === null) {
      return;
    }
    const dx = event.clientX - this.dragStartX;
    this.dragStartX = null;
    if (Math.abs(dx) > 42) {
      this.stepSlide(dx < 0 ? 1 : -1);
    }
  }

  protected getSignedOffset(index: number): number {
    const len = this.photos.length;
    let diff = index - this.activeIndex();
    if (diff > len / 2) {
      diff -= len;
    } else if (diff < -len / 2) {
      diff += len;
    }
    return diff;
  }

  protected getCardTransform(index: number): string {
    const offset = this.getSignedOffset(index);
    const abs = Math.abs(offset);
    if (abs === 0) {
      return 'translate3d(0, 0, 0) scale(1) rotateY(0deg)';
    }
    const sign = offset < 0 ? -1 : 1;
    const xPct = sign * (abs === 1 ? 66 : abs === 2 ? 118 : 155);
    const scale = abs === 1 ? 0.8 : abs === 2 ? 0.64 : 0.5;
    const rotY = sign * (abs === 1 ? -16 : -26);
    const yPx = abs * 10;
    return `translate3d(${xPct}%, ${yPx}px, 0) scale(${scale}) rotateY(${rotY}deg)`;
  }

  protected getCardOpacity(index: number): number {
    const abs = Math.abs(this.getSignedOffset(index));
    if (abs === 0) return 1;
    if (abs === 1) return 0.78;
    if (abs === 2) return 0.42;
    return 0;
  }

  protected isCardHidden(index: number): boolean {
    return Math.abs(this.getSignedOffset(index)) > 2;
  }

  protected getCardZIndex(index: number): number {
    const abs = Math.abs(this.getSignedOffset(index));
    return 20 - abs;
  }
}
