import { Component, input } from '@angular/core';
import { CommonModule, DecimalPipe, NgClass } from '@angular/common';
import { ForecastData } from '../../../../shared/models/weather.models';

@Component({
  selector: 'app-forecast-card',
  standalone: true,
  imports: [CommonModule,DecimalPipe,NgClass],
  template: `
    @if (forecast(); as f) {
      <div class="animate-slide-up space-y-4">

        <!-- 7-day forecast header -->
        <div class="glass-card p-6">
          <div class="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
            <h3 class="font-display text-lg font-bold text-white flex items-center gap-2">
              <svg class="w-5 h-5 text-sky-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
              </svg>
              7-Day Forecast
            </h3>

            <!-- Upcoming 4-day average badge -->
            <div class="flex items-center gap-2 glass-card px-4 py-2">
              <svg class="w-4 h-4 text-sky-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                  d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
              </svg>
              <span class="font-body text-white/60 text-xs">4-Day Avg</span>
              <span class="font-mono text-sky-accent font-bold">{{ f.upcomingAverage }}°C</span>
            </div>
          </div>

          <!-- 7-day grid -->
          <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
            @for (day of f.days; track day.date; let i = $index) {
              <div
                class="glass-card-hover p-3 md:p-4 flex flex-col items-center gap-2 cursor-default"
                [class.ring-2]="day.dayName === 'Today'"
                [class.ring-sky-accent]="day.dayName === 'Today'"
                [class.bg-sky-accent]="day.dayName === 'Today'"
                [class.bg-opacity-10]="day.dayName === 'Today'"
              >
                <!-- Day name -->
                <span class="font-display font-bold text-xs"
                      [class.text-sky-accent]="day.dayName === 'Today'"
                      [class.text-white]="day.dayName !== 'Today'">
                  {{ day.dayName }}
                </span>

                <!-- Weather icon -->
                <img
                  [src]="'https://openweathermap.org/img/wn/' + day.icon + '@2x.png'"
                  [alt]="day.description"
                  class="w-10 h-10 object-contain"
                />

                <!-- High / Low temps -->
                <div class="flex flex-col items-center gap-0.5">
                  <span class="font-mono text-white font-semibold text-sm">{{ day.high }}°</span>
                  <span class="font-mono text-white/40 text-xs">{{ day.low }}°</span>
                </div>

                <!-- Precipitation probability -->
                @if (day.pop > 0.1) {
                  <div class="flex items-center gap-1">
                    <svg class="w-3 h-3 text-blue-300" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9V8h2v8zm4 0h-2V8h2v8z"/>
                    </svg>
                    <span class="font-mono text-blue-300 text-xs">{{ (day.pop * 100) | number:'1.0-0' }}%</span>
                  </div>
                }
              </div>
            }
          </div>
        </div>

        <!-- Upcoming 4-days detail table -->
        <div class="glass-card p-6">
          <h3 class="font-display text-lg font-bold text-white mb-4 flex items-center gap-2">
            <svg class="w-5 h-5 text-sky-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M4 6h16M4 10h16M4 14h16M4 18h16"/>
            </svg>
            Upcoming 4-Day Breakdown
          </h3>

          <div class="overflow-x-auto">
            <table class="w-full">
              <thead>
                <tr class="text-white/40 text-xs font-display uppercase tracking-wider">
                  <th class="text-left pb-3 pr-4">Day</th>
                  <th class="text-center pb-3 px-3">Condition</th>
                  <th class="text-center pb-3 px-3">Avg Temp</th>
                  <th class="text-center pb-3 px-3">High / Low</th>
                  <th class="text-center pb-3 px-3">Humidity</th>
                  <th class="text-center pb-3 px-3">Wind</th>
                  <th class="text-center pb-3">Rain %</th>
                </tr>
              </thead>
              <tbody>
                @for (day of upcomingDays(); track day.date) {
                  <tr class="border-t border-white/5 hover:bg-white/5 transition-colors">
                    <td class="py-3 pr-4">
                      <span class="font-display font-semibold text-white text-sm">{{ day.dayName }}</span>
                    </td>
                    <td class="py-3 px-3 text-center">
                      <div class="flex items-center justify-center gap-2">
                        <img
                          [src]="'https://openweathermap.org/img/wn/' + day.icon + '.png'"
                          [alt]="day.description"
                          class="w-8 h-8 object-contain"
                        />
                        <span class="font-body text-white/60 text-xs capitalize hidden sm:block">
                          {{ day.description }}
                        </span>
                      </div>
                    </td>
                    <td class="py-3 px-3 text-center">
                      <span class="font-mono text-sky-accent font-bold">{{ day.avgTemp }}°C</span>
                    </td>
                    <td class="py-3 px-3 text-center">
                      <span class="font-mono text-white text-sm">{{ day.high }}° / {{ day.low }}°</span>
                    </td>
                    <td class="py-3 px-3 text-center">
                      <div class="flex items-center justify-center gap-1">
                        <div class="w-10 h-1.5 bg-white/10 rounded-full overflow-hidden">
                          <div class="h-full bg-blue-400 rounded-full"
                               [style.width.%]="day.humidity">
                          </div>
                        </div>
                        <span class="font-mono text-white/70 text-xs">{{ day.humidity }}%</span>
                      </div>
                    </td>
                    <td class="py-3 px-3 text-center">
                      <span class="font-mono text-white/70 text-xs">{{ day.windSpeed }} km/h</span>
                    </td>
                    <td class="py-3 text-center">
  <span class="font-mono text-sm" [ngClass]="day.pop > 0.3 ? 'text-blue-300' : 'text-white/40'">{{ (day.pop * 100) | number:'1.0-0' }}%</span>
</td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      </div>
    }
  `
})
export class ForecastCardComponent {
  forecast = input<ForecastData | null>(null);

  upcomingDays() {
    return this.forecast()?.days.slice(1, 5) ?? [];
  }
}
