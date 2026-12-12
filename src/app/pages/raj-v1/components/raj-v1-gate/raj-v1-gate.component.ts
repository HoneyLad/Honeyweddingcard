import { Component, input, output } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';

@Component({
  selector: 'app-raj-v1-gate',
  standalone: true,
  templateUrl: './raj-v1-gate.component.html',
  styleUrl: './raj-v1-gate.component.scss',
})
export class RajV1GateComponent {
  readonly isOpen = input.required<boolean>();
  readonly lang = input.required<InviteLang>();
  readonly openGate = output<void>();
  readonly toggleLang = output<InviteLang>();

  protected readonly gate = RAJ_KANKOTRI_DATA.gate;
  protected readonly couple = RAJ_KANKOTRI_DATA.couple;

  protected onEnterPalace(): void {
    if (!this.isOpen()) {
      this.openGate.emit();
    }
  }
}
