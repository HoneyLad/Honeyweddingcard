import { Component, input } from '@angular/core';
import { InviteLang, KANKOTRI_DATA, RoyalCeremony } from '../../../../data/kankotri.data';
import { RoyalRevealDirective } from '../../royal-reveal.directive';

@Component({
  selector: 'app-royal-events',
  standalone: true,
  imports: [RoyalRevealDirective],
  templateUrl: './royal-events.component.html',
  styleUrl: './royal-events.component.scss',
})
export class RoyalEventsComponent {
  readonly lang = input.required<InviteLang>();

  protected readonly dayOneEvents: RoyalCeremony[] = KANKOTRI_DATA.ceremonies.filter(
    (c) => c.dayGroup === 1
  );
  protected readonly dayTwoEvents: RoyalCeremony[] = KANKOTRI_DATA.ceremonies.filter(
    (c) => c.dayGroup === 2
  );
}
