import { Routes } from '@angular/router';
import { Shell } from './core/layout/shell/shell';

export const routes: Routes = [
  {
    // Rotas autenticadas usam o layout (menu + topbar). Login, quando existir, fica fora daqui.
    path: '',
    component: Shell,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'unidades-medida' },
      {
        path: '',
        loadChildren: () =>
          import('./features/estoque/estoque.routes').then((m) => m.ESTOQUE_ROUTES),
      },
    ],
  },
  { path: '**', redirectTo: '' },
];
