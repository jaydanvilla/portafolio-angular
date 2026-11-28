import { ChangeDetectionStrategy, Component } from '@angular/core';

interface LearningItem {
  name: string;
  detail: string;
  focus: string;
}

@Component({
  selector: 'app-in-progress',
  templateUrl: './in-progress.component.html',
  styleUrls: ['./in-progress.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush,
  standalone: false,
})
export class InProgressComponent {
  readonly learning: LearningItem[] = [
    {
      name: 'Docker',
      detail: 'Contenerización de aplicaciones para garantizar entornos de desarrollo y producción idénticos.',
      focus: 'Optimizar despliegues y aislar dependencias.',
    },
    {
      name: 'Node.js / Express',
      detail: 'Desarrollo Backend con JavaScript/TypeScript para crear APIs RESTful ligeras y escalables.',
      focus: 'Ampliar mi stack de backend más allá de Java y .NET.',
    },
    {
      name: 'Testing Automatizado',
      detail: 'Implementación de pruebas unitarias y de integración con Jasmine, Karma y JUnit.',
      focus: 'Garantizar la calidad y estabilidad del código en producción.',
    },
    {
      name: 'Microservicios',
      detail: 'Diseño de arquitecturas distribuidas, comunicación entre servicios y API Gateways.',
      focus: 'Prepararme para sistemas de alta disponibilidad y escalabilidad.',
    },
  ];
}