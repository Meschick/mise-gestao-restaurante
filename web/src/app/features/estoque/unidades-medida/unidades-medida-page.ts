import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../../shared/components/page-header/page-header';

@Component({
  selector: 'app-unidades-medida-page',
  imports: [PageHeader],
  templateUrl: './unidades-medida-page.html',
  styleUrl: './unidades-medida-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class UnidadesMedidaPage {}
