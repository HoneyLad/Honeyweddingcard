import { Component, HostListener, input, output } from '@angular/core';
import { InviteLang } from '../../data/raj-kankotri.data';
import { RajGalleryPhoto } from './raj-invite.utils';

@Component({
  selector: 'app-raj-lightbox',
  standalone: true,
  template: `
    @if (photo(); as item) {
      <div
        class="lb-backdrop"
        [class.theme-v2]="theme() === 'v2'"
        (click)="closed.emit()"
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
            ✕
          </button>

          <img
            [src]="item.src"
            [alt]="lang() === 'gu' ? item.captionGu : item.captionEn"
            class="lb-img"
          />

          <div class="lb-footer">
            <p class="lb-caption">
              {{ lang() === 'gu' ? item.captionGu : item.captionEn }}
            </p>
            <div class="lb-controls">
              <button type="button" class="lb-nav-btn" (click)="step.emit(-1)">
                ← {{ lang() === 'gu' ? 'પાછળ' : 'Prev' }}
              </button>
              <span class="lb-counter">{{ currentIndex() + 1 }} / {{ total() }}</span>
              <button type="button" class="lb-nav-btn" (click)="step.emit(1)">
                {{ lang() === 'gu' ? 'આગળ' : 'Next' }} →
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

      .lb-img {
        width: 100%;
        max-height: 70dvh;
        object-fit: contain;
        border-radius: 3px;
        background: #141210;
      }

      .lb-footer {
        padding-top: 12px;
        display: flex;
        align-items: center;
        justify-content: space-between;
        flex-wrap: wrap;
        gap: 10px;
      }

      .lb-caption {
        margin: 0;
        font-family: 'Cormorant Garamond', 'Noto Serif Gujarati', serif;
        font-size: 1.08rem;
        font-weight: 600;
        color: #241b1d;
      }

      .lb-controls {
        display: flex;
        align-items: center;
        gap: 10px;
      }

      .lb-counter {
        font-size: 0.8rem;
        color: #6b5e57;
        font-variant-numeric: tabular-nums;
      }

      .lb-nav-btn {
        background: transparent;
        border: 1px solid rgba(30, 27, 24, 0.25);
        color: #1e1b18;
        border-radius: 9999px;
        padding: 5px 13px;
        font-size: 0.8rem;
        font-weight: 600;
        cursor: pointer;
        transition: background-color 0.2s ease, color 0.2s ease;
      }

      .lb-nav-btn:hover {
        background: #6b213a;
        border-color: #6b213a;
        color: #faf7f1;
      }

      .theme-v2 .lb-nav-btn:hover {
        background: #132238;
        border-color: #132238;
      }
    `,
  ],
})
export class RajLightboxComponent {
  readonly photo = input<RajGalleryPhoto | null>(null);
  readonly currentIndex = input<number>(0);
  readonly total = input<number>(0);
  readonly lang = input.required<InviteLang>();
  readonly theme = input<'v1' | 'v2'>('v1');

  readonly closed = output<void>();
  readonly step = output<number>();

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
