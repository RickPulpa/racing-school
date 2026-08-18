import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import axios from 'axios'


@Injectable({
  providedIn: 'root',
})
export class SharedService {
  private modalTrigger = new Subject<void>(); // Subject para emitir eventos
  modalTrigger$ = this.modalTrigger.asObservable(); // Observable al que se pueden suscribir

  triggerOpenModal(actividad: any) {
    this.modalTrigger.next(actividad);

  }

  async getAsistentesData() {
    const endpoint = `https://leads-moto.pulpa.digital/Formulario_Two_Rides_Data/get_asistentes_data`
    const formData = new FormData();
    formData.append('username', 'adri')
    const response = await axios.post(endpoint, formData);
    console.log(response)
    return response
  }

  async validateToken(token: string) {
    const endpoint = `https://leads-moto.pulpa.digital/Formulario_Two_Rides_Data/validateToken`
    const formData = new FormData();
    formData.append('token', token)
    const response = await axios.post(endpoint, formData);
    console.log('sharedService:', response)
    // Si la respuesta es exitosa, retornamos los datos
    return response;

  }


  async makeLogin(username: string, password: string) {
    const endpoint = `https://leads-moto.pulpa.digital/Formulario_Two_Rides_Data/login`
    const formData = new FormData();
    formData.append('username', username)
    formData.append('password', password)
    const response = await axios.post(endpoint, formData);
    return response
  }


  async votar(id: number) {
    const endpoint = `https://honda2w.mayucrm.com/API_NaviFest/voto_NaviFest_participante`
    const formData = new FormData();
    formData.append('participante_id', `${id}`)
    const response = await axios.post(endpoint, formData);
    return response.data.success
  }


  async validar_asistencia(documento: string) {
    const endpoint = `https://leads-moto.pulpa.digital/Formulario_Two_Rides_Data/validar_asistencia`
    const formData = new FormData();
    formData.append('documento', documento)
    const response = await axios.post(endpoint, formData);
    return response.data
  }

  async realizar_cambioaceite(documento: string) {
    const endpoint = `https://leads-moto.pulpa.digital/Formulario_Two_Rides_Data/realizar_cambioaceite`
    const formData = new FormData();
    formData.append('documento', documento)
    const response = await axios.post(endpoint, formData);
    return response.data
  }
  // insert_navi_fest_testride

  async realizar_testride(documento: string, modelo: string) {
    const endpoint = `https://leads-moto.pulpa.digital/Formulario_Two_Rides_Data/realizar_testride`
    const formData = new FormData();
    formData.append('documento', documento)
    formData.append('modelo', modelo)
    const response = await axios.post(endpoint, formData);
    return response.data
  }



}
