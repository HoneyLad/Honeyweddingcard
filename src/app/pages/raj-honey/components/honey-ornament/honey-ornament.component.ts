import { Component, input } from '@angular/core';

export type HoneyOrnamentKind =
  | 'feather'
  | 'lotus'
  | 'divider'
  | 'pin'
  | 'phone'
  | 'calendar'
  | 'camera'
  | 'home'
  | 'heart'
  | 'scroll'
  | 'sparkle';

@Component({
  selector: 'app-honey-ornament',
  standalone: true,
  template: `
    @switch (kind()) {
      @case ('feather') {
        <svg
          [attr.width]="size()"
          [attr.height]="size() * 3.1"
          viewBox="0 0 44 140"
          fill="none"
          aria-hidden="true"
        >
          <path d="M22 139C22 112 21 92 22 76" stroke="#0b5c57" stroke-width="1.5" stroke-linecap="round" />
          <path d="M22 120C15 114 12 106 12.6 97.5C18 101.5 21 109.5 22 120Z" fill="#0e8d84" fill-opacity="0.5" />
          <path d="M22 120C29 114 32 106 31.4 97.5C26 101.5 23 109.5 22 120Z" fill="#0e8d84" fill-opacity="0.5" />
          <path d="M22 105C16 100 13 93 13.6 85.5C18.6 89 21 95.5 22 105Z" fill="#12a89d" fill-opacity="0.48" />
          <path d="M22 105C28 100 31 93 30.4 85.5C25.4 89 23 95.5 22 105Z" fill="#12a89d" fill-opacity="0.48" />
          <path d="M22 86C8 80 6 59 14 47C19 39 25 39 30 47C38 59 36 80 22 86Z" fill="#0e8d84" />
          <path d="M22 86C8 80 6 59 14 47C19 39 25 39 30 47C38 59 36 80 22 86Z" stroke="#e9c46a" stroke-width="0.9" stroke-opacity="0.65" />
          <path d="M22 79C13 74 12 59 17.5 51C21 46 23 46 26.5 51C32 59 31 74 22 79Z" fill="#17418a" />
          <path d="M22 75C16 72 15.5 61 19 55C21.5 59 22 66 22 75Z" fill="#e9c46a" />
          <path d="M22 75C28 72 28.5 61 25 55C22.5 59 22 66 22 75Z" fill="#c98f3a" />
          <ellipse cx="22" cy="62" rx="4.3" ry="6.4" fill="#0a2a25" />
          <ellipse cx="22" cy="60.4" rx="2" ry="3.1" fill="#2f74d0" />
        </svg>
      }
      @case ('lotus') {
        <svg [attr.width]="size()" [attr.height]="size() * 0.8" viewBox="0 0 40 32" fill="none" aria-hidden="true">
          <path d="M20 4C17.2 9.5 16.4 14.5 20 22C23.6 14.5 22.8 9.5 20 4Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.4" stroke-linejoin="round" />
          <path d="M20 22C14.5 20.5 10.5 16 11 9.5C15 11.5 18 15.5 20 22Z" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" />
          <path d="M20 22C25.5 20.5 29.5 16 29 9.5C25 11.5 22 15.5 20 22Z" fill="currentColor" fill-opacity="0.1" stroke="currentColor" stroke-width="1.3" stroke-linejoin="round" />
          <path d="M20 22C13.5 23 7.5 21 5 15.5C9.5 16 14.5 18.5 20 22Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" />
          <path d="M20 22C26.5 23 32.5 21 35 15.5C30.5 16 25.5 18.5 20 22Z" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round" />
          <path d="M9 26.5H31" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" />
          <circle cx="20" cy="26.5" r="1.5" fill="currentColor" />
        </svg>
      }
      @case ('divider') {
        <div class="hny-divider" aria-hidden="true">
          <span class="hny-div-line"></span>
          <svg width="30" height="34" viewBox="0 0 44 140" fill="none">
            <path d="M22 139C22 112 21 92 22 76" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-opacity="0.75" />
            <path d="M22 86C8 80 6 59 14 47C19 39 25 39 30 47C38 59 36 80 22 86Z" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.6" />
            <ellipse cx="22" cy="62" rx="4.3" ry="6.4" fill="currentColor" />
          </svg>
          <span class="hny-div-line hny-div-line-r"></span>
        </div>
      }
      @case ('pin') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M10 17.5C10 17.5 15.5 12.6 15.5 8.2C15.5 5.1 13 2.5 10 2.5C7 2.5 4.5 5.1 4.5 8.2C4.5 12.6 10 17.5 10 17.5Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" />
          <circle cx="10" cy="8.2" r="2" fill="currentColor" />
        </svg>
      }
      @case ('phone') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <path d="M5.2 3.2H7.6L8.9 6.6L7.2 7.9C8 9.6 9.4 11 11.1 11.8L12.4 10.1L15.8 11.4V13.8C15.8 15 14.8 16 13.6 16C8.3 15.7 4.3 11.7 4 6.4C4 5.2 4.4 3.2 5.2 3.2Z" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.45" stroke-linejoin="round" />
        </svg>
      }
      @case ('calendar') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <rect x="3.2" y="4.8" width="15.6" height="13.8" rx="3" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.5" />
          <path d="M3.2 9H18.8M7.5 3V6M14.5 3V6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" />
          <path d="M11 11.5L12.6 13.8L11 16L9.4 13.8L11 11.5Z" fill="currentColor" />
        </svg>
      }
      @case ('camera') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <rect x="3" y="5" width="16" height="12.6" rx="2.6" fill="currentColor" fill-opacity="0.18" stroke="currentColor" stroke-width="1.5" />
          <circle cx="8" cy="9.4" r="1.4" fill="currentColor" />
          <path d="M5.2 15.4L9.2 11.6L12 14.1L14.5 12L17.4 15.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" />
        </svg>
      }
      @case ('home') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path d="M3.5 10.2L11 3.6L18.5 10.2V17.4C18.5 18 18 18.4 17.4 18.4H4.6C4 18.4 3.5 18 3.5 17.4V10.2Z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
          <path d="M8.8 18.4V12.8C8.8 11.6 13.2 11.6 13.2 12.8V18.4" stroke="currentColor" stroke-width="1.45" />
        </svg>
      }
      @case ('scroll') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path d="M5.2 6.8C5.2 5 6.8 3.6 11 3.2C15.2 3.6 16.8 5 16.8 6.8V17.5C16.8 18.1 16.3 18.6 15.7 18.6H6.3C5.7 18.6 5.2 18.1 5.2 17.5V6.8Z" fill="currentColor" fill-opacity="0.16" stroke="currentColor" stroke-width="1.5" />
          <path d="M8.4 9.5H13.6M8.4 12.6H13.6M9.6 15.4H12.4" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" />
        </svg>
      }
      @case ('heart') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path d="M11 18C11 18 3.5 13.2 3.5 8C3.5 5.5 5.4 3.8 7.6 3.8C9 3.8 10.3 4.6 11 5.9C11.7 4.6 13 3.8 14.4 3.8C16.6 3.8 18.5 5.5 18.5 8C18.5 13.2 11 18 11 18Z" fill="currentColor" fill-opacity="0.2" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />
        </svg>
      }
      @case ('sparkle') {
        <svg [attr.width]="size()" [attr.height]="size()" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <path d="M11 2L12.6 8.2C12.9 9.2 13.8 10.1 14.8 10.4L21 12L14.8 13.6C13.8 13.9 12.9 14.8 12.6 15.8L11 22L9.4 15.8C9.1 14.8 8.2 13.9 7.2 13.6L1 12L7.2 10.4C8.2 10.1 9.1 9.2 9.4 8.2L11 2Z" fill="currentColor" fill-opacity="0.85" />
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
        line-height: 0;
      }
      .hny-divider {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 14px;
        width: min(100%, 320px);
        margin-inline: auto;
        color: inherit;
      }
      .hny-div-line {
        flex: 1;
        height: 1px;
        background: linear-gradient(90deg, transparent, currentColor);
        opacity: 0.6;
      }
      .hny-div-line-r {
        background: linear-gradient(90deg, currentColor, transparent);
      }
    `,
  ],
})
export class HoneyOrnamentComponent {
  readonly kind = input.required<HoneyOrnamentKind>();
  readonly size = input<number>(18);
}
