import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonContent } from '@ionic/angular/standalone';
import { Router } from '@angular/router';

@Component({
  selector: 'app-splash',
  templateUrl: './splash.page.html',
  styleUrls: ['./splash.page.scss'],
  standalone: true,
  imports: [IonContent, CommonModule, FormsModule]
})
export class SplashPage implements OnInit, OnDestroy {
  isExiting = false;
  private exitTimer?: ReturnType<typeof setTimeout>;
  private navigateTimer?: ReturnType<typeof setTimeout>;

  constructor(private router: Router) {}

  ngOnInit() {
    this.exitTimer = setTimeout(() => {
      this.isExiting = true;
    }, 1700);

    this.navigateTimer = setTimeout(() => {
      void this.router.navigateByUrl('/login', { replaceUrl: true });
    }, 2200);
  }

  ngOnDestroy(): void {
    if (this.exitTimer) {
      clearTimeout(this.exitTimer);
    }
    if (this.navigateTimer) {
      clearTimeout(this.navigateTimer);
    }
  }
}
