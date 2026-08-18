import { Component, EventEmitter, Output, OnInit } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule, FormGroup } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './form.html',
  styleUrl: './form.scss'
})
export class Form implements OnInit {
  @Output() formSuccess = new EventEmitter<void>();

  registrationForm!: FormGroup;

  distritos: string[] = [
    'Ancón', 'Ate', 'Barranco', 'Breña', 'Carabayllo', 'Cercado de Lima',
    'Chaclacayo', 'Chorrillos', 'Cieneguilla', 'Comas', 'El Agustino',
    'Independencia', 'Jesús María', 'La Molina', 'La Victoria', 'Lince',
    'Los Olivos', 'Lurigancho', 'Lurín', 'Magdalena del Mar', 'Miraflores',
    'Pachacámac', 'Pucusana', 'Pueblo Libre', 'Puente Piedra', 'Punta Hermosa',
    'Punta Negra', 'Rímac', 'San Bartolo', 'San Borja', 'San Isidro',
    'San Juan de Lurigancho', 'San Juan de Miraflores', 'San Luis',
    'San Martín de Porres', 'San Miguel', 'Santa Anita', 'Santa María del Mar',
    'Santa Rosa', 'Santiago de Surco', 'Surquillo', 'Villa El Salvador',
    'Villa María del Triunfo'
  ];

  fechas: any[] = [];

  movilizaciones = [
    'Scooter/Scooter Eléctrico',
    'Bicicleta/Bicicleta eléctrica',
    'Motocicleta/eléctrica',
    'Automóvil',
    'Transporte Público'
  ];

  dedicaciones = [
    '2 horas al día',
    '4 horas al día',
    'Un día de la semana',
    'Un día del fin de semana',
    'Me acojo al horario que tengan'
  ];

  tiposMoto = [
    { label: 'Automática', value: 'Automatica' },
    { label: 'Mecánica', value: 'Mecanica' }
  ];

  constructor(private fb: FormBuilder, private http: HttpClient) { }

  ngOnInit() {

    this.http.get<any[]>('assets/fechas.json').subscribe(
      res => {

        const hoy = new Date();

        this.fechas = res.filter(item => {

          const fechaItem = new Date(item.fecha + 'T23:59:59');

          return fechaItem.getTime() >= hoy.getTime();

        });

      },
      err => console.error(err)
    );

    this.registrationForm = this.fb.group({
      nombre: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      celular: ['', [Validators.required, Validators.pattern(/^9\d{8}$/)]],
      dni: ['', [Validators.required, Validators.pattern(/^\d{8}$/)]],
      distrito: ['', Validators.required],
      fecha: ['', Validators.required],
      movilizacion: ['', Validators.required],
      dedicacion: ['', Validators.required],
      modelo: [''],
      tipomoto: ['', Validators.required],
      politica: [false, Validators.requiredTrue],
      info_producto: [false],
      publicidad: [false],
      perfilamiento: [false]
    });
  }

  isInvalid(field: string): boolean {
    const control = this.registrationForm.get(field);
    return !!(control && control.invalid && control.touched);
  }

