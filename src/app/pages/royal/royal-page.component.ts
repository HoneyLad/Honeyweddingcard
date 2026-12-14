import { Component, HostListener, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { InviteLang, KANKOTRI_DATA } from '../../data/kankotri.data';
import { WeddingAudioService } from '../../services/wedding-audio.service';
import { RoyalGateComponent } from './components/royal-gate/royal-gate.component';
import { RoyalCourtyardComponent } from './components/royal-courtyard/royal-courtyard.component';
import { RoyalScrollComponent } from './components/royal-scroll/royal-scroll.component';
import { RoyalDateComponent } from './components/royal-date/royal-date.component';
import { RoyalEventsComponent } from './components/royal-events/royal-events.component';
import { RoyalGalleryComponent } from './components/royal-gallery/royal-gallery.component';
import { RoyalEaselComponent } from './components/royal-easel/royal-easel.component';

@Component({
  selector: 'app-royal-page',
  standalone: true,
  imports: [
    RoyalGateComponent,
    RoyalCourtyardComponent,
    RoyalScrollComponent,
    RoyalDateComponent,
    RoyalEventsComponent,
    RoyalGalleryComponent,
    RoyalEaselComponent,
  ],
  templateUrl: './royal-page.component.html',
  styleUrl: './royal-page.component.scss',
})
export class RoyalPageComponent implements OnInit, OnDestroy {
  private readonly audioService = inject(WeddingAudioService);

  protected readonly gateOpened = signal(false);
  protected readonly lang = signal<InviteLang>('gu');
  protected readonly lightboxIndex = signal<number | null>(null);
  protected readonly albumPhotos = KANKOTRI_DATA.storyFrames.extraGallery;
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
    this.preloadAround(index);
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
    const next = (current + delta + len) % len;
    this.lightboxIndex.set(next);
    this.preloadAround(next);
  }

  private preloadAround(index: number): void {
    if (typeof Image === 'undefined') {
      return;
    }
    const len = this.albumPhotos.length;
    for (const offset of [-1, 1, 2]) {
      const target = this.albumPhotos[(index + offset + len) % len];
      const img = new Image();
      img.src = target.src;
    }
  }
}
