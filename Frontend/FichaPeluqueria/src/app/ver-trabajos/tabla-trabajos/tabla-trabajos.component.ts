import { Component, inject, Input, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { TrabajoConMateriales } from '../../clientas/clientasDTO';
import { FichaServisService } from '../../Servicios/ficha-servis.service';
import { MatTableModule } from '@angular/material/table';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-tabla-trabajos',
  imports: [MatTableModule,
    MatProgressBarModule,
    MatChipsModule, DatePipe, CommonModule],
  templateUrl: './tabla-trabajos.component.html',
  styleUrl: './tabla-trabajos.component.css'
})
export class TablaTrabajosComponent implements OnChanges {

  @Input()
  clientaId!: number;

  columnasAMostrar: string[] = ['fecha', 'trabajo', 'materiales'];
  datos: TrabajoConMateriales[] = [];
  cargando = false;
  fichaServices = inject(FichaServisService);

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['clientaId'] && this.clientaId) {
      this.cargarTrabajos();
    }
  }

  cargarTrabajos(): void {
    this.cargando = true;

    this.fichaServices.obtenerTrabajoConMateriales(this.clientaId)
      .subscribe({
        next: resp => {
          this.datos = resp;
          this.cargando = false;
        },
        error: err => {
          console.error(err);
          this.cargando = false;
        }
      });
  }
}
