import { Component,OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ListadoGenericoComponent } from '../../compartidos/modelos/listado-generico/listado-generico.component';
import { TablaTrabajosComponent } from "../../ver-trabajos/tabla-trabajos/tabla-trabajos.component";

@Component({
  selector: 'app-ver-trabajos',
  imports: [MatButtonModule, RouterLink, MatPaginatorModule, MatTableModule, TablaTrabajosComponent],
  templateUrl: './ver-trabajos.component.html',
  styleUrl: './ver-trabajos.component.css'
})
export class VerTrabajosComponent implements OnInit {

  idClienta!: number;

constructor(private route: ActivatedRoute) {}

ngOnInit() {
  this.idClienta = Number(this.route.snapshot.paramMap.get('id'));
}

}
