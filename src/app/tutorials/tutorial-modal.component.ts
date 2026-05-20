import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonHeader, IonToolbar, IonButtons, IonButton, IonTitle, IonContent, IonIcon, IonProgressBar } from '@ionic/angular/standalone';
import { ModalController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import {
  closeOutline,
  checkmarkCircleOutline,
  chevronForwardOutline,
  starOutline,
  downloadOutline,
  settingsOutline,
  addCircleOutline,
  linkOutline,
  eyeOutline,
  radioButtonOnOutline,
  listOutline,
  filmOutline,
  bookmarkOutline,
  documentOutline,
  peopleOutline,
  lockClosedOutline,
  personRemoveOutline,
  gridOutline,
  gitNetworkOutline,
  magnetOutline,
  shieldCheckmarkOutline,
} from 'ionicons/icons';
import { Tutorial, TutorialsService } from '../core/tutorials.service';

@Component({
  selector: 'app-tutorial-modal',
  templateUrl: './tutorial-modal.component.html',
  styleUrls: ['./tutorial-modal.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    IonHeader,
    IonToolbar,
    IonButtons,
    IonButton,
    IonTitle,
    IonContent,
    IonIcon,
    IonProgressBar,
  ],
})
export class TutorialModalComponent implements OnInit {
  @Input() tutorial?: Tutorial;
  @Input() startTutorialId?: number;
  
  allTutorials: Tutorial[] = [];
  currentTutorialIndex = 0;
  currentStepIndex = 0;
  Math = Math;
  String = String;

  constructor(
    private modalController: ModalController,
    private tutorialsService: TutorialsService,
  ) {
    addIcons({
      closeOutline,
      checkmarkCircleOutline,
      chevronForwardOutline,
      starOutline,
      downloadOutline,
      settingsOutline,
      addCircleOutline,
      linkOutline,
      radioButtonOnOutline,
      listOutline,
      filmOutline,
      bookmarkOutline,
      documentOutline,
      peopleOutline,
      lockClosedOutline,
      personRemoveOutline,
      gridOutline,
      gitNetworkOutline,
      magnetOutline,
      shieldCheckmarkOutline,
    });
  }

  ngOnInit(): void {
    this.allTutorials = this.tutorialsService.getTutorials();
    
    // Start with the tutorial passed in, or the first one
    if (this.tutorial) {
      this.currentTutorialIndex = this.allTutorials.findIndex((t) => t.id === this.tutorial!.id);
      if (this.currentTutorialIndex === -1) {
        this.currentTutorialIndex = 0;
      }
    } else if (this.startTutorialId) {
      this.currentTutorialIndex = this.allTutorials.findIndex((t) => t.id === this.startTutorialId);
      if (this.currentTutorialIndex === -1) {
        this.currentTutorialIndex = 0;
      }
    }
  }

  get currentTutorial(): Tutorial {
    return this.allTutorials[this.currentTutorialIndex];
  }

  get overallProgress(): number {
    return this.currentTutorialIndex / this.allTutorials.length;
  }

  selectTutorial(index: number): void {
    this.currentTutorialIndex = index;
    this.currentStepIndex = 0;
  }

  nextTutorial(): void {
    if (this.currentTutorialIndex < this.allTutorials.length - 1) {
      this.currentTutorialIndex++;
      this.currentStepIndex = 0;
    }
  }

  previousTutorial(): void {
    if (this.currentTutorialIndex > 0) {
      this.currentTutorialIndex--;
      this.currentStepIndex = 0;
    }
  }

  completeTutorial(): void {
    this.modalController.dismiss({ completed: true });
  }

  close(): void {
    this.modalController.dismiss();
  }
}
