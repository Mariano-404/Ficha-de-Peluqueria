import { HttpClient, HttpResponse } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { ClientasCreacionDTO, ClientasDTO, MaterialesCreacionDTO, MaterialesDTO, TrabajoConMateriales, TrabajoCreacionDTO, TrabajoMaterialCreacionDTO, TrabajoMaterialDTO, TrabajosDTO } from '../clientas/clientasDTO';
import { construirQueryParams } from '../compartidos/funciones/construirQueryParams';
import { PaginacionDTO } from '../compartidos/modelos/PaginacionDTO';
import { Observable } from 'rxjs/internal/Observable';

@Injectable({
  providedIn: 'root'
})
export class FichaServisService {
  private http = inject(HttpClient);

  private urlBase = environment.apiURL + '/clientas'
  private urlBaseTrabajos = environment.apiURL + '/trabajos'
  private urlBaseMateriales = environment.apiURL + '/materiales'
  private urlBaseTrabajoMaterial = environment.apiURL + '/trabajomaterial'
  constructor() { }

  public CrearClienta(clienta: ClientasCreacionDTO) {
    return this.http.post<ClientasCreacionDTO>(this.urlBase, clienta);
  }

  ObtenerClientas(): Observable<ClientasDTO[]> {
    return this.http.get<ClientasDTO[]>(this.urlBase);
  }

  public CrearTrabajo(trabajo: TrabajoCreacionDTO) {
    return this.http.post<TrabajosDTO>(this.urlBaseTrabajos, trabajo);
  }

  public CrearMateriales(materiales: MaterialesCreacionDTO) {
    return this.http.post<MaterialesDTO>(this.urlBaseMateriales, materiales)
  }

  public ObtenerPaginado(paginacion: PaginacionDTO): Observable<HttpResponse<ClientasDTO[]>> {
    let queryParams = construirQueryParams(paginacion)
    return this.http.get<ClientasDTO[]>(this.urlBase, { params: queryParams, observe: 'response' })
  }

  public GuardarTrabajos(
    trabajoMaterial: TrabajoMaterialCreacionDTO
  ): Observable<any> {
    return this.http.post(
      `${this.urlBaseTrabajoMaterial}/GuardarMaterialesMultiples`,
      trabajoMaterial
    );
  }

  public obtenerTrabajoConMateriales(clientaId: number): Observable<TrabajoConMateriales[]> {
    return this.http.get<TrabajoConMateriales[]>(`${this.urlBaseTrabajoMaterial}/ObtenerTrabajosPorClienta/${clientaId}`)
  }

  public obtenerTrabajoConMaterialesPorFechasFuturas(): Observable<TrabajoConMateriales[]> {
    return this.http.get<TrabajoConMateriales[]>(`${this.urlBaseTrabajoMaterial}/ObtenerTrabajosFuturos`)
  }

  public obtenerTrabajosFiltrados(clientaId: number, meses: number, anio: number): Observable<TrabajoConMateriales[]> {
    let params: any = {};

    if (clientaId) params.clientaId = clientaId;
    if (meses) params.meses = meses;
    if (anio) params.anio = anio;

    return this.http.get<TrabajoConMateriales[]>(
      `${this.urlBaseTrabajoMaterial}/ObtenerTrabajosFiltrados`,
      { params }
    );


  }
}
