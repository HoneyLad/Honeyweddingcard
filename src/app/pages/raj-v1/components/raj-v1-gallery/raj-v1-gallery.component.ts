import { Component, computed, input, output, signal } from '@angular/core';
import { KANKOTRI_DATA } from '../../../../data/kankotri.data';
import { InviteLang } from '../../../../data/raj-kankotri.data';
import { RajRevealDirective } from '../../../raj-shared/raj-reveal.directive';

@Component({
  selector: 'app-raj-v1-gallery',
  standalone: true,
  imports: [RajRevealDirective],
  templateUrl: './raj-v1-gallery.component.html',
  styleUrl: './raj-v1-gallery.component.scss',
})
export class RajV1GalleryComponent {
  readonly lang = input.required<InviteLang>();
  readonly openPhoto = output<number>();

  protected readonly photos = KANKOTRI_DATA.storyFrames.extraGallery.filter(
    (item) => item.caption !== 'Raj & Honey — Close to the Heart'
  );
  protected readonly activeIndex = signal(0);

  protected readonly prevIndex = computed(
    () => (this.activeIndex() - 1 + this.photos.length) % this.photos.length
  );
  protected readonly nextIndex = computed(() => (this.activeIndex() + 1) % this.photos.length);

  protected step(delta: number): void {
    const len = this.photos.length;
    this.activeIndex.set((this.activeIndex() + delta + len) % len);
  }

  protected select(index: number): void {
    this.activeIndex.set(index);
  }
}
