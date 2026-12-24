import { Component, input, output } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../../data/raj-kankotri.data';
import { HoneyOrnamentComponent } from '../honey-ornament/honey-ornament.component';

@Component({
  selector: 'app-honey-gate',
  standalone: true,
  imports: [HoneyOrnamentComponent],
  templateUrl: './honey-gate.component.html',
  styleUrl: './honey-gate.component.scss',
})
export class HoneyGateComponent {
  readonly isOpen = input.required<boolean>();
  readonly lang = input.required<InviteLang>();
  readonly openGate = output<void>();
  readonly toggleLang = output<InviteLang>();

  protected readonly data = RAJ_KANKOTRI_DATA;
  protected readonly fan: readonly number[] = [-72, -54, -36, -18, 0, 18, 36, 54, 72];

  protected flip(): void {
    this.toggleLang.emit(this.lang() === 'gu' ? 'en' : 'gu');
  }
}
