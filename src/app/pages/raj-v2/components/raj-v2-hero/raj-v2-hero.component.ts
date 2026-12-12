import { Component, input, output } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { RajV2OrnamentsComponent } from '../raj-v2-ornaments/raj-v2-ornaments.component';
import { RajV2SectionId } from '../raj-v2-navbar/raj-v2-navbar.component';

interface HeroMedallionCard {
  id: string;
  dayFilter: 1 | 2 | 3;
  imageSrc: string;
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

  protected readonly couple = RAJ_KANKOTRI_DATA.couple;

  protected readonly highlights: readonly HeroMedallionCard[] = [
    {
      id: 'mandap',
      dayFilter: 1,
      imageSrc: '/assets/raj-v2-mandap/ceremony-mandap.jpg',
      titleGu: 'મંડપ મુહૂર્ત',
      titleEn: 'Mandap Muhurat',
      timeGu: '૨૦ ફેબ્રુ · બપોરે ૩',
      timeEn: '20 Feb · 3 PM',
    },
    {
      id: 'grahshanti',
      dayFilter: 2,
      imageSrc: '/assets/raj-v2-mandap/ceremony-grahshanti.jpg',
      titleGu: 'ગ્રહશાંતિ',
      titleEn: 'Grahshanti',
      timeGu: '૨૧ ફેબ્રુ · બપોરે ૨',
      timeEn: '21 Feb · 2 PM',
    },
    {
      id: 'garba',
      dayFilter: 2,
      imageSrc: '/assets/raj-v2-mandap/ceremony-garba.jpg',
      titleGu: 'રાસ ગરબા',
      titleEn: 'Raas Garba',
      timeGu: '૨૧ ફેબ્રુ · રાત્રે ૮',
      timeEn: '21 Feb · 8 PM',
    },
    {
      id: 'varyatra',
      dayFilter: 3,
      imageSrc: '/assets/raj-v2-mandap/ceremony-varyatra.jpg',
      titleGu: 'વરયાત્રા · લગ્ન',
      titleEn: 'Varyatra',
      timeGu: '૨૨ ફેબ્રુ · બપોરે ૨',
      timeEn: '22 Feb · 2 PM',
    },
  ];
}
