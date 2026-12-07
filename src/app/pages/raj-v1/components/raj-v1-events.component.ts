import { Component, computed, input, signal } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA, RajCeremony } from '../../../data/raj-kankotri.data';
import { RajRevealDirective } from '../../raj-shared/raj-reveal.directive';

type DayFilter = 'all' | 1 | 2 | 3;

@Component({
  selector: 'app-raj-v1-events',
  standalone: true,
  imports: [RajRevealDirective],
  templateUrl: './raj-v1-events.component.html',
  styleUrl: './raj-v1-events.component.scss',
})
export class RajV1EventsComponent {
  readonly lang = input.required<InviteLang>();

  protected readonly selectedDay = signal<DayFilter>('all');
  protected readonly ceremonies: readonly RajCeremony[] = RAJ_KANKOTRI_DATA.ceremonies;

  protected readonly filteredCeremonies = computed(() => {
    const day = this.selectedDay();
    return day === 'all' ? this.ceremonies : this.ceremonies.filter((item) => item.dayGroup === day);
  });

  protected setDay(day: DayFilter): void {
    this.selectedDay.set(day);
  }
}
