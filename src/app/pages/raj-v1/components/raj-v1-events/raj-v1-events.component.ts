import { Component, computed, input, signal } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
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
  protected readonly selectedDay = signal<0 | 2 | 3>(0);

  private readonly ceremonies = RAJ_KANKOTRI_DATA.ceremonies.filter(
    (c) => c.id !== 'mandap-muhurat'
  );

  protected readonly visibleEvents = computed(() => {
    const day = this.selectedDay();
    return day === 0 ? this.ceremonies : this.ceremonies.filter((c) => c.dayGroup === day);
  });

  protected setDay(day: 0 | 2 | 3): void {
    this.selectedDay.set(day);
  }
}
