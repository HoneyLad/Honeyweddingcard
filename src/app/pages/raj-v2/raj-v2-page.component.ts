import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { InviteLang } from '../../data/raj-kankotri.data';
import { KANKOTRI_DATA } from '../../data/kankotri.data';
import { WeddingAudioService } from '../../services/wedding-audio.service';
import { RajGalleryPhoto } from '../raj-shared/raj-invite.utils';
import { RajV2LightboxComponent } from './components/raj-v2-lightbox/raj-v2-lightbox.component';
import { RajV2GateComponent } from './components/raj-v2-gate/raj-v2-gate.component';
import { RajV2CourtyardComponent } from './components/raj-v2-courtyard/raj-v2-courtyard.component';
import { RajV2ScrollComponent } from './components/raj-v2-scroll/raj-v2-scroll.component';
import { RajV2DateComponent } from './components/raj-v2-date/raj-v2-date.component';
import { RajV2EventsComponent } from './components/raj-v2-events/raj-v2-events.component';
import { RajV2GalleryComponent } from './components/raj-v2-gallery/raj-v2-gallery.component';
import { RajV2EaselComponent } from './components/raj-v2-easel/raj-v2-easel.component';

@Component({
  selector: 'app-raj-v2-page',
  standalone: true,
  imports: [
    RajV2GateComponent,
    RajV2CourtyardComponent,
    RajV2ScrollComponent,
    RajV2DateComponent,
    RajV2EventsComponent,
    RajV2GalleryComponent,
    RajV2EaselComponent,
    RajV2LightboxComponent,
  ],
  templateUrl: './raj-v2-page.component.html',
  styleUrl: './raj-v2-page.component.scss',
})
export class RajV2PageComponent implements OnInit, OnDestroy {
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
    this.lightboxIndex.set((current + delta + len) % len);
  }
}
