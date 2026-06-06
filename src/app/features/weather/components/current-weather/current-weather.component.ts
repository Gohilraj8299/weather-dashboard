import { Component, input, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WeatherData } from '../../../../shared/models/weather.models';

@Component({
  selector: 'app-current-weather',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (weather(); as w) {
      <div class="animate-slide-up">
        <!-- Hero weather card -->
        <div class="glass-card p-6 md:p-8 mb-6 relative overflow-hidden">
          <!-- Background decoration -->
          <div class="absolute inset-0 opacity-10"
               [ngClass]="gradientClass()">
          </div>

          <div class="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-6">

            <!-- Left: Main temperature display -->
            <div class="flex items-start gap-4">
              <img
                [src]="iconUrl()"
                [alt]="w.description"
                class="w-20 h-20 md:w-24 md:h-24 object-contain drop-shadow-lg"
              />
              <div>
                <div class="temp-display text-7xl md:text-8xl text-white leading-none">
                  {{ w.temperature }}<span class="text-4xl md:text-5xl text-sky-accent">°C</span>
                </div>
                <p class="font-body text-white/70 mt-2 capitalize text-lg">
                  {{ w.description }}
                </p>
                <p class="font-body text-white/50 text-sm mt-1">
                  Feels like {{ w.feelsLike }}°C
                </p>
              </div>
            </div>

            <!-- Right: City and stats grid -->
            <div class="flex flex-col gap-4">
              <!-- City name -->
              <div class="text-right hidden md:block">
                <h2 class="font-display text-2xl font-bold text-white">{{ w.city }}</h2>
                <p class="font-body text-white/50 text-sm">{{ w.country }}</p>
                <p class="font-body text-white/40 text-xs mt-1">{{ formattedTime() }}</p>
              </div>

              <!-- Stats grid -->
              <div class="grid grid-cols-2 gap-3 md:grid-cols-4">
                <div class="glass-card p-3 flex flex-col items-center gap-1">
                  <svg class="w-5 h-5 text-sky-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z"/>
                  </svg>
                  <span class="font-mono text-white font-semibold text-sm">{{ w.humidity }}%</span>
                  <span class="font-body text-white/40 text-xs">Humidity</span>
                </div>

                <div class="glass-card p-3 flex flex-col items-center gap-1">
                  <svg class="w-5 h-5 text-sky-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M14 5l7 7m0 0l-7 7m7-7H3"/>
                  </svg>
                  <span class="font-mono text-white font-semibold text-sm">{{ w.windSpeed }} km/h</span>
                  <span class="font-body text-white/40 text-xs">Wind</span>
                </div>

                <div class="glass-card p-3 flex flex-col items-center gap-1">
                  <svg class="w-5 h-5 text-sky-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/>
                  </svg>
                  <span class="font-mono text-white font-semibold text-sm">{{ w.visibility }} km</span>
                  <span class="font-body text-white/40 text-xs">Visibility</span>
                </div>

                <div class="glass-card p-3 flex flex-col items-center gap-1">
                  <svg class="w-5 h-5 text-sky-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                      d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
                  </svg>
                  <span class="font-mono text-white font-semibold text-sm">{{ w.pressure }} hPa</span>
                  <span class="font-body text-white/40 text-xs">Pressure</span>
                </div>
              </div>
            </div>
          </div>

          <!-- Mobile city name -->
          <div class="md:hidden mt-4 pt-4 border-t border-white/10">
            <h2 class="font-display text-xl font-bold text-white">{{ w.city }}, {{ w.country }}</h2>
            <p class="font-body text-white/40 text-xs mt-1">{{ formattedTime() }}</p>
          </div>
        </div>

        <!-- Sunrise/Sunset bar -->
        <div class="glass-card p-4 mb-6 flex items-center justify-between">
          <div class="flex items-center gap-3">
            <div class="w-8 h-8 rounded-full bg-orange-400/20 flex items-center justify-center">
              <svg class="w-4 h-4 text-orange-300" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2.25a.75.75 0 01.75.75v2.25a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75z"/>
                <path fill-rule="evenodd" d="M12 6.75a5.25 5.25 0 100 10.5 5.25 5.25 0 000-10.5z" clip-rule="evenodd"/>
              </svg>
            </div>
            <div>
              <p class="font-body text-white/40 text-xs">Sunrise</p>
              <p class="font-mono text-white text-sm">{{ formatTime(w.sunrise, w.timezone) }}</p>
            </div>
          </div>

          <!-- Sun progress bar -->
          <div class="flex-1 mx-6 relative">
            <div class="h-1 bg-white/10 rounded-full">
              <div class="h-1 bg-gradient-to-r from-orange-400 to-yellow-300 rounded-full transition-all duration-1000"
                   [style.width.%]="sunProgress()">
              </div>
            </div>
            <div class="absolute -top-2.5 transition-all duration-1000"
                 [style.left.%]="sunProgress()"
                 style="transform: translateX(-50%)">
              <div class="w-5 h-5 rounded-full bg-yellow-300 glow-blue"></div>
            </div>
          </div>

          <div class="flex items-center gap-3">
            <div>
              <p class="font-body text-white/40 text-xs text-right">Sunset</p>
              <p class="font-mono text-white text-sm">{{ formatTime(w.sunset, w.timezone) }}</p>
            </div>
            <div class="w-8 h-8 rounded-full bg-indigo-400/20 flex items-center justify-center">
              <svg class="w-4 h-4 text-indigo-300" fill="currentColor" viewBox="0 0 20 20">
                <path d="M17.293 13.293A8 8 0 016.707 2.707a8.001 8.001 0 1010.586 10.586z"/>
              </svg>
            </div>
          </div>
        </div>
      </div>
    }
  `
})
export class CurrentWeatherComponent {
  weather = input<WeatherData | null>(null);

  iconUrl = computed(() => {
    const w = this.weather();
    return w ? `https://openweathermap.org/img/wn/${w.icon}@2x.png` : '';
  });

  gradientClass = computed(() => {
    const w = this.weather();
    if (!w) return '';
    const map: Record<string, string> = {
      clear: 'weather-gradient-clear',
      clouds: 'weather-gradient-cloudy',
      rain: 'weather-gradient-rain',
      drizzle: 'weather-gradient-rain',
      thunderstorm: 'weather-gradient-thunderstorm',
      snow: 'weather-gradient-snow',
    };
    return map[w.condition] || 'weather-gradient-clear';
  });

  formattedTime = computed(() => {
    const w = this.weather();
    if (!w) return '';
    const date = new Date((w.timestamp + w.timezone) * 1000);
    return date.toUTCString().replace(' GMT', '');
  });

  sunProgress = computed(() => {
    const w = this.weather();
    if (!w) return 0;
    const now = Date.now() / 1000;
    const total = w.sunset - w.sunrise;
    const elapsed = now - w.sunrise;
    return Math.min(100, Math.max(0, (elapsed / total) * 100));
  });

  formatTime(unix: number, timezone: number): string {
    const date = new Date((unix + timezone) * 1000);
    const hours = date.getUTCHours().toString().padStart(2, '0');
    const mins = date.getUTCMinutes().toString().padStart(2, '0');
    return `${hours}:${mins}`;
  }
}
