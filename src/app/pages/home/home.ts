import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UsuariosService } from '../../services/usuarios.service';
import { Iusuario } from '../../interfaces/iusuario';

@Component({
  selector: 'app-home',
  imports: [RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home {
  usuariosService = inject(UsuariosService);

  arrUsuarios = signal<Iusuario[]>([]);

  ngOnInit() {
    this.usuariosService.getAll().subscribe((respuesta: any) => {
      this.arrUsuarios.set(respuesta.results);
      console.log(this.arrUsuarios());
    });
  }

  borrarUsuario(id: string) {
    let confirmar = confirm('¿Seguro que quieres borrar este usuario?');

    if (confirmar) {
      this.usuariosService.delete(id).subscribe((respuesta: any) => {
        console.log(respuesta);

        this.arrUsuarios.set(
          this.arrUsuarios().filter(usuario => usuario._id !== id)
        );
      });
    }
  }
}