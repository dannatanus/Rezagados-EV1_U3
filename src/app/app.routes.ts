import { Routes } from '@angular/router';

// Importamos tus nuevos componentes (sin el .component en el nombre del archivo)
import { RegistrarEstablecimientoComponent } from './componentes/registrar-establecimiento/registrar-establecimiento';
import { ListarEstablecimientoComponent } from './componentes/listar-establecimiento/listar-establecimiento';

export const routes: Routes = [
  // Ruta por defecto: Redirigir a listar
  { path: '', redirectTo: 'establecimiento/listar', pathMatch: 'full' },

  // Rutas de Establecimientos
  { path: 'establecimiento/registrar', component: RegistrarEstablecimientoComponent },
  { path: 'establecimiento/listar', component: ListarEstablecimientoComponent },

  // Comodín (por si escriben mal la url)
  { path: '**', redirectTo: 'establecimiento/listar' }
];
