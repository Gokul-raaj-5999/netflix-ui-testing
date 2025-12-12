import { ApplicationConfig } from '@angular/core';
import { provideHttpClient, withFetch } from '@angular/common/http'; // 1. Import withFetch

export const appConfig: ApplicationConfig = {
  providers: [
    // 2. Add withFetch() inside provideHttpClient()
    provideHttpClient(withFetch()) 
  ]
};