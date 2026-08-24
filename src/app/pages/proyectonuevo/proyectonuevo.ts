import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { Projectos } from '../../service/projectos';

@Component({
  selector: 'app-proyectonuevo',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './proyectonuevo.html',
  styleUrl: './proyectonuevo.css',
})
export class Proyectonuevo {

  private formBuilder = inject(FormBuilder);
  private servicio = inject(Projectos);

  enviando = false;
  exito = false;
  errorEnvio = false;

  proyectoForm = this.formBuilder.group({
    titulo: ['', [Validators.required, Validators.minLength(3)]],
    descripcion: ['', [Validators.required, Validators.minLength(20)]],
    habilidadesUsadas: ['', [Validators.required]],
  });

  get titulo() { return this.proyectoForm.get('titulo'); }
  get descripcion() { return this.proyectoForm.get('descripcion'); }
  get habilidadesUsadas() { return this.proyectoForm.get('habilidadesUsadas'); }

  guardarProyecto(): void {
    if (this.proyectoForm.invalid) {
      this.proyectoForm.markAllAsTouched();
      return;
    }

    this.enviando = true;
    this.exito = false;
    this.errorEnvio = false;

    this.servicio.crearProyecto({
      titulo: this.titulo?.value ?? '',
      descripcion: this.descripcion?.value ?? '',
      habilidadesUsadas: this.habilidadesUsadas?.value ?? '',
    }).subscribe({
      next: () => {
        this.enviando = false;
        this.exito = true;
        this.proyectoForm.reset();
      },
      error: (error) => {
        console.error(error);
        this.enviando = false;
        this.errorEnvio = true;
      }
    });
  }
}