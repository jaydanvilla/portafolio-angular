import { ChangeDetectionStrategy, Component, OnInit, signal } from '@angular/core';

@Component({
  selector: 'app-theme-toggle',
  templateUrl: './theme-toggle.component.html',
  styleUrls: ['./theme-toggle.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class ThemeToggleComponent implements OnInit {
  private readonly storageKey = 'portafolio-theme';

  readonly isDark = signal(false);

  ngOnInit(): void {
    this.isDark.set(document.documentElement.classList.contains('dark'));
  }

  toggle(): void {
    const next = !this.isDark();
    this.isDark.set(next);
    document.documentElement.classList.toggle('dark', next);
    document.documentElement.style.colorScheme = next ? 'dark' : 'light';

    const themeColor = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
    if (themeColor) {
      themeColor.content = next ? '#020617' : '#f8fafc';
    }

    try {
      localStorage.setItem(this.storageKey, next ? 'dark' : 'light');
    } catch {
      // Almacenamiento no disponible: el tema sigue aplicando en la sesión actual.
    }
  }
}
