import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Iusuario } from '../interfaces/iusuario';

@Injectable({
  providedIn: 'root',
})
export class UsuariosService {
  private apiUrl: string = 'https://peticiones.online/api/users';

  constructor(private http: HttpClient) {}

  getAll() {
    return this.http.get(this.apiUrl);
  }

  getById(id: string) {
    return this.http.get(`${this.apiUrl}/${id}`);
  }

  create(usuario: Iusuario) {
    return this.http.post(this.apiUrl, usuario);
  }
  update(id: string, usuario: Iusuario) {
    return this.http.put(`${this.apiUrl}/${id}`, usuario);
  }
  delete(id: string) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }

}