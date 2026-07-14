import { Component, inject, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatInputModule } from '@angular/material/input';
import { MostrarErroresComponent } from '../../compartidos/mostrar-errores/mostrar-errores.component';
import { Router, RouterLink } from '@angular/router';
import { FichaServisService } from '../../Servicios/ficha-servis.service';
import { CommonModule } from '@angular/common';
import { MaterialesCreacionDTO, MaterialesDTO, TrabajoCreacionDTO, TrabajoMaterialCreacionDTO, TrabajoMaterialDTO } from '../../clientas/clientasDTO';
import { forkJoin, Observable } from 'rxjs';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-form-trabajos',
  imports: [MatInputModule,RouterLink , MatButtonModule, MatFormFieldModule, ReactiveFormsModule, MostrarErroresComponent, CommonModule, MatDatepickerModule],
  templateUrl: './form-trabajos.component.html',
  styleUrl: './form-trabajos.component.css'
})
export class FormTrabajosComponent implements OnInit {
  formBuiler = inject(FormBuilder);
  route = inject(Router);
  fichaServices = inject(FichaServisService);
  errores: string[] = [];
  ClientaId!: number;

  Route = inject(ActivatedRoute);


  ngOnInit() {
    this.ClientaId = Number(this.Route.snapshot.paramMap.get('id'));
    console.log("ID de clienta:", this.ClientaId);
  }



  form = this.formBuiler.group({
    Nom_Trabajo: ['', Validators.required],
    Fecha: new FormControl<Date | null>(null, Validators.required),
  })

  form2 = this.formBuiler.group({
    material: this.formBuiler.array([]),
  })

  get Nom_material(): FormArray {
    return this.form2.get('material') as FormArray;
  }

  agregarMaterial() {
    const grupo = this.formBuiler.group({
      Nom_material: ['', Validators.required],
    })

    this.Nom_material.push(grupo);

  }

  eliminarMaterial(index: number) {
    this.Nom_material.removeAt(index)
  }

  obtenerErrorCampoNombr() {
    let nombre = this.form.controls.Nom_Trabajo

    if (nombre.hasError('required')) {
      return "El campo nombre de trabajo es requerido";
    }

    return "";
  }

  obtenerErrorCampoFecha() {
    let nombre = this.form.controls.Fecha

    if (nombre.hasError('required')) {
      return "El campo Fecha es requerido";
    }

    return "";
  }

  guardar() {

    this.errores = [];

    if (this.form.invalid) {
      this.errores.push("Completa los datos del trabajo.");
      return;
    }

    if (this.form2.invalid) {
      this.errores.push("Cada material debe tener un nombre.");
      return;
    }

    // 1) Construimos el DTO del trabajo
    const trabajoDTO: TrabajoCreacionDTO = {
      Nom_Trabajo: this.form.value.Nom_Trabajo!,
      Fecha: this.form.value.Fecha!
    };

    // 2) Creamos el trabajo
    this.fichaServices.CrearTrabajo(trabajoDTO).subscribe({
      next: (trabajoCreado) => {

        const trabajoId = trabajoCreado.id;   // << AQUÍ tenés el ID del trabajo

        // 3) Obtener materiales del FormArray
        const materialesForms = this.form2.get('material')!.value as { Nom_material: string }[];

        if (!materialesForms || materialesForms.length === 0) {
          this.errores.push("Debes agregar al menos un material");
          return;
        }



        // 4) Crear array de peticiones HTTP para los materiales
        const peticiones = materialesForms.map(m => {
          const dto: MaterialesCreacionDTO = { Nom_material: m.Nom_material };
          return this.fichaServices.CrearMateriales(dto);
        });

        forkJoin(peticiones).subscribe({
          next: (materialesCreados: MaterialesDTO[]) => {
            const materialesIds = materialesCreados.map(x => x.id);
            const relacion: TrabajoMaterialCreacionDTO = {
              ClientasId: this.ClientaId,
              TrabajosId: trabajoId,
              MaterialesId: materialesIds
            };

            // 6) Guardar relación trabajo ↔ materiales ↔ clienta
            this.fichaServices.GuardarTrabajos(relacion).subscribe({
              next: () => {
                this.route.navigate(['/clientas']); // redirigir donde quieras
              },
              error: () =>
                this.errores.push("Error al guardar la relación trabajo/materiales.")
            });
          },

          error: () => this.errores.push("Error al crear los materiales.")
        });

      },


    });

  }
}



