import { Component, inject, OnInit } from '@angular/core';
import { MatSelectModule } from '@angular/material/select';
import { FormsModule } from '@angular/forms';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from "@angular/router";
import { MatInputModule } from "@angular/material/input";
import { ClientasDTO, TrabajoConMateriales } from '../../clientas/clientasDTO';
import { FichaServisService } from '../../Servicios/ficha-servis.service';
import { MatProgressBarModule } from "@angular/material/progress-bar";
import { MatChipListbox, MatChip } from "@angular/material/chips";
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-sai-bar',
  imports: [CommonModule,
    MatSidenavModule,
    MatToolbarModule,
    MatIconModule,
    MatListModule,
    MatButtonModule, RouterLink, MatInputModule, MatSelectModule, FormsModule, MatProgressBarModule, MatChipListbox, MatChip, DatePipe, MatTableModule],
  templateUrl: './sai-bar.component.html',
  styleUrl: './sai-bar.component.css'
})
export class SaiBarComponent implements OnInit {
  ngOnInit(): void {
    this.cargarClientas();
    this.cargarTrabajos();
  }
  clientas: ClientasDTO[] = [];
  clientasSeleccionada!: number;
  mesSeleccionado!: number;
  añoSeleccionado = 2026;
  fichaService = inject(FichaServisService);
  error: string[] = [];
  cargando = false;

  columnasAMostrar: string[] = ['fecha', 'clienta', 'trabajo', 'materiales']
  datos: TrabajoConMateriales[] = [];

  meses = [
    { valor: 1, nombre: 'Enero' },
    { valor: 2, nombre: 'Febrero' },
    { valor: 3, nombre: 'Marzo' },
    { valor: 4, nombre: 'Abril' },
    { valor: 5, nombre: 'Mayo' },
    { valor: 6, nombre: 'Junio' },
    { valor: 7, nombre: 'Julio' },
    { valor: 8, nombre: 'Agosto' },
    { valor: 9, nombre: 'Septiembre' },
    { valor: 10, nombre: 'Octubre' },
    { valor: 11, nombre: 'Noviembre' },
    { valor: 12, nombre: 'Diciembre' }

  ];

  filtrar(): void {
    this.cargando = true;

    this.fichaService.obtenerTrabajosFiltrados(
      this.clientasSeleccionada,
      this.mesSeleccionado,
      this.añoSeleccionado
    ).subscribe({
      next: resp => {
        this.datos = resp;
        this.cargando = false;
      },
      error: err => {
        console.error(err);
        this.cargando = false;
      }
    })

  }

  cargarTrabajos(): void {
    this.cargando = true;

    this.fichaService.obtenerTrabajoConMaterialesPorFechasFuturas()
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

  cargarClientas(): void {
    this.fichaService.ObtenerClientas().subscribe({
      next: (data: ClientasDTO[]) => {
        this.clientas = data;
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

}
