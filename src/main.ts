import { provideZoneChangeDetection } from '@angular/core';
import { platformBrowser } from '@angular/platform-browser';

import { AppModule } from './app/app.module';

// The components update plain properties from subscriptions, so they rely on
// zone.js to trigger change detection (Angular is zoneless by default since v21; components also opt into Eager change detection).
platformBrowser().bootstrapModule(AppModule, {
  applicationProviders: [provideZoneChangeDetection()],
})
  .catch(err => console.error(err));
