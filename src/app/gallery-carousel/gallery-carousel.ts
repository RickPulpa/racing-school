import { Component, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-gallery-carousel',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './gallery-carousel.html',
  styleUrls: ['./gallery-carousel.scss']
})
export class GalleryCarousel implements AfterViewInit {

  @ViewChild('carousel', { static: true }) carousel!: ElementRef;

  private isDown = false;
  private startX = 0;
  private scrollLeft = 0;

  images = [
    'assets/img/gallery/1.jpg',
    'assets/img/gallery/2.jpg',
    'assets/img/gallery/3.jpg',
    'assets/img/gallery/4.jpg'
  ];

  infiniteImages = [...this.images, ...this.images];

  ngAfterViewInit() {

    const slider = this.carousel.nativeElement;

    // iniciar en la mitad
    setTimeout(() => {
      slider.scrollLeft = slider.scrollWidth / 2;
    });

    document.addEventListener('mouseup', () => {
      this.endDrag();
    });

  }

  startDrag(event: MouseEvent) {

    const slider = this.carousel.nativeElement;

    this.isDown = true;
    this.startX = event.pageX;
    this.scrollLeft = slider.scrollLeft;

  }

  moveDrag(event: MouseEvent) {

    if (!this.isDown) return;

    event.preventDefault();

    const slider = this.carousel.nativeElement;

    const walk = (event.pageX - this.startX) * 1.5;

    slider.scrollLeft = this.scrollLeft - walk;

  }

  endDrag() {

    if (!this.isDown) return;

    this.isDown = false;

    const slider = this.carousel.nativeElement;
    const half = slider.scrollWidth / 2;

    // corregir posición SOLO cuando termina el drag
    if (slider.scrollLeft <= 0) {
      slider.scrollLeft += half;
    }

    if (slider.scrollLeft >= half * 2) {
      slider.scrollLeft -= half;
    }

  }

  selectedImage: string | null = null;

openModal(img: string) {
  this.selectedImage = img;
}

closeModal() {
  this.selectedImage = null;
}
}