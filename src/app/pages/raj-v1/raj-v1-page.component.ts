import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { InviteLang } from '../../data/raj-kankotri.data';
import { KANKOTRI_DATA } from '../../data/kankotri.data';
import { WeddingAudioService } from '../../services/wedding-audio.service';
import { RajGalleryPhoto } from '../raj-shared/raj-invite.utils';
import { RajV1LightboxComponent } from './components/raj-v1-lightbox/raj-v1-lightbox.component';
import { RajV1GateComponent } from './components/raj-v1-gate/raj-v1-gate.component';
import { RajV1CourtyardComponent } from './components/raj-v1-courtyard/raj-v1-courtyard.component';
import { RajV1ScrollComponent } from './components/raj-v1-scroll/raj-v1-scroll.component';
import { RajV1DateComponent } from './components/raj-v1-date/raj-v1-date.component';
import { RajV1EventsComponent } from './components/raj-v1-events/raj-v1-events.component';
import { RajV1GalleryComponent } from './components/raj-v1-gallery/raj-v1-gallery.component';
import { RajV1EaselComponent } from './components/raj-v1-easel/raj-v1-easel.component';

@Component({
  selector: 'app-raj-v1-page',
  standalone: true,
  imports: [
    RajV1GateComponent,
    RajV1CourtyardComponent,
    RajV1ScrollComponent,
    RajV1DateComponent,
    RajV1EventsComponent,
    RajV1GalleryComponent,
    RajV1EaselComponent,
    RajV1LightboxComponent,
  ],
  templateUrl: './raj-v1-page.component.html',
  styleUrl: './raj-v1-page.component.scss',
})
export class RajV1PageComponent implements OnInit, OnDestroy {
  private readonly audioService = inject(WeddingAudioService);

  protected readonly gateOpened = signal(false);
  protected readonly lang = signal<InviteLang>('gu');
  protected readonly lightboxIndex = signal<number | null>(null);
  protected readonly photos: readonly RajGalleryPhoto[] = KANKOTRI_DATA.storyFrames.extraGallery
    .filter((item) => item.caption !== 'Raj & Honey — Close to the Heart')
    .map((item) => ({
      src: item.src,
      captionEn: item.caption,
      captionGu: item.caption,
      aspect: 'portrait',
    }));

  protected readonly activePhoto = computed(() => {
    const idx = this.lightboxIndex();
    return idx === null ? null : this.photos[idx];
  });

  ngOnInit(): void {
    if (typeof document !== 'undefined' && !this.gateOpened()) {
      document.body.style.overflow = 'hidden';
    }
  }

  ngOnDestroy(): void {
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
  }

  protected handleOpenGate(): void {
    this.gateOpened.set(true);
    if (typeof document !== 'undefined') {
      document.body.style.overflow = '';
    }
    if (typeof window !== 'undefined') {
      requestAnimationFrame(() => window.dispatchEvent(new Event('raj-cover-opened')));
    }
    void this.audioService.play();
  }

  protected handleLangChange(next: InviteLang): void {
    this.lang.set(next);
  }

  protected openLightbox(index: number): void {
    this.lightboxIndex.set(index);
    this.preloadAround(index);
  }

  protected closeLightbox(): void {
    this.lightboxIndex.set(null);
  }

  protected stepLightbox(delta: number): void {
    const current = this.lightboxIndex();
    if (current === null) {
      return;
    }
    const len = this.photos.length;
    const next = (current + delta + len) % len;
    this.lightboxIndex.set(next);
    this.preloadAround(next);
  }

  private preloadAround(index: number): void {
    if (typeof Image === 'undefined') {
      return;
    }
    const len = this.photos.length;
    for (const offset of [-1, 1, 2]) {
      const target = this.photos[(index + offset + len) % len];
      const img = new Image();
      img.src = target.src;
    }
  }
}
