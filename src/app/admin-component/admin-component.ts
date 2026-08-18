import { AfterViewInit, Component } from '@angular/core';
import Swal from 'sweetalert2'
import { NgIf, NgFor } from '@angular/common';
import {FormBuilder, FormControl, FormGroup, ReactiveFormsModule , Validators} from '@angular/forms';
import { SharedService } from '../shared.service';
import axios from 'axios'
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-admin',
  imports: [ReactiveFormsModule, NgIf, NgFor, CommonModule],
  templateUrl: './admin-component.html',
  styleUrl: './admin-component.scss'
})
export class AdminComponent implements AfterViewInit {
  constructor(protected sharedService: SharedService, private fb: FormBuilder) { }

  asistentes: any[] = [];
  navi_awards: any[] = [];
  totalAsistentes = 0;
  totalDnisUnicos = 0;
  totalAsistio = 0;
  totalCambioAceite = 0;
  totalAmbosServicios: number = 0;
  totalAusentes: number = 0; // Variable para los ausentes

  async ngAfterViewInit() {
    await this.actualizarDatos(true);
  }

  isSubmitting = false

  showModal = false;
  showModalForm = false;



  ngOnInit(): void {
    this.registrationForm = this.fb.group({
      nombre: ['', Validators.required],
      dni: ['', [Validators.required, Validators.pattern(/^\d{1,9}$/)]],
      celular: ['', [Validators.required, Validators.pattern(/^\d{1,9}$/)]],
      correo: ['', [Validators.required, Validators.email]],
      vehiculo: ['', Validators.required],
      motoHonda: [''],
      modeloHonda: [''],
      cambioAceite: [''],
      aceptoPolitica: [false, Validators.requiredTrue],
      aceptoDatos: [false],
      aceptoPublicidad: [false],
    });

    // Cambiar la obligatoriedad de motoHonda y modeloHonda según selección
    this.registrationForm.get('vehiculo')?.valueChanges.subscribe(value => {
      if (value === 'Moto') {
        this.registrationForm.get('motoHonda')?.setValidators([Validators.required]);
      } else {
        this.registrationForm.get('motoHonda')?.clearValidators();
        this.registrationForm.get('motoHonda')?.setValue('');
        this.registrationForm.get('modeloHonda')?.clearValidators();
        this.registrationForm.get('modeloHonda')?.setValue('');
      }
      this.registrationForm.get('motoHonda')?.updateValueAndValidity();
      this.registrationForm.get('modeloHonda')?.updateValueAndValidity();
    });

    this.registrationForm.get('motoHonda')?.valueChanges.subscribe(value => {
      if (value === 'si') {
        this.registrationForm.get('modeloHonda')?.setValidators([Validators.required]);
      } else {
        this.registrationForm.get('modeloHonda')?.clearValidators();
        this.registrationForm.get('modeloHonda')?.setValue('');
      }
      this.registrationForm.get('modeloHonda')?.updateValueAndValidity();
    });
  }


  resetForm() {
    this.registrationForm.reset();
  }


  opciones = [
    {
      id: 1,
      name: 'Validar asistencia',
      action: () => this.validar_asistencia()
    } ,
    {
      id: 2,
      name: 'Nuevo asistente',
      action: () => this.nuevo_registro()
    } 
  ]

  ver_asistentes() {
    console.log('ver_asistentes')
  }


  validar_asistencia() {
    Swal.fire({
      title: 'Ingrese documento',
      input: 'text',
      inputPlaceholder: 'DNI u otro documento',
      inputAttributes: {

      },
      showCancelButton: true,
      confirmButtonText: 'Validar',
      cancelButtonText: 'Cancelar',
    }).then((result) => {
      if (result.isConfirmed) {
        const dni = result.value; // Captura el valor ingresado
        this.makeValidarAsistencia(dni)
      }
    });
  }

  async makeValidarAsistencia(dni: string) {
    await this.validarAsistencia(dni)
    await this.actualizarDatos(true);

  }

  async validarAsistencia(dni: string) {
    const res = await this.sharedService.validar_asistencia(dni)
    if (res.success) {
      Swal.fire({
        icon: 'success',
        title: res.message,
        text: `ASISTENTE : ${res.persona.nombres}`.toUpperCase()
      });
    } else {
    
          Swal.fire({
            icon: 'error',
            title: res.message,
                   html: `ASISTENTE: no encontrado o ya ingresó al evento`

          });
    }
  }
  nuevo_registro() {
    console.log('nuevo_registro')
    this.showModalForm = true
  }



