import { Injectable, signal } from '@angular/core';

interface YTPlayerInstance {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  loadVideoById(videoId: string | { videoId: string; startSeconds?: number }): void;
  setLoop?(loopPlaylists: boolean): void;
  getVideoData?(): { video_id?: string };
  unMute(): void;
  mute(): void;
  setVolume(volume: number): void;
  getPlayerState(): number;
  destroy(): void;
}

interface YTGlobal {
  Player: new (
    elementId: string | HTMLElement,
    options: {
      height?: string | number;
      width?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number }) => void;
        onError?: (event: { data: number }) => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
}

declare global {
  interface Window {
    YT?: YTGlobal;
    onYouTubeIframeAPIReady?: () => void;
  }
}

@Injectable({
  providedIn: 'root',
})
export class WeddingAudioService {
  readonly isPlaying = signal(false);
  readonly hasInteracted = signal(false);
  readonly youtubeReady = signal(false);
  readonly youtubeBlocked = signal(false);
  readonly activeSource = signal<'youtube' | 'fallback'>('youtube');

  private youtubeVideoId = 'MWT0Bg1D1P4';
  private startSeconds = 0;
  private readonly fallbackAudioSrc = '/assets/audio/wedding-song.mp3';

  private ytPlayer: YTPlayerInstance | null = null;
  private ytContainer: HTMLElement | null = null;
  private ytInitStarted = false;
  private wantPlayOnReady = false;
  private userPaused = false;
  private hasSeekedInitial = false;
  private fallbackAudio: HTMLAudioElement | null = null;

  setVideoId(videoId: string, startSeconds = 0): void {
    if (!videoId) {
      return;
    }
    const changed = this.youtubeVideoId !== videoId || this.startSeconds !== startSeconds;
    this.youtubeVideoId = videoId;
    this.startSeconds = startSeconds;
    if (changed) {
      this.hasSeekedInitial = false;
    }
    if (changed && this.ytPlayer && this.youtubeReady() && !this.youtubeBlocked()) {
      try {
        this.ytPlayer.loadVideoById({ videoId, startSeconds: this.startSeconds });
        if (!this.wantPlayOnReady && !this.isPlaying()) {
          this.ytPlayer.pauseVideo();
        }
      } catch {
        // ignore if player is not ready yet
      }
    }
  }

  initYouTubePlayer(hostElement: HTMLElement): void {
    this.ensureFallbackAudio();
    if (typeof window === 'undefined' || this.ytInitStarted || this.youtubeBlocked()) {
      return;
    }
    this.ytInitStarted = true;
    this.ytContainer = hostElement;

    if (window.YT?.Player) {
      this.createPlayer();
      return;
    }

    const prevReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      prevReady?.();
      this.createPlayer();
    };

