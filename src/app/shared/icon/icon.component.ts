import { ChangeDetectionStrategy, Component, Input } from '@angular/core';
import { ICONS, IconNode } from './icons';

@Component({
  selector: 'app-icon',
  templateUrl: './icon.component.html',
  styleUrls: ['./icon.component.css'],
  changeDetection: ChangeDetectionStrategy.Eager,
  standalone: false,
})
export class IconComponent {
  @Input({ required: true }) name!: string;
  @Input() size: number | string = 20;
  @Input() strokeWidth: number | string = 1.8;

  get nodes(): IconNode[] {
    return ICONS[this.name] ?? [];
  }
}
