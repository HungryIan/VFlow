import { Injectable } from '@angular/core';
import { ALL_LIBRARY_ASSETS } from './assets-library';

export interface UserAsset {
  id: number;
  type: string;
  title: string;
  description: string;
  imageUrl: string;
  favorited: boolean;
  category?: 'presets' | 'tutorials' | 'luts' | 'sfx';
  size?: string;
  tag?: 'overlays' | 'luts' | 'sfx';
  thumbnailClass?: string;
}

export interface StoredUser {
  fullName: string;
  email: string;
  password: string;
}

export interface UserState {
  fullName: string;
  email: string;
  progress: number;
  savedCount: number;
  points: number;
  lessons: number;
  tutorialsMastered: number;
  assets: UserAsset[];
}

const USER_STATE_KEY = 'vflow_user_state';
const USERS_KEY = 'vflow_registered_users';

const LIBRARY_ASSETS: UserAsset[] = ALL_LIBRARY_ASSETS;

const DEMO_STATE: UserState = {
  fullName: 'Ian Sia',
  email: 'ian@example.com',
  progress: 75,
  savedCount: 142,
  points: 2400,
  lessons: 12,
  tutorialsMastered: 1420,
  assets: [
    {
      id: 1,
      type: 'LUT PACK',
      title: 'Neon Cityscape V4',
      description: 'Cyberpunk grade for urban night footage.',
      imageUrl: 'assets/img/lut-pack-1.jpg',
      favorited: true
    },
    {
      id: 2,
      type: 'SOUND DESIGN',
      title: 'Warp Speed SFX',
      description: 'Cinematic transitions for sci-fi edits.',
      imageUrl: 'assets/img/sfx-1.jpg',
      favorited: true
    },
    {
      id: 3,
      type: 'OVERLAY',
      title: 'Glitch Distortion Pack',
      description: 'Digital artifact overlays for modern edits.',
      imageUrl: 'assets/img/overlay-1.jpg',
      favorited: false
    }
  ]
};

@Injectable({
  providedIn: 'root'
})
export class UserStateService {
  private state: UserState;

  constructor() {
    this.state = this.loadState() ?? DEMO_STATE;
    this.persistState();
  }

  /**
   * Register a new user
   */
  registerUser(fullName: string, email: string, password: string): { success: boolean; message?: string } {
    const users = this.getStoredUsers();
    
    // Check if email already exists
    if (users.some(user => user.email.toLowerCase() === email.toLowerCase())) {
      return { success: false, message: 'Email already registered!' };
    }
    
    // Store the new user
    users.push({ fullName, email, password });
    localStorage.setItem(USERS_KEY, JSON.stringify(users));
    
    // Create user state
    this.createNewUser(fullName, email);
    return { success: true };
  }

  /**
   * Login with email and password
   */
  loginUser(email: string, password: string): { success: boolean; message?: string } {
    const users = this.getStoredUsers();
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (!user) {
      return { success: false, message: 'Email not found!' };
    }
    
    if (user.password !== password) {
      return { success: false, message: 'Wrong password!' };
    }
    
    // Load user state
    this.state = this.loadState() ?? DEMO_STATE;
    this.state.fullName = user.fullName;
    this.state.email = user.email;
    this.persistState();
    
    return { success: true };
  }

  /**
   * Get all stored users
   */
  private getStoredUsers(): StoredUser[] {
    const raw = localStorage.getItem(USERS_KEY);
    if (!raw) return [];
    
    try {
      return JSON.parse(raw) as StoredUser[];
    } catch {
      return [];
    }
  }

  getState(): UserState {
    return this.state;
  }

  getLibraryAssets(): UserAsset[] {
    return LIBRARY_ASSETS.map((asset) => ({
      ...asset,
      favorited: this.state.assets.some((savedAsset) => savedAsset.id === asset.id)
    }));
  }

  createNewUser(fullName: string, email: string): UserState {
    this.state = {
      fullName,
      email,
      progress: 0,
      savedCount: 0,
      points: 0,
      lessons: 0,
      tutorialsMastered: 0,
      assets: []
    };
    this.persistState();
    return this.state;
  }

  toggleFavorite(assetId: number): void {
    this.state = {
      ...this.state,
      assets: this.state.assets.map((asset) =>
        asset.id === assetId ? { ...asset, favorited: !asset.favorited } : asset
      )
    };
    this.persistState();
  }

  toggleSavedAsset(asset: UserAsset): void {
    const isAlreadySaved = this.state.assets.some((savedAsset) => savedAsset.id === asset.id);

    if (isAlreadySaved) {
      this.state = {
        ...this.state,
        assets: this.state.assets.filter((savedAsset) => savedAsset.id !== asset.id)
      };
    } else {
      this.state = {
        ...this.state,
        assets: [...this.state.assets, { ...asset, favorited: true }]
      };
    }

    this.recalculateDerivedMetrics();
    this.persistState();
  }

  recalculateDerivedMetrics(): void {
    const tutorialsSaved = this.state.assets.filter((asset) => asset.category === 'tutorials').length;
    const savedCount = this.state.assets.length;

    this.state = {
      ...this.state,
      savedCount,
      tutorialsMastered: tutorialsSaved,
      lessons: tutorialsSaved,
      points: savedCount * 120,
      progress: savedCount > 0 ? Math.min(100, savedCount * 8) : 0
    };
  }

  private loadState(): UserState | null {
    const raw = localStorage.getItem(USER_STATE_KEY);
    if (!raw) {
      return null;
    }

    try {
      return JSON.parse(raw) as UserState;
    } catch {
      return null;
    }
  }

  private persistState(): void {
    localStorage.setItem(USER_STATE_KEY, JSON.stringify(this.state));
  }
}

