import { Component } from '@angular/core';

@Component({
  selector: 'app-skeleton-loader',
  standalone: true,
  template: `
    <div class="animate-fade-in space-y-6 w-full">
      <!-- Current weather skeleton -->
      <div class="glass-card p-6 md:p-8">
        <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div class="flex-1 space-y-4">
            <div class="skeleton-box h-6 w-32"></div>
            <div class="skeleton-box h-20 w-48"></div>
            <div class="skeleton-box h-5 w-40"></div>
          </div>
          <div class="flex gap-4 flex-wrap">
            @for (item of [1,2,3,4]; track item) {
              <div class="glass-card p-4 space-y-2">
                <div class="skeleton-box h-4 w-16"></div>
                <div class="skeleton-box h-6 w-12"></div>
              </div>
            }
          </div>
        </div>
      </div>

      <!-- Forecast skeleton -->
      <div class="glass-card p-6">
        <div class="skeleton-box h-5 w-36 mb-6"></div>
        <div class="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          @for (day of [1,2,3,4,5,6,7]; track day) {
            <div class="glass-card p-4 flex flex-col items-center gap-2">
              <div class="skeleton-box h-4 w-12"></div>
              <div class="skeleton-box h-10 w-10 rounded-full"></div>
              <div class="skeleton-box h-4 w-14"></div>
              <div class="skeleton-box h-3 w-10"></div>
            </div>
          }
        </div>
      </div>
    </div>
  `
})
export class SkeletonLoaderComponent {}
