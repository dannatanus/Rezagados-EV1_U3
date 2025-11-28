import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
// CORRECCIÓN: Importamos "AppComponent", que es el nombre real de la clase
import { AppComponent } from './app/app'; // O './app/app.component' si tu archivo tiene ese nombre largo

bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));