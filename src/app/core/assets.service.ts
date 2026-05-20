import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable } from 'rxjs';
import { UserAsset } from './user-state.service';
import {
  ALL_LIBRARY_ASSETS,
  PRESETS_ASSETS,
  LUTS_ASSETS,
  SFX_ASSETS,
  TUTORIALS_ASSETS,
  getAssetsByCategory
} from './assets-library';

@Injectable({
  providedIn: 'root'
})
export class AssetsService {
  private allAssetsSubject = new BehaviorSubject<UserAsset[]>(ALL_LIBRARY_ASSETS);
  private filteredAssetsSubject = new BehaviorSubject<UserAsset[]>(ALL_LIBRARY_ASSETS);
  private currentCategorySubject = new BehaviorSubject<'all' | 'presets' | 'luts' | 'sfx' | 'tutorials'>('all');

  public allAssets$ = this.allAssetsSubject.asObservable();
  public filteredAssets$ = this.filteredAssetsSubject.asObservable();
  public currentCategory$ = this.currentCategorySubject.asObservable();

  constructor() {}

  /**
   * Get all available assets
   */
  getAllAssets(): UserAsset[] {
    return ALL_LIBRARY_ASSETS;
  }

  /**
   * Get assets by specific category
   */
  getAssetsByCategory(category: 'presets' | 'luts' | 'sfx' | 'tutorials'): UserAsset[] {
    return getAssetsByCategory(category);
  }

  /**
   * Filter assets by category
   */
  filterByCategory(category: 'all' | 'presets' | 'luts' | 'sfx' | 'tutorials'): void {
    this.currentCategorySubject.next(category);

    if (category === 'all') {
      this.filteredAssetsSubject.next(ALL_LIBRARY_ASSETS);
    } else {
      this.filteredAssetsSubject.next(getAssetsByCategory(category));
    }
  }

  /**
   * Get current category
   */
  getCurrentCategory(): 'all' | 'presets' | 'luts' | 'sfx' | 'tutorials' {
    return this.currentCategorySubject.value;
  }

  /**
   * Search assets by title or description
   */
  searchAssets(query: string): UserAsset[] {
    const lowerQuery = query.toLowerCase();
    const category = this.currentCategorySubject.value;
    const assets = category === 'all' ? ALL_LIBRARY_ASSETS : this.filteredAssetsSubject.value;

    return assets.filter((asset) =>
      asset.title.toLowerCase().includes(lowerQuery) ||
      asset.description.toLowerCase().includes(lowerQuery) ||
      asset.type.toLowerCase().includes(lowerQuery)
    );
  }

  /**
   * Get asset by ID
   */
  getAssetById(id: number): UserAsset | undefined {
    return ALL_LIBRARY_ASSETS.find((asset) => asset.id === id);
  }

  /**
   * Get featured assets (randomly select 3-4 from each category)
   */
  getFeaturedAssets(): UserAsset[] {
    const featured: UserAsset[] = [];

    const categories = [PRESETS_ASSETS, LUTS_ASSETS, SFX_ASSETS, TUTORIALS_ASSETS];

    for (const category of categories) {
      if (category.length > 0) {
        const randomIndex = Math.floor(Math.random() * category.length);
        featured.push(category[randomIndex]);
      }
    }

    return featured;
  }

  /**
   * Get recent assets (last N assets by ID)
   */
  getRecentAssets(limit: number = 6): UserAsset[] {
    return ALL_LIBRARY_ASSETS.slice(-limit).reverse();
  }

  /**
   * Get count of assets by category
   */
  getCategoryCount(category: 'presets' | 'luts' | 'sfx' | 'tutorials'): number {
    return getAssetsByCategory(category).length;
  }

  /**
   * Get all category counts
   */
  getAllCategoryCounts(): Record<string, number> {
    return {
      presets: PRESETS_ASSETS.length,
      luts: LUTS_ASSETS.length,
      sfx: SFX_ASSETS.length,
      tutorials: TUTORIALS_ASSETS.length,
      total: ALL_LIBRARY_ASSETS.length
    };
  }
}
