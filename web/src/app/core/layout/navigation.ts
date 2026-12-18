/** Item do menu lateral. Sem `route` = funcionalidade ainda não implementada (aparece desabilitada). */
export interface NavItem {
  readonly label: string;
  readonly icon: string;
  readonly route?: string;
}

export interface NavSection {
  readonly title?: string;
  readonly items: readonly NavItem[];
}

/**
 * Menu da aplicação. Ao implementar uma tela, adicione a `route` do item correspondente.
 * Ícones: nomes do Material Symbols (https://fonts.google.com/icons).
 */
export const NAVIGATION: readonly NavSection[] = [
  {
    items: [{ label: 'Painel', icon: 'grid_view' }],
  },
  {
    title: 'Estoque',
    items: [
      { label: 'Insumos', icon: 'inventory_2' },
      { label: 'Lotes e validade', icon: 'event' },
      { label: 'Movimentações', icon: 'swap_vert' },
    ],
  },
  {
    title: 'Cadastros',
    items: [
      { label: 'Unidades de medida', icon: 'straighten', route: '/unidades-medida' },
      { label: 'Categorias', icon: 'sell', route: '/categorias' },
    ],
  },
  {
    title: 'Em breve',
    items: [
      { label: 'Relatórios de giro', icon: 'bar_chart' },
      { label: 'Assistente IA', icon: 'auto_awesome' },
    ],
  },
];
