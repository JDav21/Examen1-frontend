import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { LibroService } from '../../services/producto';

@Component({
  selector: 'app-producto-form',
  standalone: false,
  templateUrl: './producto-form.html',
  styleUrl: './producto-form.css',
})
export class ProductoForm implements OnInit {

  formulario!: FormGroup;

  autores:any[] = [];
  editoriales:any[] = [];

  mensaje = '';

  constructor(
    private fb: FormBuilder,
    private productoService: ProductoService
  ) {}

  ngOnInit(): void {

    this.formulario = this.fb.group({
      nombre:['', Validators.required],
      precio:['', Validators.required],
      categoria:[[]]
    });

    this.cargarCategorias();
  }

  cargarCategorias(){
    this.productoService.getCategorias().subscribe(data=>{
      this.categoria = data;
    });
  }

  cambiarCategoria(event:any, id:number){

    let lista = this.formulario.value.categoria;

    if(event.target.checked){
      lista.push(id);
    }else{
      lista = lista.filter((x:number)=> x !== id);
    }

    this.formulario.patchValue({categoria: lista});
  }

  guardar() {

  if (this.formulario.invalid) {
    this.mensaje = "Complete todos los campos";
    return;
  }

  const data = {
    nombre: this.formulario.value.nombre,
    precio: this.formulario.value.precio,
    categoria: this.formulario.value.categoria
  };

  this.productoService.insertar(data).subscribe({
    next: (res:any) => {

      this.mensaje =
      `${res.mensaje} | Número: ${res.idLibro} | Título: ${res.titulo}`;

      this.formulario.reset();
    },

    error: err => {
      this.mensaje = "Error al insertar";
    }
  });
  }