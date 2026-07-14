export interface ClientasDTO {
    id: number
    nombre: string;
    apellido: string;
}

export interface ClientasCreacionDTO {
    nombre: string;
    apellido: string;
}

export interface TrabajosDTO{
    id: number;
    Nom_Trabajo: string;
    Fecha: string;
}

export interface TrabajoCreacionDTO{
    Nom_Trabajo: string;
    Fecha: Date;
}

export interface MaterialesDTO{
    id: number;
    Nom_material: string;
}

export interface MaterialesCreacionDTO{
    Nom_material: string;
}

export interface TrabajoMaterialDTO{
  ClientasId: number;
    TrabajosId: number;
    MaterialesId: number[];
}

export interface TrabajoConMateriales {
  id: number;
  nom_Trabajo: string;
  fecha: string;
  nombre: string[]
  materiales: string[];
}

export interface TrabajoMaterialCreacionDTO {
  ClientasId: number;
  TrabajosId: number;
  MaterialesId: number[];
}