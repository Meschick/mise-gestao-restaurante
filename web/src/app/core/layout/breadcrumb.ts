import { ActivatedRouteSnapshot } from '@angular/router';

/** Chave usada no `data` das rotas: `data: { breadcrumb: ['Cadastros', 'Unidades de medida'] }`. */
export const BREADCRUMB_KEY = 'breadcrumb';

/** Percorre a árvore de rotas até a mais profunda e devolve o último breadcrumb declarado. */
export function buildBreadcrumb(root: ActivatedRouteSnapshot): readonly string[] {
  let crumbs: readonly string[] = [];
  for (let route: ActivatedRouteSnapshot | null = root; route; route = route.firstChild) {
    const value = route.data[BREADCRUMB_KEY] as readonly string[] | undefined;
    if (value) {
      crumbs = value;
    }
  }
  return crumbs;
}
