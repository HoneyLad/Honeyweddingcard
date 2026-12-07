import { Component, input } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { RoyalRevealDirective } from '../../../royal/royal-reveal.directive';

@Component({
  selector: 'app-raj-events',
  standalone: true,
  imports: [RoyalRevealDirective],
  templateUrl: './raj-events.component.html',
  styleUrl: './raj-events.component.scss',
})
export class RajEventsComponent {
  readonly lang = input.required<InviteLang>();

  protected readonly dayOneEvents = RAJ_KANKOTRI_DATA.ceremonies.filter((c) => c.dayGroup === 1);
  protected readonly dayTwoEvents = RAJ_KANKOTRI_DATA.ceremonies.filter((c) => c.dayGroup === 2);
  protected readonly dayThreeEvents = RAJ_KANKOTRI_DATA.ceremonies.filter((c) => c.dayGroup === 3);
}
