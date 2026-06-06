import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-error-retry',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex flex-col items-center justify-center gap-6 p-8 animate-fade-in">
      <div class="w-20 h-20 rounded-full bg-yellow-500/20 border-2 border-yellow-400/40
                  flex items-center justify-center">
        <svg class="w-10 h-10 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"/>
        </svg>
      </div>

      <div class="text-center">
        <h3 class="font-display text-xl font-bold text-yellow-300 mb-2">
          Something went wrong
        </h3>
        <p class="text-white/60 font-body text-sm max-w-xs">
          {{ message() }}
        </p>
      </div>

      <button
        (click)="retry.emit()"
        class="flex items-center gap-2 px-6 py-3 rounded-xl
               bg-yellow-500/20 hover:bg-yellow-500/30
               border border-yellow-400/40 hover:border-yellow-400/60
               text-yellow-300 font-display font-semibold text-sm
               transition-all duration-200 group">
        <svg class="w-4 h-4 transition-transform group-hover:rotate-180 duration-300"
             fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"/>
        </svg>
        Try Again
      </button>
    </div>
  `
})
export class ErrorRetryComponent {
  message = input<string>('An unexpected error occurred. Please try again.');
  retry = output<void>();
}
