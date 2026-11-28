import {
  ChangeDetectionStrategy,
  Component,
  OnDestroy,
  OnInit,
  signal,
} from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrls: ['./app.component.css'],
})
export class AppComponent implements OnInit, OnDestroy {
  protected readonly title = signal('portafolio-angular');
  readonly loading = signal(true);

  private fallbackTimer?: number;

  private readonly onWindowLoad = (): void => {
    this.finishLoading();
  };

  ngOnInit(): void {
    this.fallbackTimer = window.setTimeout(() => this.finishLoading(), 3000);

    if (document.readyState === 'complete') {
      this.finishLoading();
      return;
    }

    window.addEventListener('load', this.onWindowLoad, { once: true });
  }

  ngOnDestroy(): void {
    window.clearTimeout(this.fallbackTimer);
    window.removeEventListener('load', this.onWindowLoad);
  }

  private finishLoading(): void {
    window.clearTimeout(this.fallbackTimer);
    this.loading.set(false);
  }
}
