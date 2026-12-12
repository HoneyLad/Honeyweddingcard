import { Component, input, output } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';

@Component({
  selector: 'app-raj-v1-courtyard',
  standalone: true,
  templateUrl: './raj-v1-courtyard.component.html',
  styleUrl: './raj-v1-courtyard.component.scss',
})
export class RajV1CourtyardComponent {
  readonly lang = input.required<InviteLang>();
  readonly toggleLang = output<InviteLang>();

  protected readonly data = RAJ_KANKOTRI_DATA;

  protected scrollToPatrika(): void {
    document
      .getElementById('raj-v1-patrika')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
