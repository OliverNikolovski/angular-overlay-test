import { ApplicationConfig, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import {OverlayContainer} from '@angular/cdk/overlay';
import {ScopedOverlayContainer} from './scoped-overlay-container';
import {TEST_TOKEN} from './tokens';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideRouter(routes),
    {
      provide: TEST_TOKEN,
      useValue: 'Root injector'
    }
  ]
};
