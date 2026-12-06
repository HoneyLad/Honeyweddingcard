import { Component, input, output } from '@angular/core';
import { InviteLang, KANKOTRI_DATA } from '../../../../data/kankotri.data';

@Component({
  selector: 'app-royal-courtyard',
  standalone: true,
  templateUrl: './royal-courtyard.component.html',
  styleUrl: './royal-courtyard.component.scss',
})
export class RoyalCourtyardComponent {
  readonly lang = input.required<InviteLang>();
  readonly toggleLang = output<InviteLang>();

  protected readonly data = KANKOTRI_DATA;

  protected scrollToScrollSection(): void {
    const el = document.getElementById('royal-patrika-scroll');
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
