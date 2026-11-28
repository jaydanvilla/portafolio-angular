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

  private readonly minVisibleMs = 3000;
  private readonly maxWaitMs = 5000;

  private pageLoaded = false;
  private finished = false;
  private minTimer?: number;
  private fallbackTimer?: number;

  private readonly onWindowLoad = (): void => {
    this.pageLoaded = true;
    this.tryFinishLoading();
  };

  ngOnInit(): void {
    this.minTimer = window.setTimeout(() => this.tryFinishLoading(), this.minVisibleMs);
    this.fallbackTimer = window.setTimeout(() => this.finishLoading(), this.maxWaitMs);

    if (document.readyState === 'complete') {
      this.pageLoaded = true;
      this.tryFinishLoading();
      return;
    }

    window.addEventListener('load', this.onWindowLoad, { once: true });
  }

  ngOnDestroy(): void {
    window.clearTimeout(this.minTimer);
    window.clearTimeout(this.fallbackTimer);
    window.removeEventListener('load', this.onWindowLoad);
  }

  private tryFinishLoading(): void {
    if (this.pageLoaded) {
      this.finishLoading();
    }
  }

  private finishLoading(): void {
    if (this.finished) {
      return;
    }

    this.finished = true;
    window.clearTimeout(this.minTimer);
    window.clearTimeout(this.fallbackTimer);
    window.removeEventListener('load', this.onWindowLoad);
    this.loading.set(false);
  }
}
