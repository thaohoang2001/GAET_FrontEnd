import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormsModule, ReactiveFormsModule, FormGroup, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, ButtonModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private router = inject(Router);

  loginForm: FormGroup = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]]
  });

  rememberMe = signal(false);
  showPassword = signal(false);

  /**
   * Handle login form submission
   */
  onLogin() {
    if (this.loginForm.valid) {
      // FAKE LOGIN: Lưu token giả để bypass Interceptor
      localStorage.setItem('access_token', 'fake-jwt-token-for-testing');

      // Chuyển hướng vào Dashboard
      this.router.navigate(['/dashboard']);
    } else {
      console.warn('[Login] Form is INVALID. Please check validators.');
      this.loginForm.markAllAsTouched();
    }
  }

  /**
   * Toggle "Remember me" checkbox state
   */
  toggleRememberMe() {
    this.rememberMe.set(!this.rememberMe());
  }

  /**
   * Toggle password visibility
   */
  togglePasswordVisibility() {
    this.showPassword.update(v => !v);
  }
}
