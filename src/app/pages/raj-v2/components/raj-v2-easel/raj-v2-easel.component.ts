import { Component, input, output, signal } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { downloadRajCalendarIcs } from '../../../raj-shared/raj-invite.utils';
import { RajRevealDirective } from '../../../raj-shared/raj-reveal.directive';
import { RajV2CalendarModalComponent } from '../raj-v2-calendar-modal/raj-v2-calendar-modal.component';

@Component({
  selector: 'app-raj-v2-easel',
  standalone: true,
  imports: [RajRevealDirective, RajV2CalendarModalComponent],
  templateUrl: './raj-v2-easel.component.html',
  styleUrl: './raj-v2-easel.component.scss',
})
export class RajV2EaselComponent {
  readonly lang = input.required<InviteLang>();
  readonly openAlbum = output<void>();

  protected readonly venue = RAJ_KANKOTRI_DATA.venue;
  protected readonly couple = RAJ_KANKOTRI_DATA.couple;
  protected readonly showCalendar = signal(false);
  protected readonly googleCalendarUrl =
    'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Raj+%26+Honey+Wedding+(Shubh+Vivah)&dates=20270222T123000Z/20270222T173000Z&details=Jaan+Prasthan+%7C+Shubh+Vivah+-+Mistry+Parivar&location=Shagun+Residency,+Ashram+Road,+Jahangirpura,+Surat';

  protected downloadCalendar(): void {
    downloadRajCalendarIcs();
  }
}
