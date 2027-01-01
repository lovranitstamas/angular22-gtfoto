import {ApplicationConfig, provideBrowserGlobalErrorListeners} from '@angular/core';
import {provideRouter} from '@angular/router';
import {routes} from './app.routes';

// NGX permission
import {importProvidersFrom} from '@angular/core';
import {NgxPermissionsModule} from 'ngx-permissions';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),

    // NGX permission
    importProvidersFrom(NgxPermissionsModule.forRoot()),
  ]
};
