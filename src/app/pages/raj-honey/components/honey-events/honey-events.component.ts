import { Component, computed, input, signal } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA, RajCeremony } from '../../../../data/raj-kankotri.data';
import { HoneyOrnamentComponent } from '../honey-ornament/honey-ornament.component';
import { HoneyRevealDirective } from '../../raj-honey.directives';

const CEREMONY_IMAGES: Record<string, string> = {
  'mandap-muhurat': '/assets/raj-v2-mandap/ceremony-mandap.jpg',
  grahshanti: '/assets/raj-v2-mandap/ceremony-grahshanti.jpg',
  'bhojan-samarambh': '/assets/raj-v2-mandap/ceremony-bhojan.jpg',
  'raas-garba': '/assets/raj-v2-mandap/ceremony-garba.jpg',
  varyatra: '/assets/raj-v2-mandap/ceremony-varyatra.jpg',
};

const NOTES_GU: Record<string, string> = {
  'mandap-muhurat': 'લગ્નના શુભ આરંભ પૂર્વે પરિવાર સાથે મંગલ મંડપ સ્થાપના વિધિ.',
  grahshanti: 'નવદંપતિના સુખ, શાંતિ અને સમૃદ્ધિ અર્થે પવિત્ર હવન અને ગ્રહશાંતિ.',
  'bhojan-samarambh': 'આપ સૌ સ્નેહીજનો માટે સ્વાદિષ્ટ ભોજન સમારંભનું આયોજન.',
  'raas-garba': 'તાલ, તાળી અને ઉત્સાહ સાથે રંગારંગ રાસ ગરબાની રમઝટ.',
  varyatra: 'જહાંગીરપુરાથી વાજતે-ગાજતે નીકળી ડિંડોલી મુકામે શુભ લગ્ન.',
};

const NOTES_EN: Record<string, string> = {
  'mandap-muhurat': 'The sacred mandap blessing that marks the joyful start of the festivities.',
  grahshanti: 'Traditional Vedic havan and prayers seeking harmony and divine blessings.',
  'bhojan-samarambh': 'A warm family banquet and festive sweets for all our beloved guests.',
  'raas-garba': 'An evening of dandiya, music and joyful traditional Garba celebrations.',
  varyatra: 'The royal baraat departs from Jahangirpura to the wedding at Dindoli, Surat.',
};

interface DayTab {
  id: 0 | 1 | 2 | 3;
  labelGu: string;
  labelEn: string;
  dateGu: string;
  dateEn: string;
}

@Component({
  selector: 'app-honey-events',
  standalone: true,
  imports: [HoneyOrnamentComponent, HoneyRevealDirective],
  templateUrl: './honey-events.component.html',
  styleUrl: './honey-events.component.scss',
})
export class HoneyEventsComponent {
  readonly lang = input.required<InviteLang>();

  protected readonly selectedDay = signal<0 | 1 | 2 | 3>(0);
  protected readonly allCeremonies = RAJ_KANKOTRI_DATA.ceremonies;

  protected readonly tabs: readonly DayTab[] = [
    { id: 0, labelGu: 'બધા', labelEn: 'All', dateGu: '', dateEn: '' },
    { id: 1, labelGu: 'પહેલો દિવસ', labelEn: 'Day One', dateGu: '૨૦ ફેબ્રુ', dateEn: '20 Feb' },
    { id: 2, labelGu: 'બીજો દિવસ', labelEn: 'Day Two', dateGu: '૨૧ ફેબ્રુ', dateEn: '21 Feb' },
    { id: 3, labelGu: 'લગ્ન દિવસ', labelEn: 'Wedding Day', dateGu: '૨૨ ફેબ્રુ', dateEn: '22 Feb' },
  ];

  protected readonly filtered = computed(() => {
    const day = this.selectedDay();
    return day === 0 ? this.allCeremonies : this.allCeremonies.filter((c) => c.dayGroup === day);
  });

  protected select(day: 0 | 1 | 2 | 3): void {
    this.selectedDay.set(day);
  }

  protected imageFor(c: RajCeremony): string {
    return CEREMONY_IMAGES[c.id] ?? c.imageSrc;
  }

  protected noteFor(c: RajCeremony): string {
    return this.lang() === 'gu' ? (NOTES_GU[c.id] ?? c.venueGu) : (NOTES_EN[c.id] ?? c.venueEn);
  }
}
