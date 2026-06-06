import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="min-h-screen bg-sky-midnight flex items-center justify-center px-4">
      <!-- Background orbs -->
      <div class="fixed inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-40 -right-40 w-96 h-96 bg-sky-accent/5 rounded-full blur-3xl"></div>
      </div>

      <div class="relative z-10 w-full max-w-md">
        <!-- Logo -->
        <div class="text-center mb-10 animate-fade-in">
          <div class="inline-flex items-center justify-center w-16 h-16 rounded-2xl
                      bg-sky-light/30 border border-sky-accent/30 mb-4 glow-blue">
            <svg class="w-9 h-9 text-sky-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/>
            </svg>
          </div>
          <h1 class="font-display text-3xl font-bold text-white">WeatherDash</h1>
          <p class="font-body text-white/40 mt-1">Real-time weather analytics</p>
        </div>

        <!-- Login card -->
        <div class="glass-card p-8 animate-slide-up">
          <h2 class="font-display text-xl font-bold text-white mb-6">Sign In</h2>

          <!-- Demo credentials hint -->
          <div class="bg-sky-light/10 border border-sky-accent/20 rounded-xl p-4 mb-6">
            <p class="font-body text-sky-accent text-xs font-semibold mb-1">Demo Credentials</p>
            <p class="font-mono text-white/70 text-xs">Email: demo&#64;weather.com</p>
            <p class="font-mono text-white/70 text-xs">Password: demo123</p>
          </div>

          <form [formGroup]="loginForm" (ngSubmit)="onSubmit()" class="space-y-5">
            <!-- Email -->
            <div>
              <label class="block font-display text-sm font-semibold text-white/70 mb-2">
                Email Address
              </label>
              <input
                formControlName="email"
                type="email"
                placeholder="you@example.com"
                class="input-field"
                [class.border-red-400]="emailError()"
              />
              @if (emailError()) {
                <p class="font-body text-red-400 text-xs mt-1">{{ emailError() }}</p>
              }
            </div>

            <!-- Password -->
            <div>
              <label class="block font-display text-sm font-semibold text-white/70 mb-2">
                Password
              </label>
              <div class="relative">
                <input
                  formControlName="password"
                  [type]="showPassword() ? 'text' : 'password'"
                  placeholder="Enter password"
                  class="input-field pr-12"
                  [class.border-red-400]="passwordError()"
                />
                <button
                  type="button"
                  (click)="showPassword.set(!showPassword())"
                  class="absolute right-3 top-1/2 -translate-y-1/2 text-white/40 hover:text-white/70 transition-colors">
                  @if (showPassword()) {
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"/>
                    </svg>
                  } @else {
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                    </svg>
                  }
                </button>
              </div>
              @if (passwordError()) {
                <p class="font-body text-red-400 text-xs mt-1">{{ passwordError() }}</p>
              }
            </div>

            <!-- Server error -->
            @if (serverError()) {
              <div class="bg-red-500/10 border border-red-400/30 rounded-xl p-3">
                <p class="font-body text-red-400 text-sm text-center">{{ serverError() }}</p>
              </div>
            }

            <!-- Submit -->
            <button
              type="submit"
              [disabled]="loading()"
              class="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed">
              @if (loading()) {
                <span class="flex items-center justify-center gap-2">
                  <svg class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
                  </svg>
                  Signing in...
                </span>
              } @else {
                Sign In
              }
            </button>
          </form>
        </div>
      </div>
    </div>
  `
})
export class LoginComponent {
  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6)]],
  });

  loading = signal(false);
  showPassword = signal(false);
  serverError = signal('');

  private returnUrl = '/dashboard';

  constructor(
    private fb: FormBuilder,
    private auth: AuthService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.returnUrl = this.route.snapshot.queryParams['returnUrl'] || '/dashboard';
    // Auto-redirect if already logged in
    if (this.auth.isAuthenticated()) {
      this.router.navigate([this.returnUrl]);
    }
  }

  emailError(): string {
    const ctrl = this.loginForm.get('email');
    if (ctrl?.touched && ctrl.errors) {
      if (ctrl.errors['required']) return 'Email is required';
      if (ctrl.errors['email']) return 'Please enter a valid email address';
    }
    return '';
  }

  passwordError(): string {
    const ctrl = this.loginForm.get('password');
    if (ctrl?.touched && ctrl.errors) {
      if (ctrl.errors['required']) return 'Password is required';
      if (ctrl.errors['minlength']) return 'Password must be at least 6 characters';
    }
    return '';
  }

  onSubmit(): void {
    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.serverError.set('');

    const { email, password } = this.loginForm.value;

    this.auth.login({ email: email!, password: password! }).subscribe({
      next: user => {
        this.auth.setUser(user);
        this.router.navigate([this.returnUrl]);
      },
      error: (err: Error) => {
        this.loading.set(false);
        this.serverError.set(err.message);
      }
    });
  }
}
