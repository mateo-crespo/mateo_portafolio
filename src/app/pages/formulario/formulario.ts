import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

@Component({
  selector: 'app-formulario',
  standalone: true,
  imports: [ReactiveFormsModule],
  templateUrl: './formulario.html',
  styleUrl: './formulario.css',
})

export class Formulario {

  private formBuilder = inject(FormBuilder);

  formulario= this.formBuilder.group({
    nombre:["", [Validators.required]],
    apellido:["", [Validators.required]],
    email:['mateonicolascrespo9@gmail.com' , [Validators.required, Validators.email]],
    usuario:['',[Validators.required]],
    contrasenia:['', [Validators.required,Validators.minLength(6)]],
    contrasenia2:['', [Validators.required, Validators.minLength(6)]]  }) 
      
  get Nombre()
  {
    return this.formulario.get("nombre");
  }

  resgistrarUsuario()
  {
    if (this.formulario.valid)
    {
      alert("formulario valido")
      console.log(this.formulario.value);
    }
    else {
      alert("formulario NO VALIDO");
    }

  }

} 