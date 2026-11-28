import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.css'],
  standalone: false,
})
export class AboutComponent {
  // Texto profesional mejorado con tecnologías reales
  aboutText = `Ingeniero en Ciencias de la Computación con experiencia en desarrollo web Full Stack. Especializado en Angular, Spring Boot y bases de datos relacionales. Apasionado por el código limpio, escalable y las buenas prácticas.`;

  aboutText2 = `Actualmente estoy ampliando mis conocimientos en Docker y Node.js/Express para seguir creciendo como profesional. Busco oportunidades donde pueda aportar valor con código limpio, escalable y buenas prácticas.`;

  // Datos rápidos (sin autoevaluación de nivel)
  quickInfo = [
    { label: '📍 Ubicación', value: 'Guayaquil, Ecuador' },
    { label: '📱 Teléfono', value: 'Disponible bajo solicitud' },
    { label: '💼 Disponibilidad', value: 'Inmediata' },
    { label: '🎯 Rol', value: 'Full Stack Developer' },
  ];

  // Método para descargar el CV en PDF
  downloadCV() {
    const pdfUrl = '/cv_jay_2026.pdf';

    const link = document.createElement('a');
    link.href = pdfUrl;
    link.download = 'Jay_Villarreal_CV_2026.pdf';
    link.target = '_blank';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }
}
