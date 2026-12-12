import { Component, HostListener, effect, input, output, signal } from '@angular/core';
import { InviteLang } from '../../../../data/raj-kankotri.data';
import { RajGalleryPhoto } from '../../../raj-shared/raj-invite.utils';
import { isImageDecoded, markImageDecoded, warmGalleryImages } from '../../raj-v2-preload';

@Component({
  selector: 'app-raj-v2-lightbox',
  standalone: true,
  template: `
    @if (photo(); as item) {
      <div
        class="lb-backdrop"
        [class.theme-v2]="theme() === 'v2'"
        (click)="closed.emit()"
        (touchstart)="onTouchStart($event)"
        (touchend)="onTouchEnd($event)"
        role="dialog"
        aria-modal="true"
        [attr.aria-label]="lang() === 'gu' ? item.captionGu : item.captionEn"
      >
        <div class="lb-card" (click)="$event.stopPropagation()">
          <button
            type="button"
            class="lb-close"
            (click)="closed.emit()"
            [attr.aria-label]="lang() === 'gu' ? 'બંધ કરો' : 'Close photo'"
          >
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
              <path
                d="M2.25 2.25L9.75 9.75M9.75 2.25L2.25 9.75"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
              />
            </svg>
          </button>

          <div class="lb-img-frame">
            @if (isLoading()) {
              <div class="lb-loading" aria-live="polite">
                <span class="lb-spinner" aria-hidden="true"></span>
                <span>{{ lang() === 'gu' ? 'ફોટો લોડ થાય છે...' : 'Loading photo...' }}</span>
              </div>
            }

            <img
              [src]="item.src"
              [alt]="lang() === 'gu' ? item.captionGu : item.captionEn"
              class="lb-img"
              [class.is-ready]="!isLoading()"
              decoding="async"
              fetchpriority="high"
              (load)="onImageLoaded(item.src)"
              (error)="onImageError(item.src)"
            />
          </div>

          <div class="lb-footer">
            <p class="lb-caption">
              {{ lang() === 'gu' ? item.captionGu : item.captionEn }}
            </p>
            <div class="lb-controls">
              <button type="button" class="lb-nav-btn" (click)="step.emit(-1)">
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path
                    d="M7.5 2.25L3.75 6L7.5 9.75"
                    stroke="currentColor"
                    stroke-width="1.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
                <span>{{ lang() === 'gu' ? 'પાછળ' : 'Prev' }}</span>
              </button>
              <span class="lb-counter">{{ currentIndex() + 1 }} / {{ total() }}</span>
              <button type="button" class="lb-nav-btn" (click)="step.emit(1)">
                <span>{{ lang() === 'gu' ? 'આગળ' : 'Next' }}</span>
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" aria-hidden="true">
                  <path
                    d="M4.5 2.25L8.25 6L4.5 9.75"
                    stroke="currentColor"
                    stroke-width="1.4"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    }
  `,
  styles: [
    `
      .lb-backdrop {
        position: fixed;
        inset: 0;
        z-index: 1100;
        background: rgba(20, 17, 15, 0.9);
        backdrop-filter: blur(8px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        animation: lbFade 0.25s ease;
      }

      .lb-backdrop.theme-v2 {
        background: rgba(12, 23, 39, 0.92);
      }

      @keyframes lbFade {
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      @keyframes lbSpin {
        to {
          transform: rotate(360deg);
        }
      }

      .lb-card {
        position: relative;
        width: 100%;
        max-width: 780px;
        background: #faf7f1;
        border: 1px solid rgba(154, 123, 79, 0.45);
        border-radius: 6px;
        padding: 14px 14px 16px;
        box-shadow: 0 28px 70px rgba(0, 0, 0, 0.48);
      }

      .theme-v2 .lb-card {
        background: #fbf8f1;
        border-color: #a67c37;
      }

      .lb-close {
        position: absolute;
        top: 10px;
        right: 10px;
        z-index: 4;
        width: 34px;
        height: 34px;
        border-radius: 9999px;
        border: 1px solid rgba(30, 27, 24, 0.2);
        background: rgba(250, 247, 241, 0.92);
        color: #1e1b18;
        cursor: pointer;
        font-size: 0.9rem;
        display: grid;
        place-items: center;
      }

      .lb-img-frame {
        position: relative;
        width: 100%;
        min-height: clamp(240px, 48dvh, 440px);
        max-height: 68dvh;
        display: flex;
        align-items: center;
        justify-content: center;
        background: #faf7f1;
        border-radius: 4px;
        overflow: hidden;
      }

      .lb-loading {
        position: absolute;
        z-index: 2;
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 8px;
        font-size: 0.8rem;
        color: #5a4636;
        pointer-events: none;
      }

      .lb-spinner {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        border: 2px solid rgba(154, 123, 79, 0.25);
        border-top-color: #8a642c;
        animation: lbSpin 0.75s linear infinite;
      }

      .lb-img {
        position: relative;
        z-index: 1;
        width: 100%;
        max-height: 68dvh;
        object-fit: contain;
        display: block;
        opacity: 0;
        transition: none;
      }

      .lb-img.is-ready {
        opacity: 1;
        transition: opacity 0.16s ease;
      }

      .lb-footer {
        padding-top: 12px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        text-align: center;
        gap: 10px;
      }

      .lb-caption {
        margin: 0;
        font-family: 'Cormorant Garamond', 'Noto Serif Gujarati', serif;
        font-size: 1.08rem;
        font-weight: 600;
        color: #241b1d;
        text-align: center;
      }

      .lb-controls {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
      }

      .lb-counter {
        font-size: 0.8rem;
        color: #6b5e57;
        font-variant-numeric: tabular-nums;
      }

      .lb-nav-btn {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        background: transparent;
        border: 1px solid rgba(30, 27, 24, 0.25);
        color: #1e1b18;
        border-radius: 9999px;
        padding: 5px 14px;
        font-size: 0.8rem;
        font-weight: 600;
        cursor: pointer;
        transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease;
      }

      .lb-nav-btn:hover {
        background: #7a1c24;
        border-color: #7a1c24;
        color: #faf7f1;
      }

      .theme-v2 .lb-nav-btn:hover {
        background: #132238;
        border-color: #132238;
      }
    `,
  ],
})
export class RajV2LightboxComponent {
  readonly photos = input<readonly RajGalleryPhoto[]>([]);
  readonly photo = input<RajGalleryPhoto | null>(null);
  readonly currentIndex = input<number>(0);
  readonly total = input<number>(0);
  readonly lang = input.required<InviteLang>();
  readonly theme = input<'v1' | 'v2'>('v1');

