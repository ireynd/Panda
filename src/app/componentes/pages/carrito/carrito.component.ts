
// carrito.component.ts
import { Component, OnInit } from '@angular/core';
import { CartService } from '../../../services/cart.service'
import { CommonModule } from '@angular/common';
import { ProductoComponent } from '../../productos/producto/producto.component';
import { RouterModule } from '@angular/router';
import { ProductosPageComponent } from '../productosPage/productos-page/productos-page.component';
import { Producto } from '../../modelos/producto';


@Component({
  selector: 'app-carrito',
  imports: [CommonModule, RouterModule],
  providers: [ProductoComponent, ProductosPageComponent],
  templateUrl: './carrito.component.html',
  styleUrls: ['./carrito.component.css']
})
export class CarritoComponent implements OnInit {
  productos: Producto[] = [];
  total = 0;
  descuento = 0;
  totalConDescuento = 0;
  puntos = 0;

  constructor(private cartService: CartService) {}

  ngOnInit(): void {
    this.actualizarCarrito();
  }

  actualizarCarrito() {
    this.productos = this.cartService.obtenerCarrito();
    this.total = this.cartService.getTotal();
    this.descuento = this.cartService.getDescuento();
    this.totalConDescuento = this.cartService.getTotalConDescuento();
    this.puntos = this.cartService.getPuntos();

  }

  eliminarProducto(id: number) {
    this.cartService.eliminarProducto(id);
    this.actualizarCarrito();
  }

  vaciarCarrito() {
    this.cartService.vaciarCarrito();
    this.actualizarCarrito();
  }
  

}
