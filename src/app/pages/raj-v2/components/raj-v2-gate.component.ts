import { Component, EventEmitter, Input, Output, signal } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../../data/raj-kankotri.data';

@Component({
  selector: 'app-raj-v2-gate',
  standalone: true,
  templateUrl: './raj-v2-gate.component.html',
  styleUrl: './raj-v2-gate.component.scss',
})
export class RajV2GateComponent {
  @Input({ required: true }) lang: InviteLang = 'gu';
  @Output() opened = new EventEmitter<void>();
  @Output() langChange = new EventEmitter<InviteLang>();

  protected readonly data = RAJ_KANKOTRI_DATA;
  protected readonly isUnlocking = signal(false);
  protected readonly isDismissed = signal(false);

  protected triggerOpen(): void {
    if (this.isUnlocking()) {
      return;
    }
    this.isUnlocking.set(true);
    setTimeout(() => {
      this.opened.emit();
      setTimeout(() => this.isDismissed.set(true), 680);
    }, 950);
  }
}
