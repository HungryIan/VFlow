import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { ActivatedRoute, Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { closeOutline, downloadOutline, bookmarkOutline, shareOutline } from 'ionicons/icons';
import { UserAsset, UserStateService } from '../core/user-state.service';
import { AssetsService } from '../core/assets.service';

@Component({
  selector: 'app-asset-detail',
  templateUrl: 'asset-detail.page.html',
  styleUrls: ['asset-detail.page.scss'],
  standalone: true,
  imports: [CommonModule, IonContent, IonIcon],
})
export class AssetDetailPage implements OnInit {
  asset: UserAsset | null = null;
  isSaved = false;
  isOpen = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private assetsService: AssetsService,
    private userStateService: UserStateService
  ) {
    addIcons({
      closeOutline,
      downloadOutline,
      bookmarkOutline,
      shareOutline
    });
  }

  ngOnInit(): void {
    const assetId = Number(this.route.snapshot.paramMap.get('id'));
    if (assetId) {
      this.asset = this.assetsService.getAssetById(assetId) || null;
      if (this.asset) {
        this.checkIfSaved();
      }
    }
  }

  checkIfSaved(): void {
    if (this.asset) {
      const state = this.userStateService.getState();
      this.isSaved = state.assets.some((saved) => saved.id === this.asset?.id);
    }
  }

  toggleSave(): void {
    if (this.asset) {
      this.userStateService.toggleSavedAsset(this.asset);
      this.isSaved = !this.isSaved;
    }
  }

  downloadAsset(): void {
    if (this.asset) {
      // Show success feedback
      console.log(`Downloaded: ${this.asset.title}`);
      // In a real app, this would trigger actual download
    }
  }

  shareAsset(): void {
    if (this.asset && navigator.share) {
      navigator.share({
        title: this.asset.title,
        text: this.asset.description,
        url: window.location.href
      }).catch(err => console.log('Share error:', err));
    }
  }

  closeModal(): void {
    this.isOpen = false;
    void this.router.navigateByUrl('/tabs/explore');
  }

  onModalDismiss(): void {
    this.isOpen = false;
    void this.router.navigateByUrl('/tabs/explore');
  }

  getEncodedAssetUrl(imageUrl: string): string {
    return imageUrl.replace(/\s/g, '%20');
  }

  getCategoryColor(): string {
    switch (this.asset?.category) {
      case 'presets':
        return '#ff00ff';
      case 'luts':
        return '#00ffff';
      case 'sfx':
        return '#ffff00';
      case 'tutorials':
        return '#55fe7e';
      default:
        return '#55fe7e';
    }
  }

  getCategoryLabel(): string {
    if (!this.asset?.category) return '';
    const labels: Record<string, string> = {
      presets: 'PRESET PACK',
      luts: 'COLOR LOOKUP TABLE',
      sfx: 'SOUND EFFECT',
      tutorials: 'TUTORIAL'
    };
    return labels[this.asset.category] || this.asset.category.toUpperCase();
  }
}
