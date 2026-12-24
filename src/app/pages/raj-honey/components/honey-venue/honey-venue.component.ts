import { Component, input, output } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { downloadRajCalendarIcs } from '../../../raj-shared/raj-invite.utils';
import { HoneyOrnamentComponent } from '../honey-ornament/honey-ornament.component';
import { HoneyRevealDirective } from '../../raj-honey.directives';

@Component({
  selector: 'app-honey-venue',
  standalone: true,
  imports: [HoneyOrnamentComponent, HoneyRevealDirective],
  templateUrl: './honey-venue.component.html',
  styleUrl: './honey-venue.component.scss',
})
export class HoneyVenueComponent {
  readonly lang = input.required<InviteLang>();
  readonly openAlbum = output<void>();

  protected readonly data = RAJ_KANKOTRI_DATA;
  protected readonly venue = RAJ_KANKOTRI_DATA.venue;

  protected downloadCalendar(): void {
    downloadRajCalendarIcs();
  }
}
