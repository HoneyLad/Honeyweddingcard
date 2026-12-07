import { Component, HostListener, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { InviteLang, RAJ_KANKOTRI_DATA } from '../../data/raj-kankotri.data';
import { WeddingAudioService } from '../../services/wedding-audio.service';
import { RajGateComponent } from './components/raj-gate/raj-gate.component';
import { RajCourtyardComponent } from './components/raj-courtyard/raj-courtyard.component';
import { RajScrollComponent } from './components/raj-scroll/raj-scroll.component';
import { RajDateComponent } from './components/raj-date/raj-date.component';
import { RajEventsComponent } from './components/raj-events/raj-events.component';
import { RajGalleryComponent } from './components/raj-gallery/raj-gallery.component';
import { RajEaselComponent } from './components/raj-easel/raj-easel.component';

@Component({
  selector: 'app-raj-page',
  standalone: true,
  imports: [
    RajGateComponent,
    RajCourtyardComponent,
    RajScrollComponent,
    RajDateComponent,
    RajEventsComponent,
    RajGalleryComponent,
    RajEaselComponent,
  ],
  templateUrl: './raj-page.component.html',
  styleUrl: './raj-page.component.scss',
})
export class RajPageComponent implements OnInit, OnDestroy {
  private readonly audioService = inject(WeddingAudioService);

  protected readonly gateOpened = signal(false);
  protected readonly lang = signal<InviteLang>('gu');
  protected readonly lightboxIndex = signal<number | null>(null);
  protected readonly albumPhotos = RAJ_KANKOTRI_DATA.storyFrames.extraGallery;
  protected readonly activePhoto = computed(() => {
    const idx = this.lightboxIndex();
    return idx === null ? null : this.albumPhotos[idx];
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
      requestAnimationFrame(() => {
        window.dispatchEvent(new Event('royal-gate-opened'));
      });
    }
    void this.audioService.play();
  }

  protected handleLangChange(nextLang: InviteLang): void {
    this.lang.set(nextLang);
  }

  protected openLightbox(index: number): void {
    this.lightboxIndex.set(index);
  }

  protected closeLightbox(): void {
    this.lightboxIndex.set(null);
  }

  @HostListener('document:keydown.escape')
  protected onEscapeKey(): void {
    if (this.lightboxIndex() !== null) {
      this.closeLightbox();
    }
  }

  protected stepLightbox(delta: number): void {
    const current = this.lightboxIndex();
    if (current === null) {
      return;
    }
    const len = this.albumPhotos.length;
    this.lightboxIndex.set((current + delta + len) % len);
  }
}
