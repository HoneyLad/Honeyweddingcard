import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { InviteLang, KANKOTRI_DATA } from '../../../../data/kankotri.data';
import { RoyalRevealDirective } from '../../royal-reveal.directive';

@Component({
  selector: 'app-royal-easel',
  standalone: true,
  imports: [RouterLink, RoyalRevealDirective],
  templateUrl: './royal-easel.component.html',
  styleUrl: './royal-easel.component.scss',
})
export class RoyalEaselComponent {
  readonly lang = input.required<InviteLang>();
  readonly openAlbum = output<void>();

  protected readonly venue = KANKOTRI_DATA.venue;
  protected readonly couple = KANKOTRI_DATA.couple;

  protected downloadCalendar(): void {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Honey and Raj Wedding//EN',
      'BEGIN:VEVENT',
      'UID:honey-raj-wedding-20270222@honey-raj.vercel.app',
      'DTSTAMP:20261206T000000Z',
      'DTSTART:20270222T123000Z',
      'DTEND:20270222T173000Z',
      'SUMMARY:Honey & Raj Wedding (Hast Melap)',
      'DESCRIPTION:Grahshanti 2:00 PM | Bhojan 5:00 PM | Hast Melap 6:00 PM - Lad Parivar',
      'LOCATION:58 Patel Faliyu\\, Dindoli Gam\\, Surat\\, Gujarat\\, India',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Honey-and-Raj-Wedding.ics';
    a.click();
    URL.revokeObjectURL(url);
  }
}
