import {
  Component, OnInit, OnDestroy, output, input
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl } from '@angular/forms';
import {
  Subject, debounceTime, distinctUntilChanged, filter, takeUntil
} from 'rxjs';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="relative w-full max-w-md">
      <div class="relative flex items-center">
        <!-- Search Icon -->
        <svg class="absolute left-4 w-5 h-5 text-white/40 pointer-events-none z-10"
             fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0"/>
        </svg>

        <!-- Input -->
        <input
          [formControl]="searchControl"
          type="text"
          placeholder="Search city..."
          class="input-field pl-12 pr-12 font-body text-sm"
          [attr.aria-label]="'Search for a city'"
        />

        <!-- Clear button -->
        @if (searchControl.value) {
          <button
            (click)="clearSearch()"
            class="absolute right-4 p-1 rounded-full text-white/40 hover:text-white/80
                   transition-colors duration-200 z-10"
            aria-label="Clear search">
            <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
                d="M6 18L18 6M6 6l12 12"/>
            </svg>
          </button>
        }
      </div>
    </div>
  `
})
export class SearchBarComponent implements OnInit, OnDestroy {
  citySearch = output<string>();
  initialCity = input<string>('');

  searchControl = new FormControl('');
  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    if (this.initialCity()) {
      this.searchControl.setValue(this.initialCity(), { emitEvent: false });
    }

    // RxJS debounce stream on search input
    this.searchControl.valueChanges.pipe(
      debounceTime(500),           // Wait 500ms after user stops typing
      distinctUntilChanged(),       // Only emit if value changed
      filter(val => !!val && val.trim().length >= 2), // At least 2 chars
      takeUntil(this.destroy$)
    ).subscribe(city => {
      this.citySearch.emit(city!.trim());
    });
  }

  clearSearch(): void {
    this.searchControl.setValue('');
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
