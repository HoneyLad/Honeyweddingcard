import {
  Component,
  OnDestroy,
  OnInit,
  computed,
  input,
  output,
  signal,
} from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { computeRajCountdown, downloadRajCalendarIcs, formatDigitDisplay } from '../../../raj-shared/raj-invite.utils';
import { HoneyOrnamentComponent } from '../honey-ornament/honey-ornament.component';
import { HoneyRevealDirective, HoneyParallaxDirective } from '../../raj-honey.directives';
import { HoneySectionId } from '../honey-navbar/honey-navbar.component';

interface Particle {
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
}

@Component({
  selector: 'app-honey-hero',
  standalone: true,
  imports: [HoneyOrnamentComponent, HoneyRevealDirective, HoneyParallaxDirective],
  templateUrl: './honey-hero.component.html',
  styleUrl: './honey-hero.component.scss',
})
export class HoneyHeroComponent implements OnInit, OnDestroy {
  readonly lang = input.required<InviteLang>();
  readonly jumpToSection = output<HoneySectionId>();

  protected readonly data = RAJ_KANKOTRI_DATA;
  protected readonly fan: readonly number[] = [-80, -60, -40, -20, 0, 20, 40, 60, 80];
  protected readonly particles: readonly Particle[] = this.buildParticles();

  private readonly nowTick = signal(Date.now());
  private timerId: ReturnType<typeof setInterval> | null = null;

  protected readonly countdown = computed(() => {
    const raw = computeRajCountdown(this.nowTick());
    const l = this.lang();
    return [
      { value: formatDigitDisplay(raw.days, l), labelGu: 'દિવસ', labelEn: 'Days' },
      { value: formatDigitDisplay(raw.hours, l), labelGu: 'કલાક', labelEn: 'Hours' },
      { value: formatDigitDisplay(raw.minutes, l), labelGu: 'મિનિટ', labelEn: 'Minutes' },
      { value: formatDigitDisplay(raw.seconds, l), labelGu: 'સેકંડ', labelEn: 'Seconds' },
    ];
  });

  ngOnInit(): void {
    if (typeof window !== 'undefined') {
      this.timerId = setInterval(() => this.nowTick.set(Date.now()), 1000);
    }
  }

  ngOnDestroy(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
    }
  }

  protected downloadCalendar(): void {
    downloadRajCalendarIcs();
  }

  private buildParticles(): Particle[] {
    const spots: Array<[number, number]> = [
      [8, 22], [18, 68], [27, 14], [38, 82], [46, 34],
      [55, 72], [63, 18], [72, 58], [81, 28], [90, 74],
      [14, 46], [86, 48], [50, 10], [34, 56],
    ];
    return spots.map(([left, top], i) => ({
      left,
      top,
      size: 3 + ((i * 7) % 5),
      delay: (i % 7) * 0.6,
      duration: 6 + ((i * 3) % 6),
    }));
  }
}
