import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PageHeader } from '../../../shared/components/page-header/page-header';

@Component({
  selector: 'app-categorias-page',
  imports: [PageHeader],
  templateUrl: './categorias-page.html',
  styleUrl: './categorias-page.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CategoriasPage {}
