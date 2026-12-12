import { Component, input, output } from '@angular/core';
import { InviteLang } from '../../../../data/raj-kankotri.data';
import { RajV2OrnamentsComponent } from '../raj-v2-ornaments/raj-v2-ornaments.component';

export type RajV2SectionId = 'home' | 'nimantran' | 'prasango' | 'gallery' | 'contact';

export interface RajV2NavItem {
  id: RajV2SectionId;
  icon: 'home' | 'scroll' | 'calendar' | 'camera' | 'phone';
  labelGu: string;
  shortGu: string;
  labelEn: string;
}

@Component({
  selector: 'app-raj-v2-navbar',
  standalone: true,
  imports: [RajV2OrnamentsComponent],
  templateUrl: './raj-v2-navbar.component.html',
  styleUrl: './raj-v2-navbar.component.scss',
})
export class RajV2NavbarComponent {
  readonly lang = input.required<InviteLang>();
  readonly activeSection = input.required<RajV2SectionId>();

  readonly toggleLang = output<InviteLang>();
  readonly selectSection = output<RajV2SectionId>();
  readonly openSaveDate = output<void>();

  protected readonly navItems: readonly RajV2NavItem[] = [
    { id: 'home', icon: 'home', labelGu: 'Home', shortGu: 'હોમ', labelEn: 'Home' },
    {
      id: 'nimantran',
      icon: 'scroll',
      labelGu: 'શુભ વિવાહ નિમંત્રણ',
      shortGu: 'નિમંત્રણ',
      labelEn: 'Invite',
    },
    { id: 'prasango', icon: 'calendar', labelGu: 'શુભ પ્રસંગો', shortGu: 'પ્રસંગો', labelEn: 'Events' },
    { id: 'gallery', icon: 'camera', labelGu: 'ફોટો ગેલેરી', shortGu: 'ગેલેરી', labelEn: 'Gallery' },
    { id: 'contact', icon: 'phone', labelGu: 'સંપર્ક કરો', shortGu: 'સંપર્ક', labelEn: 'Venue' },
  ];
}
