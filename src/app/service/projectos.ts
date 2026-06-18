import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Projectos {
  private url= "http://localhost:3000/Projects"
  constructor(private gigli: HttpClient){

  }
  obtenerProyecto(): Observable<any> {
    return this.gigli.get(this.url)
  }
}
