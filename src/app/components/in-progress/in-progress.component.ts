import { ChangeDetectionStrategy, Component } from '@angular/core';

interface LearningItem {
  name: string;
  detail: string;
  icon: string;
}

@Component({
  selector: 'app-in-progress',
  templateUrl: './in-progress.component.html',
  styleUrls: ['./in-progress.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class InProgressComponent {
  readonly learning: LearningItem[] = [
    {
      name: 'Docker',
      detail: 'Contenerización',
      icon: 'container',
    },
    {
      name: 'Node.js / Express',
      detail: 'Desarrollo backend',
      icon: 'server',
    },
  ];
}
