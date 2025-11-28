import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
// CORRECCIÓN 1: Quitamos el .service del nombre del archivo
import { EstablecimientoService, Establecimiento } from '../../services/establecimiento';

@Component({
  selector: 'app-listar-establecimiento',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './listar-establecimiento.html', 
  // CORRECCIÓN: Quitamos el .component
  styleUrl: './listar-establecimiento.css' 
})
export class ListarEstablecimientoComponent implements OnInit {

  private establecimientoService = inject(EstablecimientoService);
  
  lista: Establecimiento[] = [];
  mensajeError: string = '';
  cargando: boolean = false;

  ngOnInit() {
    this.cargarDatos();
  }

  cargarDatos() {
    this.cargando = true;
    this.mensajeError = ''; 

    this.establecimientoService.getListarEstablecimientos().subscribe({
      // CORRECCIÓN 3: Agregamos ': any' o el tipo correcto para evitar error TS7006
      next: (datos: Establecimiento[]) => {
        this.lista = datos;
        this.cargando = false;
      },
      error: (err: any) => {
        console.error('Error:', err);
        this.mensajeError = 'Hubo un problema al cargar los establecimientos.';
        this.cargando = false;
      }
    });
  }
}