  // Método para formatear la fecha actual en 'Y-m-d H:i:s'
  private formatFechaActual(): string {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0'); // Los meses son 0-indexados
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
  }

  closeModal() {
    this.showModal = false;
  }

  closeModalForm() {
    this.showModal = false;
    this.showModalForm = false;
  }

  closeModalByModal($event: any) {
    const targetElement = $event.target as HTMLElement;
    if (targetElement.classList.contains('modal')) {
      this.closeModal()
    } else if (targetElement.classList.contains('modalForm')) {
      this.closeModalForm()
    }
  }

  allowNumbersOnly(event: KeyboardEvent) {
    const charCode = event.key.charCodeAt(0);
    if (charCode < 48 || charCode > 57) {
      event.preventDefault();
    }
  }



  async actualizarDatos(firstTime: boolean) {
    if (!firstTime) {
      Swal.showLoading()
    }
    // Espera la respuesta del servicio y actualiza los datos
    const res = await this.sharedService.getAsistentesData();
    if (!firstTime) {
      Swal.fire({
        icon: 'success',
        title: '¡Actualizado!',
        timer: 1000
      });

    }

    if (res.data.success) {
      this.asistentes = res.data.asistentes;
      this.navi_awards = res.data.navi_awards;
      const totalDnisUnicos = res.data.cantidadAsistentes?.total_dnis_unicos || 0; // Obtenemos el total de dnis únicos desde la respuesta
      this.totalDnisUnicos = totalDnisUnicos
      // Calcular los totales después de que los datos se carguen
      this.calculateTotals(totalDnisUnicos);

      // Crear o actualizar gráficos
      // this.createAsistentesComparisonChart();
    }
  }

  // Ahora pasamos el valor de total_dnis_unicos para calcular los ausentes
  calculateTotals(totalDnisUnicos: number) {
    this.totalAsistentes = this.asistentes.length;
    this.totalAusentes = totalDnisUnicos - this.totalAsistentes; // Calculamos los ausentes

    this.totalAsistio = this.asistentes.filter(a => a.asistio > 0).length;
    this.totalCambioAceite = this.asistentes.filter(a => a.cambio_aceite > 0).length;
    this.totalAmbosServicios = this.asistentes.filter(asistente => asistente.asistio > 0 && asistente.cambio_aceite > 0).length;
  }





  // FORM
  registrationForm!: FormGroup;

  isInvalid(field: string): boolean {
    const control = this.registrationForm.get(field);
    return !!(control && control.invalid && control.touched);
  }

    onSubmit(): void {
    this.registrationForm.markAllAsTouched();
    this.registrationForm.updateValueAndValidity();
    console.log(this.registrationForm.value)
    if (this.registrationForm.valid) {
      this.sendData(this.registrationForm.value)
      this.closeModalForm();

      this.registrationForm.reset();

    } else {
      Swal.fire({
        icon: 'error',
        title: 'Formulario inválido',
        text: 'Por favor, complete todos los campos requeridos correctamente.'
      });
    }
  }

    async sendData(values: any) {
    console.log(values)
    console.log(JSON.stringify(values))
    const data = new FormData();

    let politica = 'no'
    let acepto_envio_publicidad = 'no'
    let datos = 'no'

    let cambioAceite = 'no'

    if (values.aceptoPolitica) {
      politica = 'si'
    }

    if (values.aceptoPublicidad) {
      acepto_envio_publicidad = 'si'
    }

    if (values.aceptoDatos) {
      datos = 'si'
    }


    if (values.cambioAceite == "si") {
      cambioAceite = 'si'
    }

    data.append('nombres', values.nombre)
    data.append('correo_electronico', values.correo)
    data.append('celular', values.celular)
    data.append('doc', values.dni)
    data.append('vehiculo', values.vehiculo)
    data.append('datos', datos)
    data.append('politica', politica)
    data.append('modelo_honda', values.modeloHonda)
    data.append('moto_honda', values.motoHonda)
    data.append('acepto_envio_publicidad', acepto_envio_publicidad)
    data.append('recibir_cambio_aceite', cambioAceite)

    data.append('asistio', '1')

    

    const endpoint = `https://honda2w.mayucrm.com/API/generar_lead_Wings_Two_Ride`


    const response = await axios.post(endpoint, data);

    Swal.fire({
      icon: 'success',
      title: '¡Registro exitoso!'
    });

    return response
  }


}
