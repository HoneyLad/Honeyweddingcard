import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { downloadRajCalendarIcs } from '../../../raj-shared/raj-invite.utils';
import { RajRevealDirective } from '../../../raj-shared/raj-reveal.directive';

@Component({
  selector: 'app-raj-v1-easel',
  standalone: true,
  imports: [RouterLink, RajRevealDirective],
  templateUrl: './raj-v1-easel.component.html',
  styleUrl: './raj-v1-easel.component.scss',
})
export class RajV1EaselComponent {
  readonly lang = input.required<InviteLang>();
  readonly openAlbum = output<void>();

  protected readonly venue = RAJ_KANKOTRI_DATA.venue;
  protected readonly couple = RAJ_KANKOTRI_DATA.couple;

  protected saveCalendar(): void {
    downloadRajCalendarIcs();
  }
}
