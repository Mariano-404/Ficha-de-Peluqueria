import { Routes } from '@angular/router';
import { InicioComponent } from './inicio/inicio.component';
import { TrabajosClientasComponent } from './clientas/trabajos-clientas/trabajos-clientas.component';
import { VerTrabajosComponent } from './moduloTrabajo/ver-trabajos/ver-trabajos.component';
import { FormTrabajosComponent } from './moduloTrabajo/form-trabajos/form-trabajos.component';
import { FehcasComponent } from './gestionDeFechas/fehcas/fehcas.component';

export const routes: Routes = [
{path: '' , component: InicioComponent},
{path: 'TrabajoClientas', component: TrabajosClientasComponent},
{path: 'VerTrabajos/:id', component: VerTrabajosComponent},
{ path: 'FormularioTrabajos/:id', component: FormTrabajosComponent },
{path: 'GestionFechas', component: FehcasComponent},
{ path: '**', redirectTo: ''},

];
