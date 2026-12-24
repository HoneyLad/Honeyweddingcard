import { Component, HostListener, input, output, signal } from '@angular/core';
import { InviteLang } from '../../../../data/raj-kankotri.data';
import { HoneyOrnamentComponent, HoneyOrnamentKind } from '../honey-ornament/honey-ornament.component';

export type HoneySectionId =
  | 'home'
  | 'nimantran'
  | 'prasango'
  | 'gallery'
  | 'parivar'
  | 'sampark';

interface HoneyNavItem {
  id: HoneySectionId;
  icon: HoneyOrnamentKind;
  labelGu: string;
  labelEn: string;
  shortGu: string;
  shortEn: string;
}

@Component({
  selector: 'app-honey-navbar',
  standalone: true,
  imports: [HoneyOrnamentComponent],
  templateUrl: './honey-navbar.component.html',
  styleUrl: './honey-navbar.component.scss',
})
export class HoneyNavbarComponent {
  readonly lang = input.required<InviteLang>();
  readonly activeSection = input.required<HoneySectionId>();
  readonly visible = input<boolean>(true);

  readonly toggleLang = output<InviteLang>();
  readonly selectSection = output<HoneySectionId>();

  protected readonly scrolled = signal(false);

  protected readonly items: readonly HoneyNavItem[] = [
    { id: 'home', icon: 'home', labelGu: 'મુખ્ય', labelEn: 'Home', shortGu: 'મુખ્ય', shortEn: 'Home' },
    { id: 'nimantran', icon: 'scroll', labelGu: 'નિમંત્રણ', labelEn: 'Invitation', shortGu: 'નિમંત્રણ', shortEn: 'Invite' },
    { id: 'prasango', icon: 'calendar', labelGu: 'પ્રસંગો', labelEn: 'Ceremonies', shortGu: 'પ્રસંગો', shortEn: 'Events' },
    { id: 'gallery', icon: 'camera', labelGu: 'ગેલેરી', labelEn: 'Gallery', shortGu: 'ગેલેરી', shortEn: 'Gallery' },
    { id: 'parivar', icon: 'heart', labelGu: 'પરિવાર', labelEn: 'Family', shortGu: 'પરિવાર', shortEn: 'Family' },
    { id: 'sampark', icon: 'phone', labelGu: 'સંપર્ક', labelEn: 'Contact', shortGu: 'સંપર્ક', shortEn: 'Contact' },
  ];

  @HostListener('window:scroll')
  protected onScroll(): void {
    if (typeof window === 'undefined') {
      return;
    }
    const next = window.scrollY > 56;
    if (next !== this.scrolled()) {
      this.scrolled.set(next);
    }
  }

  protected flip(): void {
    this.toggleLang.emit(this.lang() === 'gu' ? 'en' : 'gu');
  }
}
