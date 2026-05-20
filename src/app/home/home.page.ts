import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonIcon, IonSpinner } from '@ionic/angular/standalone';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import {
  gridOutline,
  playOutline,
  bookmarkOutline,
  musicalNotesOutline,
  playCircleOutline,
  pauseCircleOutline,
  downloadOutline,
} from 'ionicons/icons';
import { UserAsset, UserStateService } from '../core/user-state.service';
import { AssetsService } from '../core/assets.service';

interface FeaturedCard {
  title: string;
  subtitle: string;
  imageUrl: string;
  styleClass: string;
}

export interface ItunesTrack {
  trackId: number;
  trackName: string;
  artistName: string;
  collectionName: string;
  artworkUrl100: string;
  previewUrl: string;
  trackTimeMillis: number;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonIcon, IonSpinner],
})
export class HomePage implements OnInit {
  featuredCards: FeaturedCard[] = [
    {
      title: 'Premiere',
      subtitle: 'Optimized workflows for professionals',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuApO6ufvN2g5k6EhPYvSJ-tiuCr9gZGeo9HqledSa4TAAqLCMeqK9RTcMn0ze7RNMh_cnplFZmq1WuV8q48dRqdom4RFpa0Wjfq7oI388yKHl0KN7DPrPFZEgAEf7yCD13XNd3szKn2fK-dBe6osK9BB1X-lBxirS_jdf0rPkyM9Vhmq7jPPATgDe_GN1YcS3doyIRC8kbxJyVLd8Bf924n8XfvpGFI-uybP_4qwQh9JiHHajd-uPqPYY9SPytUWYMfNSO2OCa1sYRz',
      styleClass: 'premiere',
    },
    {
      title: 'Packs',
      subtitle: 'Next-gen energy simulations',
      imageUrl:
        'https://lh3.googleusercontent.com/aida-public/AB6AXuBrdwQtU_c7GK5OLDgRYqSbvHX-6m0-J11ZANwL7YeBEtlGnz5kZTmFyRhLz9OW0QrK_Vf5DCasc7HN15_RIOdsMsfLTiP1-8Ev3T5cE6yZZkqarh7OJAtYxeynctd9tpKj4RYEgx-hskeMo8H3nUw79gOeAjjdfygTdEhWq7u2a1ADTa0917F-gggw12_P0ZL98EVV-9t6BCKj8KvYM2PWeke4lGxGcXgTUB-T9JXC6Cz8NfcjMECNt0-SFk2QDXEdcRFSK8nq1AZo',
      styleClass: 'packs',
    },
  ];

  progress = 0;
  tutorialsMastered = 0;
  recentAssets: UserAsset[] = [];
  presetsAssets: UserAsset[] = [];
  lutsAssets: UserAsset[] = [];
  sfxAssets: UserAsset[] = [];
  tutorialsAssets: UserAsset[] = [];
  assetCounts = { presets: 0, luts: 0, sfx: 0, tutorials: 0, total: 0 };

  // iTunes music state
  musicTracks = signal<ItunesTrack[]>([]);
  musicLoading = signal(true);
  playingTrackId = signal<number | null>(null);
  downloadingTrackIds = signal<Set<number>>(new Set());
  private currentAudio: HTMLAudioElement | null = null;

  constructor(
    private userStateService: UserStateService,
    private assetsService: AssetsService,
    private router: Router,
    private http: HttpClient,
  ) {
    addIcons({
      gridOutline,
      playOutline,
      bookmarkOutline,
      musicalNotesOutline,
      playCircleOutline,
      pauseCircleOutline,
      downloadOutline,
    });

    this.refreshState();
  }

  ngOnInit(): void {
    this.loadMusicTracks();
  }

  ionViewWillEnter(): void {
    this.refreshState();
  }

  ionViewWillLeave(): void {
    this.stopAudio();
  }

