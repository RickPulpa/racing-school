import { Component, Output, EventEmitter, Input } from '@angular/core';


@Component({
  selector: 'app-button-with-image',
  imports: [],
  templateUrl: './button-with-image.html',
  styleUrl: './button-with-image.scss'
})
export class ButtonWithImage {
  @Input() text: string = '';
  @Input() image: string = '';
  @Input() bg_color: string = '';
  @Input() color: string = '';

  @Output() clickEvent = new EventEmitter<void>();

  onClick(): void {
    this.clickEvent.emit();
  }
}
