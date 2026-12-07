import { Component, input, output } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';

@Component({
  selector: 'app-raj-gate',
  standalone: true,
  templateUrl: './raj-gate.component.html',
  styleUrl: './raj-gate.component.scss',
})
export class RajGateComponent {
  readonly isOpen = input.required<boolean>();
  readonly lang = input.required<InviteLang>();
  readonly openGate = output<void>();
  readonly toggleLang = output<InviteLang>();

  protected readonly gate = RAJ_KANKOTRI_DATA.gate;
  protected readonly couple = RAJ_KANKOTRI_DATA.couple;

  protected onTapOpen(): void {
    this.openGate.emit();
  }
}
