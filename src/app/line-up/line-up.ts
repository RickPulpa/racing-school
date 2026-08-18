import { Component } from '@angular/core';

@Component({
  selector: 'app-line-up',
  templateUrl: './line-up.html',
  styleUrls: ['./line-up.scss']
})
export class LineUp {
  goLink(type: string) {
    let url = '';

  switch (type) {
    case 'entrada':
      url = 'https://motos.honda.com.pe/modelos?wpf_filter_categoria=pisteras';
      break;
    case 'scooters':
      url = 'https://motos.honda.com.pe/modelos?wpf_filter_categoria=scooters';
      break;
    case 'fun-category':
      url = 'https://motos.honda.com.pe/modelos?wpf_filter_categoria=fun-bikes-300cc';
      break;
    default:
      return;
  }
    window.open(url, '_blank');
  }
}
