import { Component } from '@angular/core';
import { WEDDING_DATA } from '../../data/wedding.data';

@Component({
  selector: 'app-events',
  standalone: true,
  templateUrl: './events.component.html',
  styleUrl: './events.component.scss',
})
export class EventsComponent {
  protected readonly events = WEDDING_DATA.events;
}
