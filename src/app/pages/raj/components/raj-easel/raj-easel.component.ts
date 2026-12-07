import { Component, input, output } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { RoyalRevealDirective } from '../../../royal/royal-reveal.directive';

@Component({
  selector: 'app-raj-easel',
  standalone: true,
  imports: [RoyalRevealDirective],
  templateUrl: './raj-easel.component.html',
  styleUrl: './raj-easel.component.scss',
})
export class RajEaselComponent {
  readonly lang = input.required<InviteLang>();
  readonly openAlbum = output<void>();

  protected readonly venue = RAJ_KANKOTRI_DATA.venue;
  protected readonly couple = RAJ_KANKOTRI_DATA.couple;

  protected downloadCalendar(): void {
    const ics = [
      'BEGIN:VCALENDAR',
      'VERSION:2.0',
      'PRODID:-//Raj and Honey Wedding//EN',
      'BEGIN:VEVENT',
      'UID:raj-honey-wedding-20270222@honey-raj.vercel.app',
      'DTSTAMP:20261206T000000Z',
      'DTSTART:20270222T083000Z',
      'DTEND:20270222T173000Z',
      'SUMMARY:Raj & Honey Wedding (Varyatra & Hast Melap)',
      'DESCRIPTION:Varyatra 2:00 PM from 4/101 Shagun Residency Jahangirpura Surat - Mistri Parivar',
      'LOCATION:4/101 Shagun Residency\\, Ashram Road\\, Jahangirpura\\, Surat - 395005',
      'END:VEVENT',
      'END:VCALENDAR',
    ].join('\r\n');

    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Raj-and-Honey-Wedding.ics';
    a.click();
    URL.revokeObjectURL(url);
  }
}
