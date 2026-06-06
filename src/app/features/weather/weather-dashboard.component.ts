import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { WeatherFacadeService } from './services/weather-facade.service';
import { WeatherStateService } from './services/weather-state.service';
import { AuthService } from '../../core/services/auth.service';
import { SearchBarComponent } from './components/search-bar/search-bar.component';
import { CurrentWeatherComponent } from './components/current-weather/current-weather.component';
import { ForecastCardComponent } from './components/forecast-card/forecast-card.component';
import { SkeletonLoaderComponent } from './components/skeleton-loader/skeleton-loader.component';
import { ProgressBarComponent } from '../../shared/components/progress-bar/progress-bar.component';
import { ErrorRetryComponent } from '../../shared/components/error-retry/error-retry.component';

@Component({
  selector: 'app-weather-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    SearchBarComponent,
    CurrentWeatherComponent,
    ForecastCardComponent,
    SkeletonLoaderComponent,
    ProgressBarComponent,
    ErrorRetryComponent,
  ],
  template: `
    <!-- Loading progress bar -->
    <app-progress-bar [visible]="state.loading()" />

    <div class="min-h-screen bg-sky-midnight">
      <!-- Ambient background orbs -->
      <div class="fixed inset-0 overflow-hidden pointer-events-none">
        <div class="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl"></div>
        <div class="absolute -bottom-40 -right-40 w-96 h-96 bg-sky-accent/5 rounded-full blur-3xl"></div>
        <div class="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40rem] h-[40rem] bg-sky-deep/30 rounded-full blur-3xl"></div>
      </div>

      <!-- Main content -->
      <div class="relative z-10 max-w-6xl mx-auto px-4 py-6">

        <!-- Top navbar -->
        <header class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
          <div class="flex items-center gap-3">
            <div class="w-10 h-10 rounded-xl bg-sky-light/30 border border-sky-accent/30
                        flex items-center justify-center glow-blue">
              <svg class="w-6 h-6 text-sky-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/>
              </svg>
            </div>
            <div>
              <h1 class="font-display text-xl font-bold text-white">WeatherDash</h1>
              <p class="font-body text-white/40 text-xs">Real-time Analytics</p>
            </div>
          </div>

          <div class="flex items-center gap-3 flex-wrap">
            <!-- Search bar -->
            <app-search-bar
              [initialCity]="state.city()"
              (citySearch)="onCitySearch($event)"
            />

            <!-- Location button -->
            <button
              (click)="onLocate()"
              title="Use my location"
              class="w-11 h-11 glass-card-hover rounded-xl flex items-center justify-center
                     text-white/60 hover:text-sky-accent transition-colors shrink-0">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
            </button>

            <!-- User info + logout -->
            @if (auth.currentUser(); as user) {
              <div class="flex items-center gap-2">
                <div class="w-8 h-8 rounded-full bg-sky-light flex items-center justify-center
                            font-display font-bold text-white text-sm">
                  {{ user.name.charAt(0) }}
                </div>
                <button
                  (click)="auth.logout()"
                  class="font-body text-white/50 hover:text-white text-xs transition-colors">
                  Logout
                </button>
              </div>
            }
          </div>
        </header>

        <!-- City header (when data loaded) -->
        @if (state.currentWeather(); as weather) {
          <div class="mb-4 animate-fade-in">
            <p class="font-body text-white/40 text-sm">
              Showing weather for
              <span class="text-sky-accent font-semibold">{{ weather.city }}, {{ weather.country }}</span>
            </p>
          </div>
        }

        <!-- Error state -->
        @if (state.isError()) {
          <div class="glass-card mb-6">
            <app-error-retry
              [message]="state.error()!"
              (retry)="onRetry()"
            />
          </div>
        }

        <!-- Loading skeleton -->
        @if (state.loading() && !state.hasData()) {
          <app-skeleton-loader />
        }

        <!-- Data loaded -->
        @if (state.hasData() && !state.isError()) {
          <div class="space-y-6">
            <app-current-weather [weather]="state.currentWeather()" />
            <app-forecast-card [forecast]="state.forecast()" />
          </div>
        }

        <!-- Empty state (initial, before any data) -->
        @if (!state.hasData() && !state.loading() && !state.isError()) {
          <div class="flex flex-col items-center justify-center py-24 gap-6 animate-fade-in">
            <div class="text-8xl opacity-30">🌤</div>
            <div class="text-center">
              <h2 class="font-display text-2xl font-bold text-white/50 mb-2">
                No Weather Data
              </h2>
              <p class="font-body text-white/30 text-sm">
                Search for a city above or allow location access.
              </p>
            </div>
          </div>
        }
      </div>
    </div>
  `
})
export class WeatherDashboardComponent implements OnInit {
  state = inject(WeatherStateService);
  private facade = inject(WeatherFacadeService);
  auth = inject(AuthService);
  private router = inject(Router);

  ngOnInit(): void {
    this.facade.loadWeatherForLocation();
  }

  onCitySearch(city: string): void {
    this.facade.loadWeatherForCity(city);
  }

  onLocate(): void {
    this.facade.loadWeatherForLocation();
  }

  onRetry(): void {
    this.facade.retry();
  }
}