  readonly closed = output<void>();
  readonly step = output<number>();

  protected readonly isLoading = signal(false);

  private touchStartX: number | null = null;

  constructor() {
    effect(() => {
      const current = this.photo();
      const idx = this.currentIndex();
      const all = this.photos();
      if (!current) {
        this.isLoading.set(false);
        return;
      }
      this.isLoading.set(!isImageDecoded(current.src));
      if (all.length > 0) {
        warmGalleryImages(
          all.map((p) => p.src),
          idx
        );
      }
    });
  }

  protected onImageLoaded(loadedUrl: string): void {
    markImageDecoded(loadedUrl);
    if (this.photo()?.src === loadedUrl) {
      this.isLoading.set(false);
    }
  }

  protected onImageError(failedUrl: string): void {
    if (this.photo()?.src === failedUrl) {
      this.isLoading.set(false);
    }
  }

  protected onTouchStart(event: TouchEvent): void {
    if (event.touches.length === 1) {
      this.touchStartX = event.touches[0].clientX;
    }
  }

  protected onTouchEnd(event: TouchEvent): void {
    if (this.touchStartX === null || event.changedTouches.length === 0) {
      this.touchStartX = null;
      return;
    }
    const deltaX = event.changedTouches[0].clientX - this.touchStartX;
    this.touchStartX = null;
    if (Math.abs(deltaX) >= 42) {
      this.step.emit(deltaX < 0 ? 1 : -1);
    }
  }

  @HostListener('document:keydown.escape')
  protected handleEscape(): void {
    if (this.photo()) {
      this.closed.emit();
    }
  }

  @HostListener('document:keydown.arrowleft')
  protected handlePrev(): void {
    if (this.photo()) {
      this.step.emit(-1);
    }
  }

  @HostListener('document:keydown.arrowright')
  protected handleNext(): void {
    if (this.photo()) {
      this.step.emit(1);
    }
  }
}
