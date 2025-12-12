import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { AppComponent } from './app/app.component'; // CHANGE THIS: Import 'AppComponent', not 'App'

// CHANGE THIS: Bootstrap 'AppComponent', not 'App'
bootstrapApplication(AppComponent, appConfig)
  .catch((err) => console.error(err));