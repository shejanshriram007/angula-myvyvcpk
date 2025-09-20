import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-progress-bar',
  templateUrl: './progressBar.component.html',
  styleUrls: ['./progressBar.component.scss'],
})
export class ProgressBarComponent {
  @Input() progressBar: number = 0;

  get progressWidth(): string {
    const validProgress = Math.min(Math.max(this.progressBar, 0), 100);
    return `${validProgress}%`;
  }
}
