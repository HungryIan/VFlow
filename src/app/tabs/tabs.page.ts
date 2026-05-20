import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  IonTabs,
  IonTabBar,
  IonTabButton,
  IonIcon,
  IonLabel
} from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import {
  home, homeOutline,
  compass, compassOutline,
  bookmark, bookmarkOutline,
  person, personOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-tabs',
  templateUrl: './tabs.page.html',
  styleUrls: ['./tabs.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    IonTabs,
    IonTabBar,
    IonTabButton,
    IonIcon,
    IonLabel
  ]
})
export class TabsPage implements OnInit {
  activeTab = 'home';

  constructor(private router: Router) {
    addIcons({
      home, homeOutline,
      compass, compassOutline,
      bookmark, bookmarkOutline,
      person, personOutline
    });
  }

  ngOnInit() {
    this.router.events.subscribe(() => {
      const url = this.router.url;
      if (url) {
        const segments = url.split('/');
        const tab = segments[segments.length - 1];
        if (['home', 'explore', 'saved', 'profile'].includes(tab)) {
          this.activeTab = tab;
        }
      }
    });
  }
}