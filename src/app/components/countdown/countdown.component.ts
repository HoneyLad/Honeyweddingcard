import { Component, OnDestroy, OnInit, signal } from '@angular/core';
import { WEDDING_DATA } from '../../data/wedding.data';
import { RoyalRevealDirective } from '../../pages/royal/royal-reveal.directive';

interface CountdownState {
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  isComplete: boolean;
}

@Component({
  selector: 'app-countdown',
  standalone: true,
  imports: [RoyalRevealDirective],
  templateUrl: './countdown.component.html',
  styleUrl: './countdown.component.scss',
})
export class CountdownComponent implements OnInit, OnDestroy {
  protected readonly config = WEDDING_DATA.countdown;
  protected readonly time = signal<CountdownState>(this.calculateRemaining());

  private timerId: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    this.time.set(this.calculateRemaining());
    this.timerId = setInterval(() => {
      this.time.set(this.calculateRemaining());
    }, 1000);
  }

  ngOnDestroy(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
      this.timerId = null;
    }
  }

  private calculateRemaining(): CountdownState {
    const target = new Date(
      this.config.targetYear,
      this.config.targetMonthIndex,
      this.config.targetDay,
      0,
      0,
      0,
      0
    ).getTime();

    const diff = target - Date.now();
    if (diff <= 0) {
      return {
        days: '000',
        hours: '00',
        minutes: '00',
        seconds: '00',
        isComplete: true,
      };
    }

    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return {
      days: String(days).padStart(3, '0'),
      hours: String(hours).padStart(2, '0'),
      minutes: String(minutes).padStart(2, '0'),
      seconds: String(seconds).padStart(2, '0'),
      isComplete: false,
    };
  }
}
