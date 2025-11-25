import { Component, ElementRef, ViewChild } from '@angular/core';
import { ProductoComponent } from '../../productos/producto/producto.component';
import { RouterModule } from '@angular/router';
import { NgStyle } from '@angular/common';

@Component({
  selector: 'app-home',
  imports: [ProductoComponent, RouterModule, NgStyle],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  posicion = { top: 110, left: 710 };
enMovimiento = false;
 @ViewChild('contenedor') contenedorRef!: ElementRef;

  ngAfterViewInit() {
    this.resetearBoton(); // Centrar al inicio
  }

moverBoton() {
  if (this.enMovimiento) return; // evita repetir el ciclo
  this.enMovimiento = true;
  // Reproducir sonido
  const audio = new Audio('/silbido.mp3');
  audio.load();
  audio.play().catch(e => console.log('No se pudo reproducir el audio', e));

  const contenedor = document.querySelector('.zona-boton') as HTMLElement;
  const ancho = contenedor.offsetWidth;
  const alto = contenedor.offsetHeight;

  let movimientos = 0;
  const intervalo = setInterval(() => {
    const nuevoTop = Math.random() * (alto - 40);   // evita salirse del div
    const nuevoLeft = Math.random() * (ancho - 100);
    this.posicion = { top: nuevoTop, left: nuevoLeft };

    movimientos++;
    if (movimientos >= 5) {
      clearInterval(intervalo);
      setTimeout(() => {
        this.posicion = {top: 110, left: 710 };
        this.enMovimiento = false;
      }, 1000); // vuelve al sitio tras 1s
    }
  }, 1000); // cada 1 segundo
}
playSound() {
  const audio = new Audio();
  audio.src = '/Panda/public/silbido.mp3';
  audio.load();
  audio.play();
}


  resetearBoton() {
    const contenedor = this.contenedorRef.nativeElement as HTMLElement;
    const ancho = contenedor.offsetWidth;
    const alto = contenedor.offsetHeight;

    // Centrado horizontal y abajo
    this.posicion = {
      top: alto - 50,
      left: (ancho / 2) - 50 // botón ~100px de ancho
    };
  }

}
