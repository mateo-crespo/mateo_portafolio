import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Projectos, Proyecto } from '../../service/projectos';

@Component({
  selector: 'app-projecs',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './projecs.html',
  styleUrl: './projecs.css'
})
export class Projecs implements OnInit {
  projectos: Proyecto[] = [];

  constructor(private servicio: Projectos, private cdr: ChangeDetectorRef) {
    this.servicio.proyectos$.subscribe({
      next: (data) => {
        this.projectos = data;
        this.cdr.detectChanges();
      }
    });
  }

  ngOnInit(): void {
    this.servicio.obtenerProyecto().subscribe({
      error: (error) => console.error(error)
    });
  }
}