import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonIcon, IonChip, IonLabel, IonBadge } from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import { bookmark, bookmarkOutline, notificationsOutline } from 'ionicons/icons';
import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer, SafeStyle } from '@angular/platform-browser';
import { UserAsset, UserStateService } from '../core/user-state.service';

type AssetCategory = 'all' | 'presets' | 'tutorials' | 'luts' | 'sfx';
type LibraryAsset = UserAsset & {
  category: 'presets' | 'tutorials' | 'luts' | 'sfx';
  tag: 'overlays' | 'luts' | 'sfx';
  thumbnailClass: string;
  size: string;
};

@Component({
  selector: 'app-songs',
  templateUrl: './songs.page.html',
  styleUrls: ['./songs.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonContent,
    IonIcon,
    IonChip,
    IonLabel,
    IonBadge
  ]
})
export class SongsPage implements OnInit {
  activeCategory: AssetCategory = 'all';

  readonly categories = [
    { key: 'all' as const, label: 'All Assets' },
    { key: 'presets' as const, label: 'Presets' },
    { key: 'tutorials' as const, label: 'Tutorials' },
    { key: 'luts' as const, label: 'LUTs' },
    { key: 'sfx' as const, label: 'SFX' }
  ];

  assets: LibraryAsset[] = [];

  constructor(
    private userStateService: UserStateService,
    private router: Router,
    private route: ActivatedRoute,
    private sanitizer: DomSanitizer
  ) {
    addIcons({ bookmark, bookmarkOutline, notificationsOutline });
    this.refreshAssets();
  }

  ngOnInit(): void {
    // Handle category query parameter from home page navigation
    this.route.queryParams.subscribe((params) => {
      if (params['category']) {
        this.activeCategory = params['category'] as AssetCategory;
      } else {
        this.activeCategory = 'all';
      }
    });
  }

  ionViewWillEnter(): void {
    this.refreshAssets();
  }

  get filteredAssets(): LibraryAsset[] {
    if (this.activeCategory === 'all') {
      return this.assets;
    }

    return this.assets.filter((asset) => asset.category === this.activeCategory);
  }

  setCategory(category: AssetCategory): void {
    this.activeCategory = category;
  }

  toggleSaved(asset: LibraryAsset): void {
    this.userStateService.toggleSavedAsset(asset);
    this.refreshAssets();
  }

  openSavedAssets(): void {
    void this.router.navigateByUrl('/tabs/saved');
  }

  openAssetDetail(asset: LibraryAsset): void {
    // Navigate to asset detail within tabs to keep tab bar visible
    void this.router.navigateByUrl(`/tabs/asset/${asset.id}`);
  }

  private refreshAssets(): void {
    this.assets = this.userStateService.getLibraryAssets().map((asset) => asset as LibraryAsset);
  }

  getBackgroundImage(asset: LibraryAsset): SafeStyle {
    // Encode spaces in the URL path
    const encodedUrl = asset.imageUrl.replace(/\s/g, '%20');
    return this.sanitizer.bypassSecurityTrustStyle(`background-image: url('${encodedUrl}')`);
  }

  getImageUrl(asset: LibraryAsset): string {
    // Encode spaces in the URL path for use in url() function
    return `"${asset.imageUrl.replace(/\s/g, '%20')}"`;
  }
}