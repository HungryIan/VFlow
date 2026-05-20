import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import {
  IonBackButton,
  IonButton,
  IonButtons,
  IonContent,
  IonHeader,
  IonIcon,
  IonTitle,
  IonToolbar
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons';
import {
  arrowForwardOutline,
  flashOutline,
  gridOutline,
  peopleOutline,
  settingsOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-about-us',
  templateUrl: './about-us.page.html',
  styleUrls: ['./about-us.page.scss'],
  standalone: true,
  imports: [
    IonBackButton,
    IonButton,
    IonButtons,
    IonContent,
    IonHeader,
    IonIcon,
    IonTitle,
    IonToolbar,
    CommonModule,
    FormsModule
  ]
})
export class AboutUsPage {
  constructor(private router: Router) {
    addIcons({
      arrowForwardOutline,
      flashOutline,
      gridOutline,
      peopleOutline,
      settingsOutline
    });
  }

  exploreStudio(): void {
    void this.router.navigateByUrl('/tabs/explore');
  }
}
