import { Component, OnDestroy, OnInit, computed, input, model, output, signal } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA, RajCeremony } from '../../../../data/raj-kankotri.data';
import { computeRajCountdown, formatDigitDisplay } from '../../../raj-shared/raj-invite.utils';
import { RajRevealDirective } from '../../../raj-shared/raj-reveal.directive';
import { RajV2OrnamentsComponent } from '../raj-v2-ornaments/raj-v2-ornaments.component';

const V2_CEREMONY_IMAGES: Record<string, string> = {
  'mandap-muhurat': '/assets/raj-v2-mandap/ceremony-mandap.jpg',
  grahshanti: '/assets/raj-v2-mandap/ceremony-grahshanti.jpg',
  'bhojan-samarambh': '/assets/raj-v2-mandap/ceremony-bhojan.jpg',
  'raas-garba': '/assets/raj-v2-mandap/ceremony-garba.jpg',
  varyatra: '/assets/raj-v2-mandap/ceremony-varyatra.jpg',
};

const CEREMONY_NOTES_GU: Record<string, string> = {
  'mandap-muhurat': 'લગ્નના શુભ આરંભ પૂર્વે પરિવાર સાથે મંગલ મંડપ સ્થાપના વિધિ.',
  grahshanti: 'નવદંપતિના સુખ, શાંતિ અને સમૃદ્ધિ અર્થે પવિત્ર હવન અને ગ્રહશાંતિ.',
  'bhojan-samarambh': 'આપ સૌ સ્નેહીજનો માટે સ્વાદિષ્ટ ભોજન સમારંભનું આયોજન.',
  'raas-garba': 'તાલ, તાળી અને ઉત્સાહ સાથે રંગારંગ રાસ ગરબાની રમઝટ.',
  varyatra: 'જહાંગીરપુરાથી વાજતે-ગાજતે નીકળી ડિંડોલી મુકામે શુભ પ્રયાણ.',
};

const CEREMONY_NOTES_EN: Record<string, string> = {
  'mandap-muhurat': 'Sacred mandap pillar blessing marking the joyful start of wedding festivities.',
  grahshanti: 'Traditional Vedic havan & prayers seeking harmony and divine blessings.',
  'bhojan-samarambh': 'Warm family banquet and traditional festive sweets for all beloved guests.',
  'raas-garba': 'Evening music, dandiya beats, and joyful traditional Garba celebrations.',
  varyatra: 'Joyous royal baraat procession departing from Jahangirpura to Dindoli, Surat.',
};

@Component({
  selector: 'app-raj-v2-events',
  standalone: true,
  imports: [RajRevealDirective, RajV2OrnamentsComponent],
  templateUrl: './raj-v2-events.component.html',
  styleUrl: './raj-v2-events.component.scss',
})
export class RajV2EventsComponent implements OnInit, OnDestroy {
  readonly lang = input.required<InviteLang>();
  readonly selectedDay = model<0 | 1 | 2 | 3>(0);
  readonly openSaveDate = output<void>();

  protected readonly allCeremonies = RAJ_KANKOTRI_DATA.ceremonies;
  protected readonly weddingDate = RAJ_KANKOTRI_DATA.weddingDate;
  protected readonly nowTick = signal(Date.now());

  protected readonly countdown = computed(() => {
    const raw = computeRajCountdown(this.nowTick());
    const l = this.lang();
    return {
      days: formatDigitDisplay(raw.days, l),
      hours: formatDigitDisplay(raw.hours, l),
      minutes: formatDigitDisplay(raw.minutes, l),
      seconds: formatDigitDisplay(raw.seconds, l),
    };
  });

  protected readonly filteredCeremonies = computed(() => {
    const filter = this.selectedDay();
    return filter === 0
      ? this.allCeremonies
      : this.allCeremonies.filter((item) => item.dayGroup === filter);
  });

  private timerId: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      this.timerId = setInterval(() => this.nowTick.set(Date.now()), 1000);
    }
  }

  ngOnDestroy(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
    }
  }

  protected imageFor(ceremony: RajCeremony): string {
    return V2_CEREMONY_IMAGES[ceremony.id] ?? ceremony.imageSrc;
  }

  protected noteFor(ceremony: RajCeremony): string {
    return this.lang() === 'gu'
      ? (CEREMONY_NOTES_GU[ceremony.id] ?? ceremony.venueGu)
      : (CEREMONY_NOTES_EN[ceremony.id] ?? ceremony.venueEn);
  }
}