    if (!document.querySelector('script[src*="youtube.com/iframe_api"]')) {
      const tag = document.createElement('script');
      tag.src = 'https://www.youtube.com/iframe_api';
      tag.async = true;
      tag.onerror = () => this.switchToFallback(this.wantPlayOnReady);
      document.head.appendChild(tag);
    }
  }

  private createPlayer(): void {
    if (!this.ytContainer || !window.YT?.Player || this.ytPlayer) {
      return;
    }
    this.ytPlayer = new window.YT.Player(this.ytContainer, {
      width: 200,
      height: 200,
      videoId: this.youtubeVideoId,
      playerVars: {
        autoplay: 0,
        controls: 0,
        disablekb: 1,
        fs: 0,
        loop: 1,
        playlist: this.youtubeVideoId,
        playsinline: 1,
        rel: 0,
        modestbranding: 1,
        start: this.startSeconds,
        origin: window.location.origin,
      },
      events: {
        onReady: (event) => {
          this.youtubeReady.set(true);
          event.target.setLoop?.(true);
          // Ensure iframe has strict-origin-when-cross-origin referrer policy
          const iframe = this.ytContainer?.querySelector('iframe') ?? document.getElementById('yt-wedding-player');
          if (iframe instanceof HTMLIFrameElement) {
            iframe.referrerPolicy = 'strict-origin-when-cross-origin';
            iframe.allow = 'autoplay; encrypted-media';
          }
          if (this.wantPlayOnReady && !this.userPaused) {
            event.target.unMute();
            event.target.setVolume(78);
            if (this.startSeconds > 0 && !this.hasSeekedInitial) {
              this.hasSeekedInitial = true;
              event.target.seekTo(this.startSeconds, true);
            }
            event.target.playVideo();
          }
        },
        onStateChange: (event) => {
          // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
          if (event.data === 1) {
            const currentVideoId = this.ytPlayer?.getVideoData?.()?.video_id;
            if (currentVideoId && currentVideoId !== this.youtubeVideoId) {
              this.ytPlayer?.loadVideoById(this.youtubeVideoId);
              return;
            }
            this.activeSource.set('youtube');
            this.isPlaying.set(true);
            this.stopFallback();
          } else if (event.data === 2) {
            if (this.activeSource() === 'youtube') {
              this.isPlaying.set(false);
            }
          } else if (event.data === 0) {
            if (this.wantPlayOnReady) {
              this.ytPlayer?.seekTo(0, true);
              this.ytPlayer?.playVideo();
              this.isPlaying.set(true);
            }
          }
        },
        onError: () => {
          // YouTube embed disabled/unavailable (e.g. 101/150/153) -> fallback cleanly
          this.switchToFallback(this.wantPlayOnReady || this.isPlaying());
        },
      },
    });
  }

  private switchToFallback(autoplay: boolean): void {
    this.youtubeBlocked.set(true);
    this.activeSource.set('fallback');
    if (autoplay) {
      void this.playFallback();
    }
  }

  private ensureFallbackAudio(): HTMLAudioElement | null {
    if (typeof window === 'undefined') {
      return null;
    }
    if (!this.fallbackAudio) {
      const audio = new Audio(this.fallbackAudioSrc);
      audio.loop = true;
      audio.preload = 'auto';
      audio.volume = 0.68;
      audio.addEventListener('play', () => {
        if (this.activeSource() === 'fallback') {
          this.isPlaying.set(true);
        }
      });
      audio.addEventListener('pause', () => {
        if (this.activeSource() === 'fallback') {
          this.isPlaying.set(false);
        }
      });
      audio.addEventListener('ended', () => {
        if (this.activeSource() === 'fallback' && this.wantPlayOnReady) {
          audio.currentTime = 0;
          void audio.play();
        }
      });
      this.fallbackAudio = audio;
    }
    return this.fallbackAudio;
  }

  private async playFallback(): Promise<boolean> {
    const audio = this.ensureFallbackAudio();
    if (!audio) {
      return false;
    }
    try {
      await audio.play();
      this.isPlaying.set(true);
      return true;
    } catch {
      this.isPlaying.set(false);
      return false;
    }
  }

  private stopFallback(): void {
    if (this.fallbackAudio && !this.fallbackAudio.paused) {
      this.fallbackAudio.pause();
    }
  }

  async autoStart(): Promise<boolean> {
    if (this.userPaused || this.isPlaying()) {
      return this.isPlaying();
    }
    this.wantPlayOnReady = true;

    if (!this.youtubeBlocked() && this.ytPlayer && this.youtubeReady()) {
      try {
        this.activeSource.set('youtube');
        this.ytPlayer.unMute();
        this.ytPlayer.setVolume(78);
        if (this.startSeconds > 0 && !this.hasSeekedInitial) {
          this.hasSeekedInitial = true;
          this.ytPlayer.seekTo(this.startSeconds, true);
        }
        this.ytPlayer.playVideo();
        return true;
      } catch {
        return false;
      }
    }

    if (this.youtubeBlocked()) {
      this.activeSource.set('fallback');
      return this.playFallback();
    }

    return false;
  }

  async play(): Promise<boolean> {
    this.hasInteracted.set(true);
    this.userPaused = false;
    this.wantPlayOnReady = true;

    if (!this.youtubeBlocked() && this.ytPlayer && this.youtubeReady()) {
      try {
        this.activeSource.set('youtube');
        this.ytPlayer.unMute();
        this.ytPlayer.setVolume(78);
        if (this.startSeconds > 0 && !this.hasSeekedInitial) {
          this.hasSeekedInitial = true;
          this.ytPlayer.seekTo(this.startSeconds, true);
        }
        this.ytPlayer.playVideo();
        this.isPlaying.set(true);
        return true;
      } catch {
        this.switchToFallback(true);
        return true;
      }
    }

    if (!this.youtubeBlocked() && !this.youtubeReady()) {
      // Wait for YouTube player onReady so the exact selected song plays without switching to a different fallback track
      return false;
    }

    this.activeSource.set('fallback');
    return this.playFallback();
  }

  pause(): void {
    this.hasInteracted.set(true);
    this.userPaused = true;
    this.wantPlayOnReady = false;

    if (!this.youtubeBlocked() && this.ytPlayer && this.youtubeReady()) {
      try {
        this.ytPlayer.pauseVideo();
      } catch {
        // ignore
      }
    }
    this.stopFallback();
    this.isPlaying.set(false);
  }

  async toggle(): Promise<void> {
    if (this.isPlaying()) {
      this.pause();
    } else {
      await this.play();
    }
  }

  async startOnFirstGesture(): Promise<void> {
    if (this.userPaused || this.isPlaying()) {
      return;
    }
    await this.play();
  }
}
