import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { IonContent, IonIcon } from '@ionic/angular/standalone';
import { Router } from '@angular/router';
import { addIcons } from 'ionicons';
import { UserStateService } from '../core/user-state.service';
import {
  flash,
  atOutline,
  lockClosedOutline,
  eyeOutline,
  eyeOffOutline,
  arrowForward,
  logoGoogle,
  logoFacebook,
  logoApple,
  alertCircleOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, IonContent, IonIcon],
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
})
export class LoginPage {
  loginForm: FormGroup;
  showPassword = false;

  constructor(private fb: FormBuilder, private router: Router, private userStateService: UserStateService) {
    addIcons({
      flash,
      atOutline,
      lockClosedOutline,
      eyeOutline,
      eyeOffOutline,
      arrowForward,
      logoGoogle,
      logoFacebook,
      logoApple,
      alertCircleOutline
    });

    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
    });
  }

  togglePasswordVisibility() {
    this.showPassword = !this.showPassword;
  }

  loginError: string | null = null;

  ngOnInit(): void {
    // Clear error when user types in form fields
    this.loginForm.valueChanges.subscribe(() => {
      this.loginError = null;
    });
  }

  login() {
    if (this.loginForm.valid) {
      const email = this.loginForm.value.email;
      const password = this.loginForm.value.password;
      
      const result = this.userStateService.loginUser(email, password);
      
      if (result.success) {
        localStorage.setItem('auth_token', 'mock_token_' + Date.now());
        this.router.navigate(['/tabs/home']);
      } else {
        this.loginError = result.message || 'Login failed. Please try again.';
      }
    }
  }

  signUp() {
    this.router.navigate(['/signup']);
  }

  forgotPassword() {
    // Placeholder for future forgot-password flow.
    console.log('Forgot password flow not yet implemented');
  }

  socialLogin(provider: string) {
    console.log('Login with', provider);
  }
}
