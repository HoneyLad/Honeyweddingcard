import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-wedding-calendar-modal',
  standalone: true,
  template: `
    <div class="cal-backdrop" (click)="closeModal.emit()" role="dialog" aria-modal="true" aria-label="Wedding Calendar">
      <div class="cal-card" (click)="$event.stopPropagation()">
        <button type="button" class="cal-close-btn" (click)="closeModal.emit()" aria-label="Close calendar">✕</button>

        <p class="cal-kicker">
          {{ lang() === 'gu' ? 'શુભ વિવાહ તારીખ · SAVE THE DATE' : 'SAVE THE WEDDING DATE' }}
        </p>
        <h3 class="cal-month-title">
          {{ lang() === 'gu' ? 'ફેબ્રુઆરી ૨૦૨૭' : 'February 2027' }}
        </h3>

        <div class="cal-weekdays" aria-hidden="true">
          @for (day of weekdays(); track day) {
            <span>{{ day }}</span>
          }
        </div>

        <div class="cal-grid">
          <!-- Feb 1, 2027 is Monday (1 blank slot for Sunday) -->
          <span class="cal-empty"></span>

          @for (d of days; track d.num) {
            <div
              class="cal-day"
              [class.is-wedding]="d.num === 22"
              [class.is-ceremony]="d.num === 20 || d.num === 21"
              [attr.title]="d.num === 22 ? (lang() === 'gu' ? 'શુભ વિવાહ' : 'Wedding Day') : ''"
            >
              @if (d.num === 22) {
                <span class="wedding-ring-badge" aria-hidden="true">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="11" fill="#fff9eb" stroke="#d4a243" stroke-width="1.5"/>
                    <!-- Mango leaves -->
                    <path d="M8.5 10.5C6.5 8.5 6 6.5 7 5.5C8 6.5 9.5 8 10.5 10" fill="#2e6f40"/>
                    <path d="M15.5 10.5C17.5 8.5 18 6.5 17 5.5C16 6.5 14.5 8 13.5 10" fill="#2e6f40"/>
                    <!-- Coconut -->
                    <circle cx="12" cy="8.2" r="2.6" fill="#8b4513"/>
                    <!-- Kalash pot -->
                    <path d="M8.2 11.2C7.2 12.6 7 14.8 8.2 16.8C9.2 18.2 10.5 18.8 12 18.8C13.5 18.8 14.8 18.2 15.8 16.8C17 14.8 16.8 12.6 15.8 11.2H8.2Z" fill="#d4a243" stroke="#7a1c24" stroke-width="0.9"/>
                    <!-- Kalash rim & swastik/tilak -->
                    <rect x="8.5" y="10" width="7" height="1.6" rx="0.8" fill="#f7df9c" stroke="#7a1c24" stroke-width="0.7"/>
                    <circle cx="12" cy="14.6" r="1" fill="#7a1c24"/>
                  </svg>
                </span>
              }
              <span class="day-num">{{ lang() === 'gu' ? d.gu : d.num }}</span>
              @if (d.num === 22) {
                <span class="day-tag">{{ lang() === 'gu' ? 'લગ્ન' : 'WED' }}</span>
              } @else if (d.num === 20 || d.num === 21) {
                <span class="ceremony-dot" aria-hidden="true"></span>
              }
            </div>
          }
        </div>

        <div class="cal-highlight-box">
          <p class="hl-title">
            {{ lang() === 'gu' ? '★ સોમવાર, તા. ૨૨ ફેબ્રુઆરી ૨૦૨૭ · શુભ વિવાહ' : '★ Monday, 22 February 2027 · Wedding Day' }}
          </p>
          <p class="hl-sub">{{ coupleLine() }} · {{ venueLine() }}</p>
        </div>

        <div class="cal-actions">
          <a
            class="cal-primary-btn"
            [href]="googleCalendarUrl()"
            target="_blank"
            rel="noopener noreferrer"
          >
            📅 {{ lang() === 'gu' ? 'Google Calendar માં ખોલો' : 'Open in Google Calendar' }}
          </a>
          <button type="button" class="cal-secondary-btn" (click)="downloadIcs.emit()">
            ⬇ {{ lang() === 'gu' ? '.ics સેવ કરો' : 'Download .ics' }}
          </button>
        </div>
      </div>
    </div>
  `,
  styles: [
    `
      .cal-backdrop {
        position: fixed;
        inset: 0;
        z-index: 1100;
        background: rgba(14, 7, 5, 0.78);
        backdrop-filter: blur(6px);
        display: flex;
        align-items: center;
        justify-content: center;
        padding: 16px;
        animation: calFadeIn 0.25s ease;
      }

      @keyframes calFadeIn {
        from { opacity: 0; }
        to { opacity: 1; }
      }

      .cal-card {
        position: relative;
        width: min(94vw, 390px);
        max-height: calc(100dvh - 24px);
        overflow-y: auto;
        background: linear-gradient(180deg, #fffdf8 0%, #f7ecd6 100%);
        border: 2px solid #d4a243;
        border-radius: 16px;
        padding: 1.15rem 1rem 1rem;
        box-shadow: 0 26px 60px rgba(0, 0, 0, 0.55);
        text-align: center;
        color: #2b1610;
      }

      .cal-close-btn {
        position: absolute;
        top: 10px;
        right: 12px;
        width: 30px;
        height: 30px;
        border-radius: 50%;
        border: 1px solid rgba(212, 162, 67, 0.65);
        background-color: #fffaf0;
        color: #7a1c24;
        font-size: 0.9rem;
        font-weight: 700;
        cursor: pointer;
      }

      .cal-kicker {
        margin: 0 0 0.2rem;
        font-family: 'Noto Sans Gujarati', 'Cinzel', serif;
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.14em;
        color: #8c5f14;
      }

      .cal-month-title {
        margin: 0 0 0.65rem;
        font-family: 'Noto Serif Gujarati', 'Cinzel', serif;
        font-size: 1.3rem;
        font-weight: 700;
        color: #7a1c24;
      }

      .cal-weekdays,
      .cal-grid {
        display: grid;
        grid-template-columns: repeat(7, minmax(0, 1fr));
        gap: 0.25rem;
      }

      .cal-weekdays {
        margin-bottom: 0.4rem;
        font-family: 'Noto Sans Gujarati', sans-serif;
        font-size: 0.72rem;
        font-weight: 700;
        color: #7a4f16;
      }

      .cal-day {
        position: relative;
        aspect-ratio: 1 / 1;
        border-radius: 10px;
        display: flex;
        flex-direction: column;
        align-items: center;
        justify-content: center;
        font-family: 'Noto Sans Gujarati', 'Plus Jakarta Sans', sans-serif;
        font-size: 0.88rem;
        font-weight: 600;
        color: #3a2318;
        background-color: rgba(255, 255, 255, 0.58);
        border: 1px solid rgba(212, 162, 67, 0.22);

        &.is-ceremony {
          background-color: #fbf0d9;
          border-color: #d4a243;
          color: #6b151d;
          font-weight: 700;
        }

        &.is-wedding {
          background: linear-gradient(135deg, #7a1c24 0%, #4d0f15 100%);
          border: 2px solid #f2c96d;
          color: #fff6de;
          font-weight: 700;
          transform: scale(1.08);
          z-index: 2;
          box-shadow: 0 6px 18px rgba(122, 28, 36, 0.45), 0 0 0 3px rgba(212, 162, 67, 0.35);
          animation: weddingPulse 2s ease-in-out infinite;
        }
      }

      @keyframes weddingPulse {
        0%, 100% { box-shadow: 0 6px 18px rgba(122, 28, 36, 0.45), 0 0 0 2px rgba(212, 162, 67, 0.4); }
        50% { box-shadow: 0 8px 22px rgba(122, 28, 36, 0.55), 0 0 0 6px rgba(212, 162, 67, 0); }
      }

      .wedding-ring-badge {
        position: absolute;
        top: -8px;
        right: -7px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        line-height: 1;
        filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.25));
      }

      .day-tag {
        font-size: 0.56rem;
        line-height: 1;
        color: #f7df9c;
        margin-top: 1px;
      }

      .ceremony-dot {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background-color: #8c5f14;
        margin-top: 2px;
      }

      .cal-highlight-box {
        margin: 0.7rem 0 0.65rem;
        padding: 0.5rem 0.65rem;
        border-radius: 10px;
        background-color: #fff9eb;
        border: 1.5px solid #d4a243;
      }

      .hl-title {
        margin: 0 0 0.2rem;
        font-family: 'Noto Serif Gujarati', sans-serif;
        font-size: 0.88rem;
        font-weight: 700;
        color: #7a1c24;
      }

      .hl-sub {
        margin: 0;
        font-family: 'Noto Sans Gujarati', sans-serif;
        font-size: 0.76rem;
        color: #4f3122;
      }

      .cal-actions {
        display: flex;
        flex-wrap: wrap;
        justify-content: center;
        gap: 0.5rem;
      }

      .cal-primary-btn,
      .cal-secondary-btn {
        border-radius: 9999px;
        padding: 0.52rem 1rem;
        font-family: 'Noto Sans Gujarati', sans-serif;
        font-size: 0.8rem;
        font-weight: 700;
        cursor: pointer;
        text-decoration: none;
      }

      .cal-primary-btn {
        background: linear-gradient(135deg, #7a1c24 0%, #4d0f15 100%);
        color: #fcf7eb;
        border: 1.5px solid #d4a243;
      }

      .cal-secondary-btn {
        background-color: #fffdf8;
        color: #4d0f15;
        border: 1.5px solid #d4a243;
      }

      @media (max-width: 640px) {
        .cal-backdrop {
          padding: 10px;
        }

        .cal-card {
          padding: 0.9rem 0.75rem 0.85rem;
        }

        .cal-close-btn {
          top: 8px;
          right: 8px;
          width: 26px;
          height: 26px;
          font-size: 0.8rem;
        }

        .cal-kicker {
          font-size: 0.64rem;
        }

        .cal-month-title {
          font-size: 1.15rem;
          margin-bottom: 0.45rem;
        }

        .cal-day {
          font-size: 0.78rem;
          border-radius: 8px;
        }

        .hl-title {
          font-size: 0.78rem;
        }

        .hl-sub {
          font-size: 0.7rem;
        }

        .cal-primary-btn,
        .cal-secondary-btn {
          padding: 0.42rem 0.82rem;
          font-size: 0.74rem;
        }
      }
    `,
  ],
})
export class WeddingCalendarModalComponent {
  readonly lang = input.required<'gu' | 'en'>();
  readonly coupleLine = input.required<string>();
  readonly venueLine = input.required<string>();
  readonly googleCalendarUrl = input.required<string>();

  readonly closeModal = output<void>();
  readonly downloadIcs = output<void>();

  protected readonly days = Array.from({ length: 28 }, (_, i) => {
    const num = i + 1;
    const guDigits = ['૦', '૧', '૨', '૩', '૪', '૫', '૬', '૭', '૮', '૯'];
    const gu = String(num)
      .split('')
      .map((d) => guDigits[Number(d)])
      .join('');
    return { num, gu };
  });

  protected weekdays(): readonly string[] {
    return this.lang() === 'gu'
      ? ['રવિ', 'સોમ', 'મંગળ', 'બુધ', 'ગુરુ', 'શુક્ર', 'શનિ']
      : ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  }
}
