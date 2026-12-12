import { Component, input } from '@angular/core';

export type RajV2OrnamentKind =
  | 'lotus'
  | 'ganesha'
  | 'divider'
  | 'bell'
  | 'lotus-dot'
  | 'pin'
  | 'phone'
  | 'home'
  | 'scroll'
  | 'calendar'
  | 'camera';

@Component({
  selector: 'app-raj-v2-ornament',
  standalone: true,
  template: `
    @switch (kind()) {
      @case ('lotus') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 40 32" fill="none" aria-hidden="true">
          <path
            d="M20 4C17.2 9.5 16.4 14.5 20 22C23.6 14.5 22.8 9.5 20 4Z"
            fill="currentColor"
            fill-opacity="0.16"
            stroke="currentColor"
            stroke-width="1.45"
            stroke-linejoin="round"
          />
          <path
            d="M20 22C14.5 20.5 10.5 16 11 9.5C15 11.5 18 15.5 20 22Z"
            fill="currentColor"
            fill-opacity="0.1"
            stroke="currentColor"
            stroke-width="1.35"
            stroke-linejoin="round"
          />
          <path
            d="M20 22C25.5 20.5 29.5 16 29 9.5C25 11.5 22 15.5 20 22Z"
            fill="currentColor"
            fill-opacity="0.1"
            stroke="currentColor"
            stroke-width="1.35"
            stroke-linejoin="round"
          />
          <path
            d="M20 22C13.5 23 7.5 21 5 15.5C9.5 16 14.5 18.5 20 22Z"
            stroke="currentColor"
            stroke-width="1.25"
            stroke-linejoin="round"
          />
          <path
            d="M20 22C26.5 23 32.5 21 35 15.5C30.5 16 25.5 18.5 20 22Z"
            stroke="currentColor"
            stroke-width="1.25"
            stroke-linejoin="round"
          />
          <path d="M9 26.5H31" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" />
          <circle cx="20" cy="26.5" r="1.5" fill="currentColor" />
        </svg>
      }
      @case ('ganesha') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 44 44" fill="none" aria-hidden="true">
          <path d="M16 10.5C17.5 6.8 26.5 6.8 28 10.5" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" />
          <path d="M18.5 10.5L22 5.2L25.5 10.5" fill="currentColor" fill-opacity="0.14" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round" />
          <path
            d="M15.5 14C10.5 14 8.5 19.5 11.5 24C13.5 27 16 25.5 16.5 23"
            fill="currentColor"
            fill-opacity="0.1"
            stroke="currentColor"
            stroke-width="1.45"
            stroke-linecap="round"
          />
          <path
            d="M28.5 14C33.5 14 35.5 19.5 32.5 24C30.5 27 28 25.5 27.5 23"
            fill="currentColor"
            fill-opacity="0.1"
            stroke="currentColor"
            stroke-width="1.45"
            stroke-linecap="round"
          />
          <path
            d="M16.5 14.5C16.5 11.5 27.5 11.5 27.5 14.5C27.5 18 25.5 21 23 22.5C21 23.7 20.5 27.5 22.5 30.5C24 32.8 27 32.5 27.8 30"
            stroke="currentColor"
            stroke-width="1.55"
            stroke-linecap="round"
          />
          <circle cx="19.5" cy="16.5" r="1" fill="currentColor" />
          <circle cx="24.5" cy="16.5" r="1" fill="currentColor" />
          <path d="M22 13V15.2" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" />
          <path d="M13 35.5C17.5 33.4 26.5 33.4 31 35.5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
        </svg>
      }
      @case ('divider') {
        <div class="v2-divider" aria-hidden="true">
          <span class="v2-div-line"></span>
          <svg width="36" height="22" viewBox="0 0 36 22" fill="none">
            <path
              d="M18 3C16.3 7.2 15.8 10.8 18 16C20.2 10.8 19.7 7.2 18 3Z"
              fill="currentColor"
              fill-opacity="0.2"
              stroke="currentColor"
              stroke-width="1.25"
            />
            <path d="M18 16C13.8 14.6 10.8 11.4 11.2 7C14.4 8.3 16.5 11.5 18 16Z" stroke="currentColor" stroke-width="1.15" />
            <path d="M18 16C22.2 14.6 25.2 11.4 24.8 7C21.6 8.3 19.5 11.5 18 16Z" stroke="currentColor" stroke-width="1.15" />
            <circle cx="5.5" cy="11.5" r="1.4" fill="currentColor" />
            <circle cx="30.5" cy="11.5" r="1.4" fill="currentColor" />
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
            fill-opacity="0.2"
            stroke="currentColor"
            stroke-width="1.45"
            stroke-linejoin="round"
          />
          <path d="M5.5 49H26.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          <circle cx="16" cy="52" r="2.2" fill="currentColor" />
        </svg>
      }
      @case ('lotus-dot') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 18 14" fill="none" aria-hidden="true">
          <path
            d="M9 2C7.8 5 7.4 7.5 9 10.5C10.6 7.5 10.2 5 9 2Z"
            fill="currentColor"
            fill-opacity="0.25"
            stroke="currentColor"
            stroke-width="1.1"
          />
          <path d="M9 10.5C6.2 9.8 4.4 7.8 4.6 5.2C6.6 6 8 8 9 10.5Z" stroke="currentColor" stroke-width="1" />
          <path d="M9 10.5C11.8 9.8 13.6 7.8 13.4 5.2C11.4 6 10 8 9 10.5Z" stroke="currentColor" stroke-width="1" />
        </svg>
      }
      @case ('pin') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M10 17.5C10 17.5 15.5 12.6 15.5 8.2C15.5 5.1 13 2.5 10 2.5C7 2.5 4.5 5.1 4.5 8.2C4.5 12.6 10 17.5 10 17.5Z"
            fill="#c89b3c"
            fill-opacity="0.2"
            stroke="currentColor"
            stroke-width="1.45"
            stroke-linejoin="round"
          />
          <circle cx="10" cy="8.2" r="2" fill="currentColor" />
        </svg>
      }
      @case ('phone') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path
            d="M5.2 3.2H7.6L8.9 6.6L7.2 7.9C8 9.6 9.4 11 11.1 11.8L12.4 10.1L15.8 11.4V13.8C15.8 15 14.8 16 13.6 16C8.3 15.7 4.3 11.7 4 6.4C4 5.2 4.4 3.2 5.2 3.2Z"
            fill="#c89b3c"
            fill-opacity="0.2"
            stroke="currentColor"
            stroke-width="1.45"
            stroke-linejoin="round"
          />
        </svg>
      }
      @case ('home') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M3.5 10.2L11 3.6L18.5 10.2V17.4C18.5 18 18 18.4 17.4 18.4H4.6C4 18.4 3.5 18 3.5 17.4V10.2Z"
            fill="#c89b3c"
            fill-opacity="0.18"
            stroke="currentColor"
            stroke-width="1.5"
            stroke-linejoin="round"
          />
          <path d="M8.8 18.4V12.8C8.8 11.6 13.2 11.6 13.2 12.8V18.4" stroke="currentColor" stroke-width="1.45" />
        </svg>
      }
      @case ('scroll') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path
            d="M5.2 6.8C5.2 5 6.8 3.6 11 3.2C15.2 3.6 16.8 5 16.8 6.8V17.5C16.8 18.1 16.3 18.6 15.7 18.6H6.3C5.7 18.6 5.2 18.1 5.2 17.5V6.8Z"
            fill="#c89b3c"
            fill-opacity="0.18"
            stroke="currentColor"
            stroke-width="1.5"
          />
          <path d="M8.4 9.5H13.6M8.4 12.6H13.6M9.6 15.4H12.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
        </svg>
      }
      @case ('calendar') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <rect x="3.2" y="4.8" width="15.6" height="13.8" rx="3" fill="#c89b3c" fill-opacity="0.18" stroke="currentColor" stroke-width="1.5" />
          <path d="M3.2 9H18.8M7.5 3V6M14.5 3V6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          <path d="M11 11.5L12.6 13.8L11 16L9.4 13.8L11 11.5Z" fill="currentColor" />
        </svg>
      }
      @case ('camera') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="16" height="12.6" rx="2.6" fill="#c89b3c" fill-opacity="0.18" stroke="currentColor" stroke-width="1.5" />
          <circle cx="8" cy="9.4" r="1.4" fill="currentColor" />
          <path d="M5.2 15.4L9.2 11.6L12 14.1L14.5 12L17.4 15.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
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
        gap: 12px;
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
