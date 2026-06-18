import { ChangeDetectorRef, Component } from '@angular/core';
import { Projectos } from '../../service/projectos';

@Component({
  selector: 'app-projecs',
  standalone: true,
  imports: [],
  templateUrl: './projecs.html',
  styleUrl: './projecs.css'
})
export class Projecs {
  projectos:any = []
  constructor(private servicio: Projectos, private cdr: ChangeDetectorRef){
    this.servicio.obtenerProyecto().subscribe({
      next: (data) => {
        this.projectos=data
      },
      error: (error) => console.error(error),
      complete: () => {
        this.cdr.detectChanges()
      }
    })
  }
}