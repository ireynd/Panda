import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';
import { RouterModule } from '@angular/router';
import { Producto } from '../../../../componentes/modelos/producto';
import { CartService } from '../../../../services/cart.service';


@Component({
  selector: 'app-productos-page',
  standalone: true,
  imports: [CommonModule, RouterModule, ],
  templateUrl: './productos-page.component.html',
  styleUrl: './productos-page.component.css'
})
export class ProductosPageComponent {
  @Input() producto!: Producto;

productos: Producto[] = [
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
    descripcion: 'Camiseta de algodón negra',
    precio: 14.99,
    imagen: 'CRcamiNeg1.png',
    enlaceAMZ: 'https://www.amazon.es/dp/B0F5QBWZM8',
  },
 
   {
    id: 3,
    nombre: 'Camiseta MINECRAFT',
    descripcion: 'Camiseta de algodón Modelo GAMER',
    precio: 19.99,
    imagen: 'camiseta_blanca_logo.png',
    enlaceWallapop: 'https://es.wallapop.com/item/minecraft-para-camisetas-gorras-mochilas-regalo-1119664683'
  },
 
   {  id: 4,
    nombre: 'Alfombrilla GAMER Blanca - CR URBAN-CASE',
    descripcion: 'Alfombrilla de ratón Modelo GAMER',
    precio: 10.99,
    imagen: 'alfomBlancaRatNegro.png'
  },
 
   {  id: 5,
    nombre: 'Alfombrilla GAMER Negra - CR URBAN-CASE',
    descripcion: 'Alfombrilla de ratón Modelo GAMER',
    precio: 10.99,
    imagen: 'alfomNrB@2x.png'
  },
    {  id: 6,
    nombre: 'Camiseta GAMER Blanca - MINECRAFT',
    descripcion: 'Camiseta de algodón Modelo GAMER',
    precio: 16.99,
    imagen: 'Mundo_Mine.png'
  },
     {  id: 7,
    nombre: 'Plantilla DTF - Personaliza tu ropa',
    descripcion: '12 logos de vinilo MINE para planchar',
    precio: 9.99,
    imagen: 'Portada (2).png',
    enlaceWallapop: 'https://es.wallapop.com/item/minecraft-para-personalizar-1119682151'
  },
     {  id: 8,
    nombre: 'Camiseta MINECRAFT + BOLSA',
    descripcion: 'Camiseta Niña modelo Mine con bolsa de regalo',
    precio: 10.99,
    imagen: 'Chica_camiseta_negra.png'
  },
     {  id: 9,
    nombre: 'Camiseta Negra - CR URBAN-CASE',
    descripcion: 'Camiseta algodón Logo Back',
    precio: 10.99,
    imagen: 'CamiNegraEspalda.png',
    enlaceAMZ: 'https://www.amazon.es/dp/B0F5QBWZM8',
  },
     {  id: 10,
    nombre: 'Gorra Minecraft',
    descripcion: 'Gorra gris Modelo GAMER',
    precio: 8.20,
    imagen: 'chica_gorra.png'
  },
     {  id: 11,
    nombre: 'Vinilo MINECRAFT',
    descripcion: 'Vinilo termoadhesivo para planchar',
    precio: 10.99,
    imagen: 'planchando.png',
    enlaceWallapop: 'https://es.wallapop.com/item/vinilo-textil-adhesivo-minecraft-para-planchar-1119195709'
  },
  {  id: 12,
    nombre: 'Camiseta larga - CR URBAN-CASE',
    descripcion: 'Camiseta blanca estilo holgado',
    precio: 14.99,
    imagen: 'ChicaCR2.png',
    enlaceAMZ: 'https://www.amazon.es/Camiseta-Nothing-Caperucita-Algod%C3%B3n-Entallada/dp/B0F545ZPWC/ref=sr_1_2?__mk_es_ES=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=20VDKH1H4KLRX&dib=eyJ2IjoiMSJ9.AWSTNxmJOgZb1rOYVT6PIDEib-OXHUGMRJKkrvYA28MgogLBwhyc5X0KXI7H0NGPR0239TI6ESPUvN87HIFh2y67xUMqiJ7fRIR5HCThZRpSKc4w7hRPEeoZNBqZz3thfBaZXzsHcsoPLSWZI8ka6nTrBcugUvTNphhPQlv1AY4wK7O-q_64ZR8Z6zjWfmghNfFgcy-ccn67_yipcZFmbjz8JltN4VBBnacwbdReFnLgKTA5twVqfcotIyJwpQ6i2t9UsJmDUhDd4BysHuKLkYrqKchiWl3lHNsLRVHdYlo.4_rfAv207-zNzfVxHGm01IeFioyvtIvp24Zp6ijx31U&dib_tag=se&keywords=Camiseta+Urban+Case+Nothing+to+Fear%2C+Dise%C3%B1o+Caperucita+y+Lobo%2C&qid=1749921025&sprefix=camiseta+urban+case+nothing+to+fear+dise%C3%B1o+caperucita+y+lobo+%2Caps%2C1828&sr=8-2'
  },

{  id: 13,
    nombre: 'TAZA NEGRA - CR URBAN-CASE',
    descripcion: 'Taza apta para lavavajillas y microondas',
    precio: 8.00,
    imagen: 'tazanegra.png'
  },
  {  id: 14,
    nombre: 'TAZA BLANCA - CR URBAN-CASE',
    descripcion: 'Taza apta para lavavajillas y microondas',
    precio: 8.00,
    imagen: 'tazablanca.png'
  },
  {  id: 15,
    nombre: 'Camiseta Niña - CR URBAN-CASE',
    descripcion: 'Camiseta blanca niña',
    precio: 12.99,
    imagen: 'ChicaCR3.png',
    enlaceAMZ: 'https://www.amazon.es/s?k=Camiseta+Urban+Case+Nothing+to+Fear%2C+Dise%C3%B1o+Caperucita+y+Lobo%2C&__mk_es_ES=%C3%85M%C3%85%C5%BD%C3%95%C3%91&crid=20VDKH1H4KLRX&sprefix=camiseta+urban+case+nothing+to+fear+dise%C3%B1o+caperucita+y+lobo+%2Caps%2C1828&ref=nb_sb_noss'
  },
  {  id: 16,
    nombre: 'Alfombrilla MINECRAFT',
    descripcion: 'Alfombrilla antideslizante para ratón de ordenador',
    precio: 11.75,
    imagen: 'alfombrilla_MineCraft.png'
  },
  {  id: 17,
    nombre: 'Toalla URBAN CASE Caperucita Roja',
    descripcion: 'Toalla de playa de microfibra',
    precio: 14.75,
    imagen: 'CaperucitaCR1.png'
  },
  {  id: 18,
     nombre: 'Toalla URBAN CASE El Lobo',
    descripcion: 'Toalla de playa de microfibra',
    precio: 14.75,
    imagen: 'Nosoyelmalo.png'
  },
  {  id: 19,
    nombre: 'Toalla URBAN CASE Peter Pank',
    descripcion: 'Toalla de playa de microfibra',
    precio: 14.75,
    imagen: 'PeterPank.png'
  },
];


  // agregarAlCarrito() {
  //   // Lógica para agregar al carrito (puede emitir evento o usar servicio)
  //   console.log('Añadido al carrito:', this.producto.nombre);
  // }

 constructor(private cartService: CartService) {}

  agregarProducto(producto: Producto) {
    this.cartService.agregarProducto(producto);
  }
}
