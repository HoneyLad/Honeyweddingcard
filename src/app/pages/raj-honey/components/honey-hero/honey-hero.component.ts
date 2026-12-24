import {
  Component,
  ElementRef,
  NgZone,
  OnDestroy,
  OnInit,
  computed,
  inject,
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
  kind: 'glow' | 'sparkle';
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

  private readonly hostEl = inject(ElementRef<HTMLElement>);
  private readonly zone = inject(NgZone);

  protected readonly data = RAJ_KANKOTRI_DATA;
  protected readonly fan: readonly number[] = [-80, -60, -40, -20, 0, 20, 40, 60, 80];
  protected readonly particles: readonly Particle[] = this.buildParticles();

  private readonly nowTick = signal(Date.now());
  private timerId: ReturnType<typeof setInterval> | null = null;
  private pointerCleanup: (() => void) | null = null;

  protected readonly countdown = computed(() => {
    const raw = computeRajCountdown(this.nowTick());
    const l = this.lang();
    return [
      { value: formatDigitDisplay(raw.days, l), labelGu: 'દિવસ', labelEn: 'Days', isSeconds: false },
      { value: formatDigitDisplay(raw.hours, l), labelGu: 'કલાક', labelEn: 'Hours', isSeconds: false },
      { value: formatDigitDisplay(raw.minutes, l), labelGu: 'મિનિટ', labelEn: 'Minutes', isSeconds: false },
      { value: formatDigitDisplay(raw.seconds, l), labelGu: 'સેકંડ', labelEn: 'Seconds', isSeconds: true },
    ];
  });

  ngOnInit(): void {
    if (typeof window === 'undefined') {
      return;
    }
    this.timerId = setInterval(() => this.nowTick.set(Date.now()), 1000);

    const reducedMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) {
      return;
    }

    this.zone.runOutsideAngular(() => {
      const node = this.hostEl.nativeElement;
      const onMove = (e: PointerEvent) => {
        const rect = node.getBoundingClientRect();
        if (!rect.width || !rect.height) {
          return;
        }
        const nx = (e.clientX - rect.left) / rect.width - 0.5;
        const ny = (e.clientY - rect.top) / rect.height - 0.5;
        node.style.setProperty('--mx', (nx * 2).toFixed(3));
        node.style.setProperty('--my', (ny * 2).toFixed(3));
      };
      const onLeave = () => {
        node.style.setProperty('--mx', '0');
        node.style.setProperty('--my', '0');
      };
      node.addEventListener('pointermove', onMove, { passive: true });
      node.addEventListener('pointerleave', onLeave, { passive: true });
      this.pointerCleanup = () => {
        node.removeEventListener('pointermove', onMove);
        node.removeEventListener('pointerleave', onLeave);
      };
    });
  }

  ngOnDestroy(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
    }
    this.pointerCleanup?.();
    this.pointerCleanup = null;
  }

  protected downloadCalendar(): void {
    downloadRajCalendarIcs();
  }

  private buildParticles(): Particle[] {
    const spots: Array<[number, number]> = [
      [8, 22], [18, 68], [27, 14], [38, 82], [46, 34],
      [55, 72], [63, 18], [72, 58], [81, 28], [90, 74],
      [14, 46], [86, 48], [50, 10], [34, 56], [22, 86],
      [76, 84], [6, 78], [94, 18],
    ];
    return spots.map(([left, top], i) => ({
      left,
      top,
      size: 3 + ((i * 7) % 5),
      delay: (i % 7) * 0.6,
      duration: 6 + ((i * 3) % 6),
      kind: i % 4 === 0 ? 'sparkle' : 'glow',
    }));
  }
}
