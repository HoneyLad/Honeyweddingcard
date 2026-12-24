import { Component, HostListener, input, output } from '@angular/core';
import { InviteLang } from '../../../../data/raj-kankotri.data';
import { RajGalleryPhoto } from '../../../raj-shared/raj-invite.utils';

@Component({
  selector: 'app-honey-lightbox',
  standalone: true,
  templateUrl: './honey-lightbox.component.html',
  styleUrl: './honey-lightbox.component.scss',
})
export class HoneyLightboxComponent {
  readonly photo = input<RajGalleryPhoto | null>(null);
  readonly currentIndex = input<number>(0);
  readonly total = input<number>(0);
  readonly lang = input.required<InviteLang>();

  readonly closed = output<void>();
  readonly step = output<number>();

  private touchStartX: number | null = null;

  @HostListener('document:keydown', ['$event'])
  protected onKey(event: KeyboardEvent): void {
    if (!this.photo()) {
      return;
    }
    if (event.key === 'Escape') {
      this.closed.emit();
    } else if (event.key === 'ArrowLeft') {
      this.step.emit(-1);
    } else if (event.key === 'ArrowRight') {
      this.step.emit(1);
    }
  }

  protected onTouchStart(event: TouchEvent): void {
    if (event.touches.length === 1) {
      this.touchStartX = event.touches[0].clientX;
    }
  }

  protected onTouchEnd(event: TouchEvent): void {
    if (this.touchStartX === null || event.changedTouches.length === 0) {
      this.touchStartX = null;
      return;
    }
    const delta = event.changedTouches[0].clientX - this.touchStartX;
    this.touchStartX = null;
    if (Math.abs(delta) >= 40) {
      this.step.emit(delta < 0 ? 1 : -1);
    }
  }
}
