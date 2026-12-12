import { Component, EventEmitter, Input, Output, computed, signal } from '@angular/core';
import { InviteLang } from '../../../data/raj-kankotri.data';
import { RAJ_ENGAGEMENT_PHOTOS } from '../../raj-shared/raj-invite.utils';
import { RajRevealDirective } from '../../raj-shared/raj-reveal.directive';

@Component({
  selector: 'app-raj-v2-gallery',
  standalone: true,
  imports: [RajRevealDirective],
  templateUrl: './raj-v2-gallery.component.html',
  styleUrl: './raj-v2-gallery.component.scss',
})
export class RajV2GalleryComponent {
  @Input({ required: true }) lang: InviteLang = 'gu';
  @Output() selectPhoto = new EventEmitter<number>();

  protected readonly photos = RAJ_ENGAGEMENT_PHOTOS;
  protected readonly activeCenter = signal(0);

  protected readonly trioIndices = computed(() => {
    const total = this.photos.length;
    const center = this.activeCenter();
    const left = (center - 1 + total) % total;
    const right = (center + 1) % total;
    return { left, center, right };
  });

  protected pickCenter(index: number): void {
    this.activeCenter.set(index);
  }

  protected openAt(index: number): void {
    this.selectPhoto.emit(index);
  }
}
