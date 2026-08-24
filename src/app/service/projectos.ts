import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, tap } from 'rxjs';

export interface Proyecto {
  id?: string | number;
  titulo: string;
  descripcion: string;
  habilidadesUsadas: string;
}

@Injectable({
  providedIn: 'root',
})
export class Projectos {
  private url = "http://localhost:3000/Projects";

  // Guarda la última lista de proyectos y la comparte con cualquier
  // componente suscripto, para que la vista se actualice sola.
  private proyectosSubject = new BehaviorSubject<Proyecto[]>([]);
  proyectos$ = this.proyectosSubject.asObservable();

  constructor(private gigli: HttpClient) {}

  obtenerProyecto(): Observable<Proyecto[]> {
    return this.gigli.get<Proyecto[]>(this.url).pipe(
      tap((proyectos) => this.proyectosSubject.next(proyectos))
    );
  }

  crearProyecto(proyecto: Proyecto): Observable<Proyecto> {
    return this.gigli.post<Proyecto>(this.url, proyecto).pipe(
      tap(() => this.obtenerProyecto().subscribe())
    );
  }

  actualizarProyecto(id: string | number, proyecto: Proyecto): Observable<Proyecto> {
    return this.gigli.put<Proyecto>(`${this.url}/${id}`, proyecto).pipe(
      tap(() => this.obtenerProyecto().subscribe())
    );
  }

  eliminarProyecto(id: string | number): Observable<void> {
    return this.gigli.delete<void>(`${this.url}/${id}`).pipe(
      tap(() => this.obtenerProyecto().subscribe())
    );
  }
}