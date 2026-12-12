import { Component, OnDestroy, OnInit, input, signal } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { CountdownParts, computeRajCountdown, formatDigitDisplay } from '../../../raj-shared/raj-invite.utils';
import { RajRevealDirective } from '../../../raj-shared/raj-reveal.directive';

@Component({
  selector: 'app-raj-v1-date',
  standalone: true,
  imports: [RajRevealDirective],
  templateUrl: './raj-v1-date.component.html',
  styleUrl: './raj-v1-date.component.scss',
})
export class RajV1DateComponent implements OnInit, OnDestroy {
  readonly lang = input.required<InviteLang>();

  protected readonly dateInfo = RAJ_KANKOTRI_DATA.weddingDate;
  protected readonly remaining = signal<CountdownParts>(this.getParts());
  private timerId: ReturnType<typeof setInterval> | null = null;

  ngOnInit(): void {
    this.timerId = setInterval(() => this.remaining.set(this.getParts()), 1000);
  }

  ngOnDestroy(): void {
    if (this.timerId !== null) {
      clearInterval(this.timerId);
    }
  }

  protected fmt(val: string): string {
    return formatDigitDisplay(val, this.lang());
  }

  private getParts(): CountdownParts {
    return computeRajCountdown();
  }
}
