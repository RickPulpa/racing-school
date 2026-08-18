import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-cronometro',
  standalone: true,
  imports: [],
  templateUrl: './cronometro.html',
  styleUrls: ['./cronometro.scss']
})
export class Cronometro implements OnInit, OnDestroy {

  dias = '00';
  horas = '00';
  minutos = '00';

  private intervalo: any;

  fechasObjetivo: Date[] = [];

  fechaObjetivoActual!: Date;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {

    this.http.get<any[]>('assets/fechas.json').subscribe({
      next: (res) => {

        const ahora = new Date();

        // Convertir fechas del JSON a Date y filtrar solo futuras
        this.fechasObjetivo = res
          .map(item => new Date(item.fecha + 'T18:00:00'))
          .filter(fecha => fecha.getTime() > ahora.getTime())
          .sort((a, b) => a.getTime() - b.getTime());

        // Tomar la más cercana
        if (this.fechasObjetivo.length > 0) {
          this.fechaObjetivoActual = this.fechasObjetivo[0];
          this.iniciarCuentaRegresiva();
        }

      },
      error: (err) => console.error(err)
    });

  }

  ngOnDestroy(): void {
    if (this.intervalo) {
      clearInterval(this.intervalo);
    }
  }

  iniciarCuentaRegresiva() {

    this.calcularCuentaRegresiva();

    this.intervalo = setInterval(() => {
      this.calcularCuentaRegresiva();
    }, 1000);

  }

  calcularCuentaRegresiva() {

    const ahora = new Date();

    const diferencia = this.fechaObjetivoActual.getTime() - ahora.getTime();

    if (diferencia > 0) {

      const diasRestantes = Math.floor(diferencia / (1000 * 60 * 60 * 24));

      const horasRestantes = Math.floor(
        (diferencia % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)
      );

      const minutosRestantes = Math.floor(
        (diferencia % (1000 * 60 * 60)) / (1000 * 60)
      );

      this.dias = this.formatearTiempo(diasRestantes);
      this.horas = this.formatearTiempo(horasRestantes);
      this.minutos = this.formatearTiempo(minutosRestantes);

    } else {

      // Buscar siguiente fecha futura
      const ahora = new Date();

      const siguiente = this.fechasObjetivo.find(
        fecha => fecha.getTime() > ahora.getTime()
      );

      if (siguiente) {
        this.fechaObjetivoActual = siguiente;
      } else {
        clearInterval(this.intervalo);
      }

    }

  }

  formatearTiempo(valor: number): string {
    return valor < 10 ? `0${valor}` : `${valor}`;
  }

}