  // Función para validar email (equivalente a validar_correo)
  private validarCorreo(correo: string): boolean {
    const pattern = /^(([^<>()[\]\.,;:\s@\"]+(\.[^<>()[\]\.,;:\s@\"]+)*)|(\".+\"))@(([^<>()[\]\.,;:\s@\"]+\.)+[^<>()[\]\.,;:\s@\"]{2,})$/i;
    return pattern.test(correo);
  }

  // Función para validar DNI
  private validarDNI(dni: string): boolean {
    const pattern = /^\d{8}$/;
    return pattern.test(dni);
  }

  // Función para validar teléfono
  private validarTelefono(telefono: string): boolean {
    const pattern = /^9\d{8}$/;
    return pattern.test(telefono);
  }

  onSubmit() {
    const formValues = this.registrationForm.value;

    // Validaciones con SweetAlert2
    if (!formValues.nombre) {
      Swal.fire({
        title: 'Error',
        text: 'Debes ingresar tu nombre completo',
        icon: 'error',
        confirmButtonText: 'OK'
      });
      return;
    }

    if (!this.validarCorreo(formValues.email || '')) {
      Swal.fire({
        title: 'Error',
        text: 'Debes ingresar un correo válido',
        icon: 'error',
        confirmButtonText: 'OK'
      });
      return;
    }

    if (!this.validarTelefono(formValues.celular || '')) {
      Swal.fire({
        title: 'Error',
        html: 'Ingrese un número de celular válido<br>Debe tener 9 dígitos y comenzar con 9',
        icon: 'error',
        confirmButtonText: 'OK'
      });
      return;
    }

    if (!this.validarDNI(formValues.dni || '')) {
      Swal.fire({
        title: 'Error',
        text: 'Debes ingresar tu DNI válido (8 dígitos)',
        icon: 'error',
        confirmButtonText: 'OK'
      });
      return;
    }

    if (!formValues.distrito) {
      Swal.fire({
        title: 'Error',
        text: 'Debes seleccionar un distrito',
        icon: 'error',
        confirmButtonText: 'OK'
      });
      return;
    }

    if (!formValues.fecha) {
      Swal.fire({
        title: 'Error',
        text: 'Debes seleccionar una fecha disponible',
        icon: 'error',
        confirmButtonText: 'OK'
      });
      return;
    }

    if (!formValues.movilizacion) {
      Swal.fire({
        title: 'Error',
        text: '¿Cómo te movilizas actualmente?',
        icon: 'error',
        confirmButtonText: 'OK'
      });
      return;
    }

    if (!formValues.dedicacion) {
      Swal.fire({
        title: 'Error',
        text: '¿Qué tiempo puedes dedicarle a una clase de manejo?',
        icon: 'error',
        confirmButtonText: 'OK'
      });
      return;
    }

    if (!formValues.tipomoto) {
      Swal.fire({
        title: 'Error',
        text: '¿Qué tipo de moto deseas aprender a manejar?',
        icon: 'error',
        confirmButtonText: 'OK'
      });
      return;
    }

    if (!formValues.politica) {
      Swal.fire({
        title: 'Error',
        text: 'Debes aceptar la política de privacidad',
        icon: 'error',
        confirmButtonText: 'OK'
      });
      return;
    }

    // Mostrar loading
    Swal.fire({
      title: 'Enviando...',
      text: 'Por favor espere',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    // Crear FormData en lugar de objeto JSON
    const formData = new FormData();

    // Agregar todos los campos al FormData
    formData.append('nombres', formValues.nombre || '');
    formData.append('correo_electronico', formValues.email || '');
    formData.append('celular', formValues.celular || '');
    formData.append('dni', formValues.dni || '');
    formData.append('distrito', formValues.distrito || '');
    formData.append('licencia', ''); // Campo vacío
    formData.append('experiencia', ''); // Campo vacío
    formData.append('tipo_moto', formValues.tipomoto || '');
    formData.append('movilizacion', formValues.movilizacion || '');
    formData.append('dedicacion', formValues.dedicacion || '');
    formData.append('recaptcha', '1');
    formData.append('fecha', formValues.fecha || '');
    formData.append('politica', formValues.politica ? 'Sí' : 'No');
    formData.append('acepto_info_producto', formValues.info_producto ? 'Sí' : 'No');
    formData.append('acepto_envio_publicidad', formValues.publicidad ? 'Sí' : 'No');
    formData.append('acepto_perfilamiento', formValues.perfilamiento ? 'Sí' : 'No');

    // Enviar como FormData
    this.http.post(
      'https://honda2w.mayucrm.com/API/insert_escuela_manejo',
      formData
    ).subscribe({
      next: (res: any) => {
        console.log('Respuesta CRM', res);
        Swal.close();

        if (res?.success) {
          Swal.fire({
            title: '¡Éxito!',
            text: 'Registro enviado correctamente',
            icon: 'success',
            confirmButtonText: 'OK'
          }).then(() => {
            this.registrationForm.reset();
            this.formSuccess.emit();
          });
        } else {
          Swal.fire({
            title: 'Error',
            text: res?.message || 'Error al registrar',
            icon: 'error',
            confirmButtonText: 'OK'
          });
        }
      },
      error: (err) => {
        console.error('Error completo:', err);
        Swal.close();

        let errorMessage = 'Error de conexión con el servidor';

        if (err.error?.message) {
          errorMessage = err.error.message;
        } else if (err.status === 0) {
          errorMessage = 'No se pudo conectar al servidor. Verifica tu conexión.';
        } else if (err.status === 404) {
          errorMessage = 'La URL del servicio no es válida';
        } else if (err.status === 500) {
          errorMessage = 'Error interno del servidor';
        }

        Swal.fire({
          title: 'Error',
          text: errorMessage,
          icon: 'error',
          confirmButtonText: 'OK'
        });
      }
    });
  }


}