  // ── iTunes API ──────────────────────────────────────────────
  private loadMusicTracks(): void {
    this.musicLoading.set(true);
    const url =
      'https://itunes.apple.com/search?term=cinematic+ambient&media=music&limit=10&entity=song';

    this.http.get<{ results: ItunesTrack[] }>(url).subscribe({
      next: (res) => {
        this.musicTracks.set(res.results.filter((t) => !!t.previewUrl));
        this.musicLoading.set(false);
      },
      error: () => {
        this.musicLoading.set(false);
      },
    });
  }

  togglePlay(track: ItunesTrack): void {
    if (this.playingTrackId() === track.trackId) {
      if (this.currentAudio && !this.currentAudio.paused) {
        this.currentAudio.pause();
        this.playingTrackId.set(null);
      } else {
        this.currentAudio?.play();
        this.playingTrackId.set(track.trackId);
      }
      return;
    }

    this.stopAudio();

    const audio = new Audio(track.previewUrl);
    this.currentAudio = audio;
    this.playingTrackId.set(track.trackId);
    audio.play();
    audio.addEventListener('ended', () => this.playingTrackId.set(null));
  }

  private stopAudio(): void {
    if (this.currentAudio) {
      this.currentAudio.pause();
      this.currentAudio.currentTime = 0;
      this.currentAudio = null;
    }
    this.playingTrackId.set(null);
  }

  isPlaying(trackId: number): boolean {
    return this.playingTrackId() === trackId;
  }

  isDownloading(trackId: number): boolean {
    return this.downloadingTrackIds().has(trackId);
  }

  async downloadTrack(track: ItunesTrack, event: Event): Promise<void> {
    event.stopPropagation();
    if (this.isDownloading(track.trackId)) return;

    const ids = new Set(this.downloadingTrackIds());
    ids.add(track.trackId);
    this.downloadingTrackIds.set(ids);

    try {
      const response = await fetch(track.previewUrl);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = `${track.artistName} - ${track.trackName}.m4a`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } catch {
      console.error('Download failed for', track.trackName);
    } finally {
      const updated = new Set(this.downloadingTrackIds());
      updated.delete(track.trackId);
      this.downloadingTrackIds.set(updated);
    }
  }

  formatDuration(ms: number): string {
    const s = Math.floor(ms / 1000);
    return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  }

  // ── Existing methods ────────────────────────────────────────
  openExplore(): void {
    void this.router.navigateByUrl('/tabs/explore');
  }

  openSaved(): void {
    void this.router.navigateByUrl('/tabs/saved');
  }

  toggleSaved(asset: UserAsset): void {
    this.userStateService.toggleSavedAsset(asset);
    this.refreshState();
  }

  viewAssetDetail(assetId: number): void {
    // Navigate to asset detail within tabs to keep tab bar visible
    void this.router.navigateByUrl(`/tabs/asset/${assetId}`);
  }

  viewCategory(category: string): void {
    // Navigate to category within tabs to keep tab bar visible
    void this.router.navigateByUrl(`/tabs/category/${category}`);
  }

  getBackgroundImageStyle(url: string): { [key: string]: string } {
    // Check if it's an external URL (http/https) - don't encode
    if (url.startsWith('http')) {
      return { 'background-image': `url('${url}')` };
    }
    // For local asset paths with spaces, encode properly
    return { 'background-image': `url('${encodeURI(url)}')` };
  }

  private refreshState(): void {
    const state = this.userStateService.getState();
    this.progress = state.progress;
    this.tutorialsMastered = state.tutorialsMastered;
    this.recentAssets = state.assets.slice(0, 4);

    this.presetsAssets = this.assetsService.getAssetsByCategory('presets').slice(0, 3);
    this.lutsAssets = this.assetsService.getAssetsByCategory('luts').slice(0, 3);
    this.sfxAssets = this.assetsService.getAssetsByCategory('sfx').slice(0, 3);
    this.tutorialsAssets = this.assetsService.getAssetsByCategory('tutorials').slice(0, 3);

    const counts = this.assetsService.getAllCategoryCounts();
    this.assetCounts = {
      presets: counts['presets'],
      luts: counts['luts'],
      sfx: counts['sfx'],
      tutorials: counts['tutorials'],
      total: counts['total'],
    };
  }
}
