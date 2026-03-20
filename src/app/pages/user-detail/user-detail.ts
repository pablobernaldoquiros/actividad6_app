import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { UsuariosService } from '../../services/usuarios.service';
import { Iusuario } from '../../interfaces/iusuario';

@Component({
  selector: 'app-user-detail',
  imports: [RouterLink],
  templateUrl: './user-detail.html',
  styleUrl: './user-detail.css'
})
export class UserDetail {

  activatedRoute = inject(ActivatedRoute);
  usuariosService = inject(UsuariosService);
  router = inject(Router);

  miUsuario = signal<Iusuario | null>(null);

  ngOnInit() {
    this.activatedRoute.params.subscribe((params: any) => {
      let id = params.id;

      this.usuariosService.getById(id).subscribe((respuesta: any) => {
        this.miUsuario.set(respuesta);
      });
    });
  }

  borrarUsuario() {
    let confirmar = confirm('¿Seguro que quieres borrar este usuario?');

    if (confirmar && this.miUsuario()?._id) {
      this.usuariosService.delete(this.miUsuario()!._id!).subscribe((respuesta: any) => {
        console.log(respuesta);
        this.router.navigate(['/home']);
      });
    }
  }
}