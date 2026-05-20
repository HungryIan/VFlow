import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonChip,
  IonContent,
  IonIcon,
  IonLabel
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  ellipsisVertical,
  heart,
  searchOutline
} from 'ionicons/icons';
import { UserAsset, UserStateService } from '../core/user-state.service';

@Component({
  selector: 'app-search',
  templateUrl: './search.page.html',
  styleUrls: ['./search.page.scss'],
  standalone: true,
  imports: [IonChip, IonContent, IonIcon, IonLabel, CommonModule, FormsModule]
})
export class SearchPage {
  activeFilter = 'All';
  filters = ['All', 'Presets', 'Tutorials', 'LUTs', 'SFX'];

  assets: UserAsset[] = [];

  constructor(
    private userStateService: UserStateService,
    private router: Router
  ) {
    addIcons({
      arrowBackOutline,
      ellipsisVertical,
      heart,
      searchOutline
    });
    this.refreshAssets();
  }

  ionViewWillEnter(): void {
    this.refreshAssets();
  }

  get filteredAssets(): UserAsset[] {
    if (this.activeFilter === 'All') {
      return this.assets;
    }

    // Map filter label to the category value used in assets
    const filterToCategoryMap: Record<string, string> = {
      'Presets': 'presets',
      'Tutorials': 'tutorials',
      'LUTs': 'luts',
      'SFX': 'sfx'
    };

    const categoryKey = filterToCategoryMap[this.activeFilter];
    if (categoryKey) {
      return this.assets.filter((asset) => asset.category === categoryKey);
    }

    // Fallback: match by type string (case-insensitive)
    return this.assets.filter((asset) => asset.type.toLowerCase().includes(this.activeFilter.toLowerCase()));
  }

  setFilter(filter: string): void {
    this.activeFilter = filter;
  }

  openExplore(): void {
    void this.router.navigateByUrl('/tabs/explore');
  }

  openAssetDetail(asset: UserAsset): void {
    void this.router.navigateByUrl(`/tabs/asset/${asset.id}`);
  }

  toggleSaved(asset: UserAsset): void {
    this.userStateService.toggleSavedAsset(asset);
    this.refreshAssets();
  }

  private refreshAssets(): void {
    this.assets = this.userStateService.getState().assets;
  }
}
