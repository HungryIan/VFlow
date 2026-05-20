import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { UserStateService } from '../core/user-state.service';
import {
  flash,
  gridOutline,
  personOutline,
  atOutline,
  lockClosedOutline,
  arrowForward,
  cloudCircleOutline,
  globeOutline,
  terminalOutline,
  alertCircleOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.page.html',
  styleUrls: ['./signup.page.scss'],
  standalone: true,
  imports: [IonContent, IonIcon, CommonModule, FormsModule, ReactiveFormsModule]
})
export class SignupPage {
  signupForm: FormGroup;
  signupError: string | null = null;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private userStateService: UserStateService
  ) {
    addIcons({
      flash,
      gridOutline,
      personOutline,
      atOutline,
      lockClosedOutline,
      arrowForward,
      cloudCircleOutline,
      globeOutline,
      terminalOutline,
      alertCircleOutline
    });

    this.signupForm = this.fb.group({
      fullName: ['', [Validators.required, Validators.minLength(2)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

  createAccount(): void {
    if (!this.signupForm.valid) {
      this.signupForm.markAllAsTouched();
      return;
    }

    const fullName = this.signupForm.value.fullName as string;
    const email = this.signupForm.value.email as string;
    const password = this.signupForm.value.password as string;

    const result = this.userStateService.registerUser(fullName, email, password);
    
    if (result.success) {
      localStorage.setItem('auth_token', 'mock_token_' + Date.now());
      this.router.navigate(['/tabs/home']);
    } else {
      this.signupError = result.message || 'Registration failed. Please try again.';
    }
  }

  goToLogin(): void {
    this.router.navigate(['/login']);
  }
}
