import { Component, inject } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import { Router, RouterLink } from "@angular/router";
import { FichaServisService } from '../Servicios/ficha-servis.service';
import { ClientasDTO } from '../clientas/clientasDTO';
import { PaginacionDTO } from '../compartidos/modelos/PaginacionDTO';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { ListadoGenericoComponent } from "../compartidos/modelos/listado-generico/listado-generico.component";

@Component({
  selector: 'app-inicio',
  imports: [MatButtonModule, RouterLink, ListadoGenericoComponent,MatPaginatorModule, MatTableModule],
  templateUrl: './inicio.component.html',
  styleUrl: './inicio.component.css'
})
export class InicioComponent {

fichaService = inject(FichaServisService);
 clientas!: ClientasDTO[];
  ColumnasAMostrar = ['id','nombre', 'apellido', 'acciones']
  paginacion: PaginacionDTO = { pagina: 1, recordsPorPagina: 5 };
  cantidadTotalRegistros!: number;
  router = inject(Router)


  constructor() {
    this.cargarRegistros()
  }

  cargarRegistros(){
    this.fichaService.ObtenerPaginado(this.paginacion).subscribe(response =>{
   const cabecera = response.headers.get("cantidad-total-registros") as string;
   this.cantidadTotalRegistros = parseInt(cabecera, 10);
   this.clientas = response.body as ClientasDTO[];
    })
  }

  actualizarpaginacion(datos: PageEvent) {
    this.paginacion = { pagina: datos.pageIndex + 1, recordsPorPagina: datos.pageSize }
    this.cargarRegistros();
  }

   vertrabajo(id:number){
        this.router.navigate(['/VerTrabajos', id]);
 }

}
