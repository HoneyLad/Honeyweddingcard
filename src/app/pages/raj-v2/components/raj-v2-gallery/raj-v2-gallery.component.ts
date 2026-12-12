import { Component, OnInit, computed, input, output, signal } from '@angular/core';
import { KANKOTRI_DATA } from '../../../../data/kankotri.data';
import { InviteLang } from '../../../../data/raj-kankotri.data';
import { RajRevealDirective } from '../../../raj-shared/raj-reveal.directive';
import { isImageDecoded, markImageDecoded, warmGalleryImages } from '../../raj-v2-preload';

@Component({
  selector: 'app-raj-v2-gallery',
  standalone: true,
  imports: [RajRevealDirective],
  templateUrl: './raj-v2-gallery.component.html',
  styleUrl: './raj-v2-gallery.component.scss',
})
export class RajV2GalleryComponent implements OnInit {
  readonly lang = input.required<InviteLang>();
  readonly openPhoto = output<number>();

  protected readonly photos = KANKOTRI_DATA.storyFrames.extraGallery.filter(
    (item) => item.caption !== 'Raj & Honey — Close to the Heart'
  );
  protected readonly activeIndex = signal(0);
  protected readonly centerLoading = signal(false);

  protected readonly prevIndex = computed(
    () => (this.activeIndex() - 1 + this.photos.length) % this.photos.length
  );
  protected readonly nextIndex = computed(() => (this.activeIndex() + 1) % this.photos.length);

  ngOnInit(): void {
    warmGalleryImages(
      this.photos.map((p) => p.src),
      0
    );
  }

  protected step(delta: number): void {
    const len = this.photos.length;
    this.select((this.activeIndex() + delta + len) % len);
  }

  protected select(index: number): void {
    const nextUrl = this.photos[index]?.src ?? '';
    this.activeIndex.set(index);
    this.centerLoading.set(Boolean(nextUrl) && !isImageDecoded(nextUrl));
    warmGalleryImages(
      this.photos.map((p) => p.src),
      index
    );
  }

  protected onCenterLoad(loadedUrl: string): void {
    markImageDecoded(loadedUrl);
    if (this.photos[this.activeIndex()]?.src === loadedUrl) {
      this.centerLoading.set(false);
    }
  }
}
