import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class LibroService {

  url = 'http://localhost:8084/examen1-backend';

  constructor(private http: HttpClient) {}

  getCategorias(){
    return this.http.get<any[]>(`${this.url}/categoria/listar`);
  }


  insertarProducto(data:any){
    return this.http.post<any>(`${this.url}/producto/insertar`, data);
  }
}