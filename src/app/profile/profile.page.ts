import { Component } from '@angular/core';
import {
  IonContent, IonTitle,
  IonIcon, IonChip, IonLabel, IonCard
} from '@ionic/angular/standalone';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { addIcons } from 'ionicons';
import {
  notificationsOutline, heart, heartOutline, arrowForwardOutline
} from 'ionicons/icons';
import { UserAsset, UserStateService } from '../core/user-state.service';

@Component({
  selector: 'app-profile',
  templateUrl: 'profile.page.html',
  styleUrls: ['profile.page.scss'],
  standalone: true,
  imports: [
    CommonModule, FormsModule,
    IonContent, IonTitle,
    IonIcon, IonChip, IonLabel, IonCard, RouterLink
  ]
})
export class ProfilePage {
  profileProgress = 0;
  profileName = '';
  profileTitle = 'Senior Motion Architect';
  savedCount = 0;
  points = 0;
  lessons = 0;
  activeFilter = 'all';
  filters = [
    { key: 'all', label: 'All Assets' },
    { key: 'luts', label: 'LUTs' },
    { key: 'overlays', label: 'Overlays' }
  ];

  assets: UserAsset[] = [];

  get filteredAssets(): UserAsset[] {
    if (this.activeFilter === 'all') return this.assets;
    return this.assets.filter(a => a.type.toLowerCase().includes(this.activeFilter));
  }

  get circumference(): number {
    return 2 * Math.PI * 80;
  }

  get strokeDashoffset(): number {
    return this.circumference - (this.profileProgress / 100) * this.circumference;
  }

  constructor(
    private router: Router,
    private userStateService: UserStateService
  ) {
    addIcons({
      notificationsOutline,
      heart, heartOutline, arrowForwardOutline
    });

    this.refreshState();
  }

  ionViewWillEnter(): void {
    this.refreshState();
  }

  toggleFavorite(asset: UserAsset) {
    this.userStateService.toggleFavorite(asset.id);
    this.refreshState();
  }

  getEncodedAssetUrl(imageUrl: string): string {
    return imageUrl.replace(/\s/g, '%20');
  }

  setFilter(filterKey: string) {
    this.activeFilter = filterKey;
  }

  logout(): void {
    localStorage.removeItem('auth_token');
    void this.router.navigateByUrl('/splash', { replaceUrl: true });
  }

  private refreshState(): void {
    const state = this.userStateService.getState();
    this.profileProgress = state.progress;
    this.profileName = state.fullName;
    this.savedCount = state.savedCount;
    this.points = state.points;
    this.lessons = state.lessons;
    this.assets = [...state.assets];
  }
}
