import { Component, input, output, signal } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { WeddingCalendarModalComponent } from '../../../../components/wedding-calendar-modal/wedding-calendar-modal.component';
import { downloadRajCalendarIcs } from '../../../raj-shared/raj-invite.utils';
import { RajRevealDirective } from '../../../raj-shared/raj-reveal.directive';

@Component({
  selector: 'app-raj-v1-easel',
  standalone: true,
  imports: [RajRevealDirective, WeddingCalendarModalComponent],
  templateUrl: './raj-v1-easel.component.html',
  styleUrl: './raj-v1-easel.component.scss',
})
export class RajV1EaselComponent {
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
