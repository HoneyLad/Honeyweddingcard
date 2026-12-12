import { Component, computed, input, signal } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { RajRevealDirective } from '../../../raj-shared/raj-reveal.directive';

@Component({
  selector: 'app-raj-v2-events',
  standalone: true,
  imports: [RajRevealDirective],
  templateUrl: './raj-v2-events.component.html',
  styleUrl: './raj-v2-events.component.scss',
})
export class RajV2EventsComponent {
  readonly lang = input.required<InviteLang>();
  protected readonly selectedDay = signal<0 | 1 | 2 | 3>(0);

  protected readonly visibleEvents = computed(() => {
    const day = this.selectedDay();
    return day === 0
      ? RAJ_KANKOTRI_DATA.ceremonies
      : RAJ_KANKOTRI_DATA.ceremonies.filter((c) => c.dayGroup === day);
  });

  protected setDay(day: 0 | 1 | 2 | 3): void {
    this.selectedDay.set(day);
  }
}
