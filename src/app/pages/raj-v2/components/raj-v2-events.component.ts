import { Component, input } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA, RajCeremony } from '../../../data/raj-kankotri.data';
import { RajRevealDirective } from '../../raj-shared/raj-reveal.directive';

interface DaySection {
  dayGroup: 1 | 2 | 3;
  headingGu: string;
  headingEn: string;
  events: RajCeremony[];
}

@Component({
  selector: 'app-raj-v2-events',
  standalone: true,
  imports: [RajRevealDirective],
  templateUrl: './raj-v2-events.component.html',
  styleUrl: './raj-v2-events.component.scss',
})
export class RajV2EventsComponent {
  readonly lang = input.required<InviteLang>();

  protected readonly daySections: DaySection[] = [
    {
      dayGroup: 1,
      headingGu: 'મહા વદ ચૌદશને શનિવાર · તા. ૨૦-૨-૨૦૨૭',
      headingEn: 'Saturday · 20 February 2027',
      events: RAJ_KANKOTRI_DATA.ceremonies.filter((c) => c.dayGroup === 1),
    },
    {
      dayGroup: 2,
      headingGu: 'મહા વદ એકમને રવિવાર · તા. ૨૧-૨-૨૦૨૭',
      headingEn: 'Sunday · 21 February 2027',
      events: RAJ_KANKOTRI_DATA.ceremonies.filter((c) => c.dayGroup === 2),
    },
    {
      dayGroup: 3,
      headingGu: 'મહા વદ બીજને સોમવાર · તા. ૨૨-૨-૨૦૨૭ (શુભ લગ્ન)',
      headingEn: 'Monday · 22 February 2027 (Wedding Day)',
      events: RAJ_KANKOTRI_DATA.ceremonies.filter((c) => c.dayGroup === 3),
    },
  ];
}
