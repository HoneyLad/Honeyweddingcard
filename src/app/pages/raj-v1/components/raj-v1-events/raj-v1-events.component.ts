import { Component, input } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA, RajCeremony } from '../../../../data/raj-kankotri.data';
import { RajRevealDirective } from '../../../raj-shared/raj-reveal.directive';

@Component({
  selector: 'app-raj-v1-events',
  standalone: true,
  imports: [RajRevealDirective],
  templateUrl: './raj-v1-events.component.html',
  styleUrl: './raj-v1-events.component.scss',
})
export class RajV1EventsComponent {
  readonly lang = input.required<InviteLang>();

  protected readonly topRow: RajCeremony[] = RAJ_KANKOTRI_DATA.ceremonies.slice(0, 3);
  protected readonly bottomRow: RajCeremony[] = RAJ_KANKOTRI_DATA.ceremonies.slice(3, 5);
}
