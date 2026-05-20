import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent, IonIcon, ModalController } from '@ionic/angular/standalone';
import { ActivatedRoute, Router } from '@angular/router';
import { DomSanitizer } from '@angular/platform-browser';
import { addIcons } from 'ionicons';
import { bookmarkOutline, bookmark, downloadOutline, shareOutline, arrowBackOutline, folderOpenOutline, playOutline, chatbubbleOutline, sendOutline } from 'ionicons/icons';
import { UserAsset, UserStateService } from '../core/user-state.service';
import { AssetsService } from '../core/assets.service';
import { TutorialsService } from '../core/tutorials.service';
import { TutorialModalComponent } from '../tutorials/tutorial-modal.component';

@Component({
  selector: 'app-category',
  templateUrl: 'category.page.html',
  styleUrls: ['category.page.scss'],
  standalone: true,
  imports: [CommonModule, FormsModule, IonContent, IonIcon],
})
export class CategoryPage implements OnInit {
  category: string = '';
  assets: UserAsset[] = [];
  savedAssetIds: Set<number> = new Set();
  selectedAsset: UserAsset | null = null;
  commentText: string = '';
  userComments: Record<number, { text: string; time: string }[]> = {};

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private assetsService: AssetsService,
    private userStateService: UserStateService,
    private tutorialsService: TutorialsService,
    private modalController: ModalController,
    private sanitizer: DomSanitizer
  ) {
    addIcons({
      bookmarkOutline,
      bookmark,
      downloadOutline,
      shareOutline,
      arrowBackOutline,
      folderOpenOutline,
      playOutline,
      chatbubbleOutline,
      sendOutline
    });
  }

  ngOnInit(): void {
    this.category = this.route.snapshot.paramMap.get('category') || '';
    
    // If viewing tutorials, show the interactive tutorial flow instead
    if (this.category.toLowerCase() === 'tutorials') {
      this.openTutorialFlow();
    }
    
    this.loadAssets();
    this.loadSavedAssets();
  }

  async openTutorialFlow(): Promise<void> {
    const modal = await this.modalController.create({
      component: TutorialModalComponent,
      cssClass: 'tutorial-modal',
      breakpoints: [0, 1],
      initialBreakpoint: 1,
    });

    await modal.present();
    
    // After modal is dismissed, go back
    const { data } = await modal.onDidDismiss();
    if (data?.completed) {
      this.router.navigateByUrl('/tabs/home');
    }
  }

  ionViewWillEnter(): void {
    this.loadAssets();
    this.loadSavedAssets();
  }

  loadAssets(): void {
    const categoryMap: Record<string, 'presets' | 'luts' | 'sfx' | 'tutorials'> = {
      'presets': 'presets',
      'luts': 'luts',
      'sfx': 'sfx',
      'tutorials': 'tutorials'
    };
    
    const validCategory = categoryMap[this.category.toLowerCase()];
    if (validCategory) {
      this.assets = this.assetsService.getAssetsByCategory(validCategory);
    } else {
      this.assets = [];
    }
  }

  loadSavedAssets(): void {
    const state = this.userStateService.getState();
    this.savedAssetIds = new Set(state.assets.map(a => a.id));
  }

  isAssetSaved(assetId: number): boolean {
    return this.savedAssetIds.has(assetId);
  }

  toggleSave(asset: UserAsset): void {
    this.userStateService.toggleSavedAsset(asset);
    this.loadSavedAssets();
  }

  viewAssetDetail(asset: UserAsset): void {
    this.selectedAsset = asset;
  }

  backToList(): void {
    this.selectedAsset = null;
  }

  isAssetSelectedSaved(): boolean {
    if (!this.selectedAsset) return false;
    return this.savedAssetIds.has(this.selectedAsset.id);
  }

  toggleSaveSelected(): void {
    if (this.selectedAsset) {
      this.userStateService.toggleSavedAsset(this.selectedAsset);
      this.loadSavedAssets();
    }
  }

  downloadAsset(): void {
    if (this.selectedAsset) {
      console.log(`Downloaded: ${this.selectedAsset.title}`);
    }
  }

  shareAsset(): void {
    if (this.selectedAsset && navigator.share) {
      navigator.share({
        title: this.selectedAsset.title,
        text: this.selectedAsset.description,
        url: window.location.href
      }).catch(err => console.log('Share error:', err));
    }
  }

  getCategoryTitle(): string {
    const titles: Record<string, string> = {
      'presets': 'Presets',
      'luts': 'LUTs',
      'sfx': 'Sound Effects',
      'tutorials': 'Tutorials'
    };
    return titles[this.category.toLowerCase()] || this.category;
  }

  getCategoryColor(): string {
    switch (this.category.toLowerCase()) {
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

  goBack(): void {
    if (this.selectedAsset) {
      this.selectedAsset = null;
    } else {
      void this.router.navigateByUrl('/tabs/explore');
    }
  }

  saveAll(): void {
    // Save all assets in this category
    for (const asset of this.assets) {
      if (!this.isAssetSaved(asset.id)) {
        this.userStateService.toggleSavedAsset(asset);
      }
    }
    this.loadSavedAssets();
  }

  getCategoryLabel(): string {
    if (!this.selectedAsset?.category) return '';
    const labels: Record<string, string> = {
      presets: 'PRESET PACK',
      luts: 'COLOR LOOKUP TABLE',
      sfx: 'SOUND EFFECT',
      tutorials: 'TUTORIAL'
    };
    return labels[this.selectedAsset.category] || this.selectedAsset.category.toUpperCase();
  }

  getEncodedAssetUrl(imageUrl: string): string {
    return imageUrl.replace(/\s/g, '%20');
  }

  submitComment(): void {
    if (this.commentText.trim() && this.selectedAsset) {
      const timeStr = 'JUST NOW';
      const assetId = this.selectedAsset.id;
      if (!this.userComments[assetId]) {
        this.userComments[assetId] = [];
      }
      this.userComments[assetId].unshift({
        text: this.commentText.trim(),
        time: timeStr
      });
      this.commentText = '';
    }
  }

  getCommentsForSelectedAsset(): { text: string; time: string }[] {
    if (!this.selectedAsset) return [];
    return this.userComments[this.selectedAsset.id] || [];
  }
}