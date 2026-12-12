import { Component, input } from '@angular/core';

export type RajV2OrnamentKind = 'lotus' | 'ganesha' | 'divider' | 'bell' | 'calendar' | 'clock' | 'pin' | 'phone' | 'home' | 'scroll' | 'camera';

@Component({
  selector: 'app-raj-v2-ornament',
  standalone: true,
  template: `
    @switch (kind()) {
      @case ('lotus') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 40 32" fill="none" aria-hidden="true">
          <path
            d="M20 4C17.5 9.5 16.5 14.5 20 22C23.5 14.5 22.5 9.5 20 4Z"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path
            d="M20 22C14.5 20.5 10.5 16 11 9.5C15 11.5 18 15.5 20 22Z"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linejoin="round"
          />
          <path
            d="M20 22C25.5 20.5 29.5 16 29 9.5C25 11.5 22 15.5 20 22Z"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linejoin="round"
          />
          <path
            d="M20 22C13.5 23 7.5 21 5 15.5C9.5 16 14.5 18.5 20 22Z"
            stroke="currentColor"
            stroke-width="1.3"
            stroke-linejoin="round"
          />
          <path
            d="M20 22C26.5 23 32.5 21 35 15.5C30.5 16 25.5 18.5 20 22Z"
            stroke="currentColor"
            stroke-width="1.3"
            stroke-linejoin="round"
          />
          <path d="M9 26.5H31" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
          <circle cx="20" cy="26.5" r="1.6" fill="currentColor" />
        </svg>
      }
      @case ('ganesha') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 44 44" fill="none" aria-hidden="true">
          <path d="M16 10.5C17.5 6.8 26.5 6.8 28 10.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          <path d="M18.5 10.5L22 5.5L25.5 10.5" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" />
          <path
            d="M15.5 14C10.5 14 8.5 19.5 11.5 24C13.5 27 16 25.5 16.5 23"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
          <path
            d="M28.5 14C33.5 14 35.5 19.5 32.5 24C30.5 27 28 25.5 27.5 23"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linecap="round"
          />
          <path
            d="M16.5 14.5C16.5 11.5 27.5 11.5 27.5 14.5C27.5 18 25.5 21 23 22.5C21 23.7 20.5 27.5 22.5 30.5C24 32.8 27 32.5 27.8 30"
            stroke="currentColor"
            stroke-width="1.6"
            stroke-linecap="round"
          />
          <circle cx="19.5" cy="16.5" r="1" fill="currentColor" />
          <circle cx="24.5" cy="16.5" r="1" fill="currentColor" />
          <path d="M22 13V15" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
          <path d="M14 35.5C18 33.5 26 33.5 30 35.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
        </svg>
      }
      @case ('divider') {
        <div class="v2-divider" aria-hidden="true">
          <span class="v2-div-line"></span>
          <svg width="34" height="22" viewBox="0 0 34 22" fill="none">
            <path
              d="M17 3C15.4 7.2 14.8 10.8 17 15.8C19.2 10.8 18.6 7.2 17 3Z"
              fill="currentColor"
              fill-opacity="0.22"
              stroke="currentColor"
              stroke-width="1.3"
            />
            <path
              d="M17 15.8C12.8 14.5 9.8 11.2 10.2 6.8C13.4 8.2 15.6 11.4 17 15.8Z"
              stroke="currentColor"
              stroke-width="1.2"
            />
            <path
              d="M17 15.8C21.2 14.5 24.2 11.2 23.8 6.8C20.6 8.2 18.4 11.4 17 15.8Z"
              stroke="currentColor"
              stroke-width="1.2"
            />
            <circle cx="5.5" cy="11" r="1.4" fill="currentColor" />
            <circle cx="28.5" cy="11" r="1.4" fill="currentColor" />
          </svg>
          <span class="v2-div-line v2-div-line-right"></span>
        </div>
      }
      @case ('bell') {
        <svg [attr.width]="size()" [attr.height]="size() * 2" viewBox="0 0 32 64" fill="none" aria-hidden="true">
          <line x1="16" y1="0" x2="16" y2="30" stroke="currentColor" stroke-width="1.4" stroke-dasharray="2 2" />
          <circle cx="16" cy="31.5" r="2.2" fill="currentColor" />
          <path
            d="M16 33.5C11.5 33.5 9.2 38 8.2 44.5L6.5 48.5H25.5L23.8 44.5C22.8 38 20.5 33.5 16 33.5Z"
            fill="currentColor"
            fill-opacity="0.18"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path d="M5.5 49H26.5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" />
          <circle cx="16" cy="52" r="2.3" fill="currentColor" />
        </svg>
      }
      @case ('calendar') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="2.5" y="3.8" width="15" height="13.7" rx="2.4" stroke="currentColor" stroke-width="1.5" />
          <path d="M2.5 8H17.5M6.5 2V5M13.5 2V5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          <circle cx="10" cy="12.5" r="1.4" fill="currentColor" />
        </svg>
      }
      @case ('clock') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="7.5" stroke="currentColor" stroke-width="1.5" />
          <path d="M10 5.8V10.3L13 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      }
      @case ('pin') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M10 17.5C10 17.5 15.5 12.6 15.5 8.2C15.5 5.1 13 2.5 10 2.5C7 2.5 4.5 5.1 4.5 8.2C4.5 12.6 10 17.5 10 17.5Z"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <circle cx="10" cy="8.2" r="2" stroke="currentColor" stroke-width="1.4" />
        </svg>
      }
      @case ('phone') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M5.2 3.2H7.6L8.9 6.6L7.2 7.9C8 9.6 9.4 11 11.1 11.8L12.4 10.1L15.8 11.4V13.8C15.8 15 14.8 16 13.6 16C8.3 15.7 4.3 11.7 4 6.4C4 5.2 4.4 3.2 5.2 3.2Z"
            stroke="currentColor"
            stroke-width="1.4"
            stroke-linejoin="round"
          />
        </svg>
      }
      @case ('home') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M3 9.2L10 3.2L17 9.2V16.2C17 16.8 16.5 17.2 15.9 17.2H4.1C3.5 17.2 3 16.8 3 16.2V9.2Z"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path d="M8 17.2V11.8H12V17.2" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" />
        </svg>
      }
      @case ('scroll') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="4" y="3.2" width="12" height="13.6" rx="2" stroke="currentColor" stroke-width="1.5" />
          <path d="M7.2 7.5H12.8M7.2 10.5H12.8M7.2 13.5H10.6" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
        </svg>
      }
      @case ('camera') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <rect x="2.8" y="4.2" width="14.4" height="11.6" rx="2.2" stroke="currentColor" stroke-width="1.5" />
          <circle cx="7.2" cy="8.2" r="1.2" fill="currentColor" />
          <path d="M4.5 14.2L8.4 10.5L11.2 13.1L13.5 11L16.5 14.2" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      }
    }
  `,
  styles: [
    `
      :host {
        display: inline-flex;
        align-items: center;
        justify-content: center;
      }

      .v2-divider {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 10px;
        width: min(100%, 340px);
        color: var(--v2-gold-deep, #b8862e);
        margin-inline: auto;
      }

      .v2-div-line {
        flex: 1;
        height: 1px;
        background: linear-gradient(90deg, transparent 0%, rgba(184, 134, 46, 0.72) 100%);
      }

      .v2-div-line-right {
        background: linear-gradient(90deg, rgba(184, 134, 46, 0.72) 0%, transparent 100%);
      }
    `,
  ],
})
export class RajV2OrnamentsComponent {
  readonly kind = input.required<RajV2OrnamentKind>();
  readonly size = input<number>(18);
}
