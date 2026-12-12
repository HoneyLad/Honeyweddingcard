import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-raj-v2-calendar-modal',
  standalone: true,
  template: `
    <div
      class="cal-backdrop"
      (click)="closeModal.emit()"
      role="dialog"
      aria-modal="true"
      aria-label="Wedding Calendar"
    >
      <div class="cal-card" (click)="$event.stopPropagation()">
        <button
          type="button"
          class="cal-close-btn"
          (click)="closeModal.emit()"
          aria-label="Close calendar"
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
            {{
              lang() === 'gu'
                ? 'સોમવાર, ૨૨ ફેબ્રુઆરી ૨૦૨૭ · શુભ વિવાહ'
                : 'Monday, 22 February 2027 · Wedding Day'
            }}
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
            {{ lang() === 'gu' ? 'Google Calendar માં ખોલો' : 'Open in Google Calendar' }}
          </a>
          <button type="button" class="cal-secondary-btn" (click)="downloadIcs.emit()">
            {{ lang() === 'gu' ? '.ics સેવ કરો' : 'Download .ics' }}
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
        from {
          opacity: 0;
        }
        to {
          opacity: 1;
        }
      }

      .cal-card {
        position: relative;
        width: min(94vw, 390px);
        max-height: calc(100dvh - 24px);
        overflow-y: auto;
        background: linear-gradient(180deg, #fffdf8 0%, #f7ecd6 100%);
        border: 1.5px solid #d4a243;
        border-radius: 16px;
        padding: 1.25rem 1.05rem 1.1rem;
        box-shadow:
          inset 0 0 0 1px rgba(212, 162, 67, 0.22),
          0 26px 60px rgba(0, 0, 0, 0.55);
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
        display: inline-flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: background-color 0.2s ease, border-color 0.2s ease;

        &:hover {
          background-color: #fbf0d9;
          border-color: #b7852b;
        }
      }

      .cal-kicker {
        margin: 0 0 0.22rem;
        font-family: 'Noto Sans Gujarati', 'Cinzel', serif;
        font-size: 0.72rem;
        font-weight: 700;
        letter-spacing: 0.14em;
        color: #8c5f14;
      }

      .cal-month-title {
        margin: 0 0 0.7rem;
        font-family: 'Noto Serif Gujarati', 'Cinzel', serif;
        font-size: 1.3rem;
        font-weight: 700;
        color: #7a1c24;
      }

      .cal-weekdays,
      .cal-grid {
        display: grid;
        grid-template-columns: repeat(7, minmax(0, 1fr));
        gap: 0.28rem;
      }

      .cal-weekdays {
        margin-bottom: 0.42rem;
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
          transform: scale(1.06);
          z-index: 2;
          box-shadow:
            0 6px 18px rgba(122, 28, 36, 0.42),
            0 0 0 3px rgba(212, 162, 67, 0.3);
          animation: weddingPulse 2.2s ease-in-out infinite;
        }
      }

      @keyframes weddingPulse {
        0%,
        100% {
          box-shadow:
            0 6px 18px rgba(122, 28, 36, 0.42),
            0 0 0 2px rgba(212, 162, 67, 0.38);
        }
        50% {
          box-shadow:
            0 8px 22px rgba(122, 28, 36, 0.52),
            0 0 0 6px rgba(212, 162, 67, 0);
        }
      }

      .day-tag {
        font-size: 0.56rem;
        letter-spacing: 0.04em;
        line-height: 1;
        color: #f7df9c;
        margin-top: 2px;
      }

      .ceremony-dot {
        width: 4px;
        height: 4px;
        border-radius: 50%;
        background-color: #8c5f14;
        margin-top: 2px;
      }

      .cal-highlight-box {
        margin: 0.78rem 0 0.7rem;
        padding: 0.55rem 0.7rem;
        border-radius: 10px;
        background-color: #fff9eb;
        border: 1px solid rgba(212, 162, 67, 0.7);
      }

      .hl-title {
        margin: 0 0 0.22rem;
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
        gap: 0.55rem;
      }

      .cal-primary-btn,
      .cal-secondary-btn {
        border-radius: 9999px;
        padding: 0.54rem 1.1rem;
        font-family: 'Noto Sans Gujarati', sans-serif;
        font-size: 0.8rem;
        font-weight: 700;
        letter-spacing: 0.02em;
        cursor: pointer;
        text-decoration: none;
        transition: transform 0.2s ease, box-shadow 0.2s ease;

        &:hover {
          transform: translateY(-1px);
          box-shadow: 0 6px 14px rgba(77, 15, 21, 0.18);
        }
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
          padding: 0.95rem 0.75rem 0.9rem;
        }

        .cal-close-btn {
          top: 8px;
          right: 8px;
          width: 28px;
          height: 28px;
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
          padding: 0.46rem 0.9rem;
          font-size: 0.74rem;
        }
      }
    `,
  ],
})
export class RajV2CalendarModalComponent {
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
