import {Routes} from '@angular/router';
import {Test} from './test/test';

export const routes: Routes = [
  {
    path: 'test',
    loadComponent: () =>
      import('./test/test').then(m => m.Test)
  }
];
