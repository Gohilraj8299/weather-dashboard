import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-progress-bar',
  standalone: true,
  imports: [CommonModule],
  template: `
    @if (visible()) {
      <div class="fixed top-0 left-0 right-0 z-50">
        <div class="h-1 bg-blue-600 progress-bar-animate"></div>
      </div>
    }
  `,
  styles: [`
    .progress-bar-animate {
      animation: progress 1.5s ease-in-out infinite;
      background: linear-gradient(90deg, #1565C0 0%, #1e88e5 40%, #42a5f5 60%, #1e88e5 80%, #1565C0 100%);
      background-size: 200% 100%;
    }

    @keyframes progress {
      0% { background-position: 200% 0; }
      100% { background-position: -200% 0; }
    }
  `]
})
export class ProgressBarComponent {
  visible = input<boolean>(false);
}
