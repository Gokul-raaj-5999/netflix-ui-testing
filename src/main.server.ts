import { BootstrapContext, bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app.component';
import { appConfig } from './app/app.config';

// The server passes a 'context' variable here
const bootstrap = (context: BootstrapContext) => 
    // We MUST pass that 'context' as the 3rd argument
    bootstrapApplication(AppComponent, appConfig, context);

export default bootstrap;