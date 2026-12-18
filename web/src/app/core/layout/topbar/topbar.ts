import { ChangeDetectionStrategy, Component, input, output, signal } from '@angular/core';
import { MatBadgeModule } from '@angular/material/badge';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-topbar',
  imports: [MatBadgeModule, MatButtonModule, MatIconModule],
  templateUrl: './topbar.html',
  styleUrl: './topbar.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Topbar {
  readonly breadcrumb = input<readonly string[]>([]);
  readonly showMenuButton = input(false);
  readonly menuToggle = output<void>();

  // TODO: vir da API de alertas (lotes vencendo / estoque abaixo do mínimo).
  protected readonly alertasPendentes = signal(3);
}
