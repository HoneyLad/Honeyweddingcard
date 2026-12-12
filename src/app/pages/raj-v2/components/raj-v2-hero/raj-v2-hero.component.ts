import { Component, input, output } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { RajV2OrnamentsComponent } from '../raj-v2-ornaments/raj-v2-ornaments.component';
import { RajV2SectionId } from '../raj-v2-navbar/raj-v2-navbar.component';

interface HeroFeatureCard {
  id: string;
  dayFilter: 1 | 2 | 3;
  icon: 'kalash' | 'rings' | 'garba' | 'baraat';
  titleGu: string;
  titleEn: string;
  timeGu: string;
  timeEn: string;
}

@Component({
  selector: 'app-raj-v2-hero',
  standalone: true,
  imports: [RajV2OrnamentsComponent],
  templateUrl: './raj-v2-hero.component.html',
  styleUrl: './raj-v2-hero.component.scss',
})
export class RajV2HeroComponent {
  readonly lang = input.required<InviteLang>();
  readonly jumpToSection = output<RajV2SectionId>();
  readonly jumpToDay = output<1 | 2 | 3>();
  readonly openSaveDate = output<void>();

  protected readonly couple = RAJ_KANKOTRI_DATA.couple;

  protected readonly highlights: readonly HeroFeatureCard[] = [
    {
      id: 'mandap',
      dayFilter: 1,
      icon: 'kalash',
      titleGu: 'મંડપ મુહૂર્ત',
      titleEn: 'Mandap Muhurat',
      timeGu: '૨૦ ફેબ્રુ · ૩ PM',
      timeEn: '20 Feb · 3 PM',
    },
    {
      id: 'grahshanti',
      dayFilter: 2,
      icon: 'rings',
      titleGu: 'ગ્રહશાંતિ',
      titleEn: 'Grahshanti',
      timeGu: '૨૧ ફેબ્રુ · ૨ PM',
      timeEn: '21 Feb · 2 PM',
    },
    {
      id: 'garba',
      dayFilter: 2,
      icon: 'garba',
      titleGu: 'રાસ ગરબા',
      titleEn: 'Raas Garba',
      timeGu: '૨૧ ફેબ્રુ · ૮ PM',
      timeEn: '21 Feb · 8 PM',
    },
    {
      id: 'varyatra',
      dayFilter: 3,
      icon: 'baraat',
      titleGu: 'વરયાત્રા · લગ્ન',
      titleEn: 'Varyatra',
      timeGu: '૨૨ ફેબ્રુ · ૨ PM',
      timeEn: '22 Feb · 2 PM',
    },
  ];
}
