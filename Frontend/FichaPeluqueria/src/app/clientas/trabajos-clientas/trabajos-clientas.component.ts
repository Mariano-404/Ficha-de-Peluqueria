import { Component, inject } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import {MatInputModule} from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import {  FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import { FichaServisService } from '../../Servicios/ficha-servis.service';
import { ClientasCreacionDTO, ClientasDTO } from '../clientasDTO';
import { Router, RouterLink } from '@angular/router';
import { extraerErrores } from '../../compartidos/funciones/extraerErrores';
import { MostrarErroresComponent } from "../../compartidos/mostrar-errores/mostrar-errores.component";



@Component({
  selector: 'app-trabajos-clientas',
  imports: [MatInputModule, MatButtonModule, MatFormFieldModule, ReactiveFormsModule, MostrarErroresComponent,RouterLink],
  templateUrl: './trabajos-clientas.component.html',
  styleUrl: './trabajos-clientas.component.css'
})
export class TrabajosClientasComponent {

  formbuilder = inject(FormBuilder);
  route = inject(Router)
  FichaServise = inject(FichaServisService);
  errores : string[] = [];




  form = this.formbuilder.group({
    nombre: ['', Validators.required],
    apellido: ['', Validators.required],
  })



  obtenerErrorCampoNombr(){
  let nombre = this.form.controls.nombre

  if (nombre.hasError('required')){
     return "El campo nombre es requerido";
  }

  return "";
 }

 obtenerErrorCampoApell(){
  let nombre = this.form.controls.apellido

  if (nombre.hasError('required')){
     return "El campo apellido es requerido";
  }

  return "";
 }

   enviarClienta(){
     const cliente: ClientasCreacionDTO = {
      nombre: this.form.controls.nombre.value!,
      apellido: this.form.controls.apellido.value!
    };

    this.FichaServise.CrearClienta(cliente).subscribe({
      next: () => {
        this.route.navigate(["/inicio"])
      },
      error: err => {
        const errores = extraerErrores(err);
        this.errores = errores;
      }
    })
  }

}
