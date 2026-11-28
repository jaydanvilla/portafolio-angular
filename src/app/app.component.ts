import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',  // ← debe coincidir con el archivo HTML
  standalone: false,
  styleUrls: ['./app.component.css']     // ← plural y nombre correcto
})
export class AppComponent {
  protected readonly title = signal('portafolio-angular');
}