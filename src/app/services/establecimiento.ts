import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

// --- INTERFACES CORREGIDAS SEGÚN DOCUMENTACIÓN ---

export interface NuevoEstablecimiento {
  identificador: string; // Ej: lincoyan32221
  nombre: string;
  direccion: string;
  capacidad: number;     // Ej: 20
}

export interface Establecimiento extends NuevoEstablecimiento {
  _id: string;
  fechaRegistro?: string;
}

@Injectable({
  providedIn: 'root'
})
export class EstablecimientoService {

  private apiUrl = 'https://backend-registroformulario.onrender.com/api-backend-prueba/establecimiento';

  constructor(private http: HttpClient) { }

  crearEstablecimiento(data: NuevoEstablecimiento): Observable<any> {
    return this.http.post(`${this.apiUrl}/crear`, data);
  }

  getListarEstablecimientos(): Observable<Establecimiento[]> {
    return this.http.get<Establecimiento[]>(`${this.apiUrl}/listar`);
  }
}
