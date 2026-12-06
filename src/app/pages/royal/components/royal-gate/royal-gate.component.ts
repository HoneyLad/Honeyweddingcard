import { Component, input, output } from '@angular/core';
import { InviteLang, KANKOTRI_DATA } from '../../../../data/kankotri.data';

@Component({
  selector: 'app-royal-gate',
  standalone: true,
  templateUrl: './royal-gate.component.html',
  styleUrl: './royal-gate.component.scss',
})
export class RoyalGateComponent {
  readonly isOpen = input.required<boolean>();
  readonly lang = input.required<InviteLang>();
  readonly openGate = output<void>();
  readonly toggleLang = output<InviteLang>();

  protected readonly gate = KANKOTRI_DATA.gate;
  protected readonly couple = KANKOTRI_DATA.couple;

  protected onTapOpen(): void {
    this.openGate.emit();
  }
}
