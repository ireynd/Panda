import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../../../../services/cart.service';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-producto-id',
  imports: [CommonModule, RouterModule],
  templateUrl: './producto-id.component.html',
  styleUrl: './producto-id.component.css'
})

export class ProductoIDComponent implements OnInit {
  producto: any = {};
  puntos = 0;

  constructor(private route: ActivatedRoute, private cart: CartService) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    // Cargar producto por ID, desde servicio o array
    this.producto = ''/* tu lógica */;
    this.puntos = +localStorage.getItem('puntos')!;
  }

  anadirAlCarrito() {
    this.cart.agregarProducto(this.producto);
    // , this.puntos
  }

  iraAMZ() {
    
  }
}
