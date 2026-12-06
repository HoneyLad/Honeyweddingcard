import { Component, OnDestroy, OnInit, input, signal } from '@angular/core';
import { InviteLang, KANKOTRI_DATA } from '../../../../data/kankotri.data';
import { RoyalRevealDirective } from '../../royal-reveal.directive';

interface CountdownParts {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
}

@Component({
  selector: 'app-royal-date',
  standalone: true,
  imports: [RoyalRevealDirective],
  templateUrl: './royal-date.component.html',
  styleUrl: './royal-date.component.scss',
})
export class RoyalDateComponent implements OnInit, OnDestroy {
  readonly lang = input.required<InviteLang>();

  protected readonly dateInfo = KANKOTRI_DATA.weddingDate;
  protected readonly remaining = signal<CountdownParts>(this.computeRemaining());
  private timerId: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    this.timerId = setInterval(() => {
      this.remaining.set(this.computeRemaining());
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
    }
  }

  private computeRemaining(): CountdownParts {
    const target = new Date(
      this.dateInfo.targetYear,
      this.dateInfo.targetMonthIndex,
      this.dateInfo.targetDay,
      0,
      0,
      0
    ).getTime();
    const diff = Math.max(0, target - Date.now());
    const totalSec = Math.floor(diff / 1000);
    return {
      days: String(Math.floor(totalSec / 86400)).padStart(3, '0'),
      hours: String(Math.floor((totalSec % 86400) / 3600)).padStart(2, '0'),
      minutes: String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0'),
      seconds: String(totalSec % 60).padStart(2, '0'),
    };
  }
}
