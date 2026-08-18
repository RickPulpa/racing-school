import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import Swal from 'sweetalert2';
import { CommonModule } from '@angular/common';
import { Banner } from '../banner/banner';
import { TableSummaryHome } from "../table-summary-home/table-summary-home";
import { ButtonWithImage } from "../button-with-image/button-with-image";
import { ReactiveFormsModule } from '@angular/forms';
import axios from 'axios'
import { Spotify } from "../spotify/spotify";
import { ProhondaGratis } from "../prohonda-gratis/prohonda-gratis";
import { Cronometro } from "../cronometro/cronometro";
import { LineUp } from "../line-up/line-up";
import { ApparelOficial } from '../apparel-oficial/apparel-oficial';
import { Sponsors } from '../sponsors/sponsors';
import { SliderModelos } from '../slider-modelos/slider-modelos';
import { NgModule } from '@angular/core';
import { Piloto } from '../piloto/piloto';

import { GalleryCarousel } from '../gallery-carousel/gallery-carousel'
import { Reels } from '../reels/reels'

import { Form } from '../form/form'

export class SliderModelosModule { }

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, Banner,
    TableSummaryHome, ButtonWithImage,
     Cronometro,
    LineUp, Piloto, GalleryCarousel, Reels, Form],

  templateUrl: './home.html',
  styleUrls: ['./home.scss']
})
export class Home implements OnInit {
  isModalOpen = false;
  registrationForm!: FormGroup;

  constructor(private fb: FormBuilder) { }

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


  comoLlegar(): void {
    const url = 'https://www.google.com/maps/dir/?api=1&destination=-12.0950441,-77.0804786';
    window.open(url, '_blank');
  }


  openModal(): void {
    this.isModalOpen = true;
  }

  closeModal(): void {
    this.isModalOpen = false;
    this.registrationForm.reset();
  }

  onBackdropClick(event: MouseEvent): void {
    if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.closeModal();
    }
  }

  onSubmit(): void {
    this.registrationForm.markAllAsTouched();
    this.registrationForm.updateValueAndValidity();

    if (this.registrationForm.valid) {
      this.sendData(this.registrationForm.value)
      this.closeModal();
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

    const endpoint = `https://honda2w.mayucrm.com/API/generar_lead_Wings_Two_Ride`


    const response = await axios.post(endpoint, data);

    Swal.fire({
      icon: 'success',
      title: '¡Registro exitoso!'
    });

    return response
  }

  isInvalid(field: string): boolean {
    const control = this.registrationForm.get(field);
    return !!(control && control.invalid && control.touched);
  }
ir_financiamiento(){
  window.open('https://motos.honda.com.pe/financiamientos-honda', '_blank');
}
}
