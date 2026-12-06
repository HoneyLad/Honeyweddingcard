import { Component } from '@angular/core';
import { WEDDING_DATA } from '../../data/wedding.data';
import { RoyalRevealDirective } from '../../pages/royal/royal-reveal.directive';

@Component({
  selector: 'app-events',
  standalone: true,
  imports: [RoyalRevealDirective],
  templateUrl: './events.component.html',
  styleUrl: './events.component.scss',
})
export class EventsComponent {
  protected readonly events = WEDDING_DATA.events;
}
