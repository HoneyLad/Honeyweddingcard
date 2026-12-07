import { Component, input, output } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';

@Component({
  selector: 'app-raj-courtyard',
  standalone: true,
  templateUrl: './raj-courtyard.component.html',
  styleUrl: './raj-courtyard.component.scss',
})
export class RajCourtyardComponent {
  readonly lang = input.required<InviteLang>();
  readonly toggleLang = output<InviteLang>();

  protected readonly data = RAJ_KANKOTRI_DATA;

  protected scrollToScrollSection(): void {
    document
      .getElementById('raj-patrika-scroll')
      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
