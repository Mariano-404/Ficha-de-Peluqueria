import { Component, inject, Input } from '@angular/core';
import { extraerErrores } from '../funciones/extraerErrores';

@Component({
  selector: 'app-mostrar-errores',
  imports: [],
  templateUrl: './mostrar-errores.component.html',
  styleUrl: './mostrar-errores.component.css'
})
export class MostrarErroresComponent {
 @Input({required: true})
 errores!: string[];
}
