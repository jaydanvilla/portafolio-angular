import { Component } from '@angular/core';

@Component({
  selector: 'app-education',
  templateUrl: './education.component.html',
  styleUrls: ['./education.component.css'],
  standalone: false
})
export class EducationComponent {
  education = {
    degree: 'Ingeniería en Ciencias de la Computación',
    institution: 'Universidad Agraria del Ecuador',
    location: 'Guayaquil, Ecuador',
    period: '2018 - 2025',
    description: 'Formación integral en desarrollo de software, bases de datos, algoritmos, estructuras de datos y desarrollo web Full Stack.'
  };
}