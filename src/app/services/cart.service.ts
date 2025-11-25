// cart.service.ts
import { Injectable } from '@angular/core';
import { Producto } from '../componentes/modelos/producto';


@Injectable({ providedIn: 'root' })

export class CartService {
  
  private carrito: Producto[] = [];
  private puntos: number = 0;

 constructor() {
    const puntosGuardados = localStorage.getItem('puntos');
    if (puntosGuardados) {
      this.puntos = parseInt(puntosGuardados, 10);
    }
  }


  agregarProducto(producto: Producto, puntos: number = 0) {
    const item = this.carrito.find(p => p.id === producto.id);
    if (item) {
      item.cantidad = (item.cantidad ??1) +1;
      // item.cantidad += producto.cantidad;
    } else {
      this.carrito.push({ ...producto, cantidad: 1 });
    }
     this.puntos += puntos;
     localStorage.setItem('puntos', this.puntos.toString());

 }

  

  eliminarProducto(id: number) {
    this.carrito = this.carrito.filter(p => p.id !== id);
  }

  obtenerCarrito(): Producto[] {
    return this.carrito;
  }

  getTotal(): number {
    return this.carrito.reduce((acc, item) => acc + item.precio * (item.cantidad ?? 1), 0);
  }

  getPuntos(): number {
    const puntos = localStorage.getItem('puntos');
    return puntos ? parseInt(puntos, 10) : 0;
  }
  //   getPuntos(): number {
  //   return this.puntos;
  // }

  getDescuento(): number {
    const puntos = this.getPuntos();
    const descuento = puntos * 0.1; // 1 punto = 0.10€
    return Math.min(descuento, this.getTotal());
  }

  getTotalConDescuento(): number {
    return this.getTotal() - this.getDescuento();
  }

  vaciarCarrito() {
    this.carrito = [];
    this.puntos = 0;
    localStorage.removeItem('puntos');
  }
} 