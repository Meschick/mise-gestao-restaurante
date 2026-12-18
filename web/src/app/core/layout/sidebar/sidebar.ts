import { ChangeDetectionStrategy, Component, output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { NAVIGATION } from '../navigation';

@Component({
  selector: 'app-sidebar',
  imports: [MatIconModule, MatListModule, RouterLink, RouterLinkActive],
  templateUrl: './sidebar.html',
  styleUrl: './sidebar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Sidebar {
  /** Emitido ao clicar num item: o Shell fecha a gaveta em telas estreitas. */
  readonly navigated = output<void>();

  protected readonly sections = NAVIGATION;

  // TODO: substituir pelo usuário logado quando a autenticação (ASP.NET Identity) for integrada.
  protected readonly usuario = { nome: 'Kawan M.', perfil: 'Gerente', iniciais: 'KM' };
}
