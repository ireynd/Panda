
import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { Route, RouterModule } from '@angular/router';

@Component({
  selector: 'app-producto',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './producto.component.html',
  styleUrls: ['./producto.component.css']
})
export class ProductoComponent {
  @Input() producto: any;

productos = [
  {
    id: 1,
    nombre: 'Camiseta Blanca Caperucita URBAN-CASE',
    descripcion: 'Camiseta de algodón color blanco',
    precio: 14.99,
    imagen: 'CRchica2.png',
    enlaceAMZ: 'https://www.amazon.es/dp/B0F4Q113ZK?ref=myi_il_dp'
  },
 
 {
    id: 2,
    nombre: 'Camiseta Negra Caperucita URBAN-CASE',
    descripcion: 'Camiseta de algodón Modelo GAMER',
    precio: 14.99,
    imagen: 'CRcamiNeg1.png',
    enlaceAMZ: 'https://www.amazon.es/dp/B0F5QBWZM8',
  },
 
   {
    nombre: 'Camiseta MINECRAFT',
    descripcion: 'Camiseta de algodón Modelo GAMER',
    precio: 19.99,
    imagen: 'camiseta_blanca_logo.png',
    enlaceWallapop: 'https://es.wallapop.com/item/minecraft-para-camisetas-gorras-mochilas-regalo-1119664683'

  },
 
   {
    nombre: 'Alfombrilla GAMER Blanca - CR URBAN-CASE',
    descripcion: 'Alfombrilla de ratón Modelo GAMER',
    precio: 10.99,
    imagen: 'alfomBlancaRatNegro.png'
  },
 
   {
    nombre: 'Alfombrilla GAMER Negra - CR URBAN-CASE',
    descripcion: 'Alfombrilla de ratón Modelo GAMER',
    precio: 10.99,
    imagen: 'alfomNrB@2x.png'
  },
 


];


  agregarAlCarrito() {
    // Lógica para agregar al carrito (puede emitir evento o usar servicio)
    console.log('Añadido al carrito:', this.producto.nombre);
  }

  comprarEnAMZ() {
    
  }
}
