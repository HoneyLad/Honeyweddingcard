import { Component, input, output } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';

@Component({
  selector: 'app-raj-v2-courtyard',
  standalone: true,
  templateUrl: './raj-v2-courtyard.component.html',
  styleUrl: './raj-v2-courtyard.component.scss',
})
export class RajV2CourtyardComponent {
  readonly lang = input.required<InviteLang>();
  readonly toggleLang = output<InviteLang>();

  protected readonly data = RAJ_KANKOTRI_DATA;

  protected scrollToPatrika(): void {
    document
      .getElementById('raj-v2-patrika')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
