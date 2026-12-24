import { Injectable, NgZone, inject, signal } from '@angular/core';

interface YTPlayerInstance {
  playVideo(): void;
  pauseVideo(): void;
  seekTo(seconds: number, allowSeekAhead: boolean): void;
  loadVideoById(videoId: string | { videoId: string; startSeconds?: number }): void;
  setLoop?(loopPlaylists: boolean): void;
  getVideoData?(): { video_id?: string };
  getCurrentTime?(): number;
  isMuted?(): boolean;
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
  private readonly zone = inject(NgZone);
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
  private isMutedAutoplay = false;
  private fallbackUnlocked = false;
  private fallbackAudio: HTMLAudioElement | null = null;
  private autoplayCheckTimer: ReturnType<typeof setTimeout> | null = null;
  private watchdogTimer: ReturnType<typeof setTimeout> | null = null;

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
        autoplay: 1,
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
          const iframe = this.ytContainer?.querySelector('iframe') ?? document.getElementById('yt-wedding-player');
          if (iframe instanceof HTMLIFrameElement) {
            iframe.referrerPolicy = 'strict-origin-when-cross-origin';
            iframe.allow = 'autoplay; encrypted-media';
          }
          if (this.wantPlayOnReady && !this.userPaused) {
            if (this.hasInteracted()) {
              this.playYouTubeNow(false);
            } else {
              void this.autoStart();
            }
          }
        },
        onStateChange: (event) => {
          // 1 = PLAYING, 2 = PAUSED, 0 = ENDED
          if (event.data === 1) {
            if (this.youtubeBlocked() || this.activeSource() === 'fallback' || this.userPaused) {
              try {
                this.ytPlayer?.mute();
                this.ytPlayer?.pauseVideo();
              } catch {
                // ignore
              }
              return;
            }
            const currentVideoId = this.ytPlayer?.getVideoData?.()?.video_id;
            if (currentVideoId && currentVideoId !== this.youtubeVideoId) {
              this.ytPlayer?.loadVideoById({
                videoId: this.youtubeVideoId,
                startSeconds: this.startSeconds,
              });
              return;
            }
            if (this.startSeconds > 0 && !this.hasSeekedInitial) {
              const current = this.ytPlayer?.getCurrentTime?.() ?? 0;
              if (current < this.startSeconds - 1) {
                this.hasSeekedInitial = true;
                this.ytPlayer?.seekTo(this.startSeconds, true);
                return;
              }
              this.hasSeekedInitial = true;
            }
            this.zone.run(() => {
              this.activeSource.set('youtube');
              if (!this.isMutedAutoplay) {
                this.clearWatchdog();
                this.isPlaying.set(true);
                this.stopFallback();
              }
            });
          } else if (event.data === 2) {
            this.zone.run(() => {
              if (this.activeSource() === 'youtube') {
                this.isPlaying.set(false);
              }
            });
          } else if (event.data === 0) {
            this.zone.run(() => {
              if (this.wantPlayOnReady && !this.userPaused) {
                this.ytPlayer?.seekTo(this.startSeconds, true);
                this.ytPlayer?.playVideo();
                if (!this.isMutedAutoplay) {
                  this.isPlaying.set(true);
                }
              }
            });
          }
        },
        onError: () => {
          this.switchToFallback(this.wantPlayOnReady && !this.userPaused);
        },
      },
    });
  }

  private playYouTubeNow(muted: boolean): void {
    if (!this.ytPlayer || !this.youtubeReady() || this.youtubeBlocked()) {
      return;
    }
    try {
      this.stopFallback();
      this.activeSource.set('youtube');
      this.isMutedAutoplay = muted;
      if (muted) {
        this.ytPlayer.mute();
      } else {
        this.ytPlayer.unMute();
        this.ytPlayer.setVolume(78);
      }
      if (this.startSeconds > 0 && !this.hasSeekedInitial) {
        const current = this.ytPlayer.getCurrentTime?.() ?? 0;
        if (current < this.startSeconds - 1) {
          this.hasSeekedInitial = true;
          this.ytPlayer.seekTo(this.startSeconds, true);
        }
      }
      this.ytPlayer.playVideo();
      if (!muted && this.ytPlayer.getPlayerState?.() === 1) {
        this.clearWatchdog();
        this.isPlaying.set(true);
        this.stopFallback();
      }
    } catch {
      if (!muted) {
        this.switchToFallback(true);
      }
    }
  }

  private switchToFallback(autoplay: boolean): void {
    this.clearWatchdog();
    if (this.autoplayCheckTimer !== null) {
      clearTimeout(this.autoplayCheckTimer);
      this.autoplayCheckTimer = null;
    }
    this.youtubeBlocked.set(true);
    this.activeSource.set('fallback');
    if (this.ytPlayer) {
      try {
        this.ytPlayer.mute();
        this.ytPlayer.pauseVideo();
      } catch {
        // ignore
      }
    }
    if (autoplay && !this.userPaused) {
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
        if (this.activeSource() === 'fallback' && !audio.muted) {
          this.isPlaying.set(true);
        }
      });
      audio.addEventListener('pause', () => {
        if (this.activeSource() === 'fallback') {
          this.isPlaying.set(false);
        }
      });
      audio.addEventListener('ended', () => {
        if (this.activeSource() === 'fallback' && this.wantPlayOnReady && !this.userPaused) {
          audio.currentTime = 0;
          void audio.play();
        }
      });
      this.fallbackAudio = audio;
    }
    return this.fallbackAudio;
  }

  /**
   * Synchronously primes HTMLAudioElement inside a user gesture so iOS Safari
   * and Android Chrome allow the 3-second watchdog to start fallback audio later.
   */
  private unlockFallbackAudio(): void {
    if (this.fallbackUnlocked) {
      return;
    }
    const audio = this.ensureFallbackAudio();
    if (!audio) {
      return;
    }
    this.fallbackUnlocked = true;
    audio.muted = true;
    const p = audio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        if (this.activeSource() !== 'fallback') {
          audio.pause();
          audio.currentTime = 0;
        }
        audio.muted = false;
      }).catch(() => {
        audio.muted = false;
        this.fallbackUnlocked = false;
      });
    }
  }

  private async playFallback(): Promise<boolean> {
    if (this.ytPlayer) {
      try {
        this.ytPlayer.mute();
        this.ytPlayer.pauseVideo();
      } catch {
        // ignore
      }
    }
    const audio = this.ensureFallbackAudio();
    if (!audio) {
      return false;
    }
    try {
      audio.muted = false;
      audio.volume = 0.68;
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

  private clearWatchdog(): void {
    if (this.watchdogTimer !== null) {
      clearTimeout(this.watchdogTimer);
      this.watchdogTimer = null;
    }
  }

  private schedulePlayWatchdog(): void {
    if (typeof window === 'undefined' || this.watchdogTimer !== null || !this.hasInteracted()) {
      return;
    }
    this.watchdogTimer = setTimeout(() => {
      this.watchdogTimer = null;
      if (this.userPaused || !this.wantPlayOnReady || this.youtubeBlocked()) {
        return;
      }
      const state = this.ytPlayer?.getPlayerState?.();
      // 1 = PLAYING, 3 = BUFFERING — do not interrupt real YouTube song if it is playing or buffering
      if (state === 1 || state === 3) {
        return;
      }
      if (!this.isPlaying()) {
        this.switchToFallback(true);
      }
    }, 4000);
  }

  async autoStart(): Promise<boolean> {
    if (this.userPaused || (this.isPlaying() && !this.isMutedAutoplay)) {
      return this.isPlaying();
    }
    this.wantPlayOnReady = true;

    if (!this.youtubeBlocked() && this.ytPlayer && this.youtubeReady()) {
      this.playYouTubeNow(false);

      // If browser/mobile blocked unmuted autoplay, pre-buffer muted so first tap unmutes instantly
      if (typeof window !== 'undefined' && this.autoplayCheckTimer === null) {
        this.autoplayCheckTimer = setTimeout(() => {
          this.autoplayCheckTimer = null;
          if (this.userPaused || this.hasInteracted()) {
            return;
          }
          const state = this.ytPlayer?.getPlayerState?.();
          if (state !== 1) {
            this.playYouTubeNow(true);
          }
        }, 250);
      }
      return true;
    }

    if (!this.youtubeBlocked() && !this.youtubeReady()) {
      return false;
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
    this.isMutedAutoplay = false;
    this.unlockFallbackAudio();

    if (!this.youtubeBlocked() && this.ytPlayer && this.youtubeReady()) {
      this.playYouTubeNow(false);
      this.schedulePlayWatchdog();
      return true;
    }

    if (!this.youtubeBlocked() && !this.youtubeReady()) {
      return false;
    }

    this.activeSource.set('fallback');
    return this.playFallback();
  }

  pause(): void {
    this.hasInteracted.set(true);
    this.userPaused = true;
    this.wantPlayOnReady = false;
    this.isMutedAutoplay = false;
    this.clearWatchdog();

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
    if (this.userPaused || (this.isPlaying() && !this.isMutedAutoplay)) {
      return;
    }
    await this.play();
  }
}
