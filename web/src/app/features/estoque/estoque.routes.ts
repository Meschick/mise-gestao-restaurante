import { Routes } from '@angular/router';

/** Rotas do módulo Estoque (carregado sob demanda pelo app.routes.ts). */
export const ESTOQUE_ROUTES: Routes = [
  {
    path: 'unidades-medida',
    title: 'Unidades de medida | Mise',
    data: { breadcrumb: ['Cadastros', 'Unidades de medida'] },
    loadComponent: () =>
      import('./unidades-medida/unidades-medida-page').then((m) => m.UnidadesMedidaPage),
  },
  {
    path: 'categorias',
    title: 'Categorias | Mise',
    data: { breadcrumb: ['Cadastros', 'Categorias'] },
    loadComponent: () => import('./categorias/categorias-page').then((m) => m.CategoriasPage),
  },
];
