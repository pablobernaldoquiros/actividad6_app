import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Iusuario } from '../../interfaces/iusuario';
import { UsuariosService } from '../../services/usuarios.service';

@Component({
  selector: 'app-user-form',
  imports: [FormsModule, RouterLink],
  templateUrl: './user-form.html',
  styleUrl: './user-form.css'
})
export class UserForm {

  usuariosService = inject(UsuariosService);
  router = inject(Router);
  activatedRoute = inject(ActivatedRoute);

  nuevoUsuario = signal<Iusuario>({
    first_name: '',
    last_name: '',
    email: '',
    image: ''
  });

  idUsuario: string = '';

  ngOnInit() {
    this.activatedRoute.params.subscribe((params: any) => {
      if (params.id) {
        this.idUsuario = params.id;

        this.usuariosService.getById(this.idUsuario).subscribe((respuesta: any) => {
          this.nuevoUsuario.set(respuesta);
        });
      }
    });
  }

  validarFormulario(): boolean {
    if (
      this.nuevoUsuario().first_name.trim() === '' ||
      this.nuevoUsuario().last_name.trim() === '' ||
      this.nuevoUsuario().email.trim() === '' ||
      this.nuevoUsuario().image.trim() === ''
    ) {
      alert('Todos los campos son obligatorios');
      return false;
    }

    let regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(this.nuevoUsuario().email)) {
      alert('El email no es válido');
      return false;
    }

    if (
      !this.nuevoUsuario().image.startsWith('http://') &&
      !this.nuevoUsuario().image.startsWith('https://')
    ) {
      alert('La imagen debe ser una URL de internet');
      return false;
    }

    return true;
  }

  guardarUsuario() {
    if (!this.validarFormulario()) {
      return;
    }

    if (this.idUsuario) {
      this.usuariosService.update(this.idUsuario, this.nuevoUsuario()).subscribe((respuesta: any) => {
        console.log(respuesta);
        this.router.navigate(['/home']);
      });
    } else {
      this.usuariosService.create(this.nuevoUsuario()).subscribe((respuesta: any) => {
        console.log(respuesta);
        this.router.navigate(['/home']);
      });
    }
  }

}