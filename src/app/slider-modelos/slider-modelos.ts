import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-slider-modelos',
  imports: [CommonModule],
  templateUrl: './slider-modelos.html',
  styleUrl: './slider-modelos.scss'
})




export class SliderModelos {
  currentIndex = 1;

  sliderData = [

    {
      logoImg: 'assets/img/slider/LOGO-REBEL500.png',
      motoImg: 'assets/img/slider/REBEL500.png',
      link: 'https://motos.honda.com.pe/producto-cmx-500',
      width: '300px',
    },
    {
      logoImg: 'assets/img/slider/LOGO-TRANSLAP.png',
      motoImg: 'assets/img/slider/TRANSLAP.png',
      link: 'https://motos.honda.com.pe/producto-transalp-750',
      width: '300px',
    },
    {
      logoImg: 'assets/img/slider/LOGO-CL500.png',
      motoImg: 'assets/img/slider/CL500.png',
      link: 'https://motos.honda.com.pe/producto-cl-500',
      width: '300px',
    },
  
  ];

  // 🔹 navegación
  showNext() {
    this.currentIndex = (this.currentIndex + 1) % this.sliderData.length;
  }

  showPrev() {
    this.currentIndex = (this.currentIndex - 1 + this.sliderData.length) % this.sliderData.length;
  }

  // 🔹 método para setear clases dinámicamente
  getClass(index: number) {
    if (index === this.currentIndex) return 'active';
    if (index === (this.currentIndex - 1 + this.sliderData.length) % this.sliderData.length) return 'prev';
    if (index === (this.currentIndex + 1) % this.sliderData.length) return 'next';
    return '';
  }
}