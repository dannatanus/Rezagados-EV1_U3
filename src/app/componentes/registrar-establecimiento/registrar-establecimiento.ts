import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { EstablecimientoService, NuevoEstablecimiento } from '../../services/establecimiento';

@Component({
  selector: 'app-registrar-establecimiento',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './registrar-establecimiento.html',
  styleUrl: './registrar-establecimiento.css'
})
export class RegistrarEstablecimientoComponent {

  private establecimientoService = inject(EstablecimientoService);
  
  mensaje: string = '';
  tipoMensaje: 'success' | 'error' | '' = '';

  // FORMULARIO ACTUALIZADO
  form = new FormGroup({
    identificador: new FormControl('', [Validators.required]), // Nuevo campo
    nombre: new FormControl('', [Validators.required]),
    direccion: new FormControl('', [Validators.required]),
    capacidad: new FormControl(0, [Validators.required, Validators.min(1)]) // Nuevo campo numérico
  });

  onSubmit() {
    if (this.form.invalid) return;

    const datos = this.form.value as unknown as NuevoEstablecimiento;

    this.establecimientoService.crearEstablecimiento(datos).subscribe({
      next: () => {
        this.mensaje = '¡Establecimiento registrado con éxito!';
        this.tipoMensaje = 'success';
        this.form.reset();
      },
      error: (err: any) => {
        console.error(err);
        this.mensaje = 'Error al registrar. Revisa que el identificador no esté repetido.';
        this.tipoMensaje = 'error';
      }
    });
  }
}
