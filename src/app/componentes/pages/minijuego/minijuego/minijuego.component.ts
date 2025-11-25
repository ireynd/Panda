// import { Component } from '@angular/core';Component,
import { NgStyle } from '@angular/common';
import {  ViewChild, ElementRef, AfterViewInit } from '@angular/core';
import { Route, RouterModule } from '@angular/router';

// @Component({
//   selector: 'app-minijuego',
//   providers: [NgStyle],
//   templateUrl: './minijuego.component.html',
//   styleUrls: ['./minijuego.component.css']
// })
// export class MinijuegoComponent implements AfterViewInit {
  


//   logo = new Image();
//   @ViewChild('gameCanvas') canvasRef!: ElementRef<HTMLCanvasElement>;
//   puntuacion = 0;
//   private ctx!: CanvasRenderingContext2D;
//   private bola = { x: 50, y: 240, r: 20, vy: 0, salto: false };
//   private gravedad = 1;
//   private obstaculo = { x: 800, width: 30, height: 50 };
//   private intervalo: any;

//   ngAfterViewInit() {
//     this.ctx = this.canvasRef.nativeElement.getContext('2d')!;
//     this.initControles();
//     this.intervalo = setInterval(() => this.updateGame(), 1000 / 60);
//     this.logo.src = '/LOGO PANDA.png';

// this.logo.onload = () => {
//   this.loop();
// };

//   }
//   loop() {
//   // lógica del juego, por ejemplo
//   this.update();
//   this.draw();
//   requestAnimationFrame(() => this.loop());
// }


//   initControles() {
//     window.addEventListener('keydown', (e) => {
//       if (e.code === 'Space' && !this.bola.salto) {
//         this.bola.vy = -15;
//         this.bola.salto = true;
//       }
//     });
//   }

//   updateGame() {
//     this.ctx.clearRect(0, 0, 800, 300);
//     this.drawBackground();
//     this.moverBola();
//     this.moverObstaculo();
//     this.detectarColision();
//     this.drawBola();
//     this.drawObstaculo();
//     this.puntuacion++;
//   }

//   drawBackground() {
//     this.ctx.fillStyle = '#5a3e1b'; // marrón tierra
//     this.ctx.fillRect(0, 260, 800, 40);
//   }

//   moverBola() {
//     this.bola.y += this.bola.vy;
//     this.bola.vy += this.gravedad;
//     if (this.bola.y >= 240) {
//       this.bola.y = 240;
//       this.bola.salto = false;
//     }
//   }
// drawBola() {
//   if (this.logo.complete) {
//     this.ctx.drawImage(this.logo, this.bola.x - this.bola.r, this.bola.y - this.bola.r, this.bola.r * 2, this.bola.r * 2);
//   }
// }

//   moverObstaculo() {
//     this.obstaculo.x -= 3;
//     if (this.obstaculo.x < -this.obstaculo.width) {
//       this.obstaculo.x = 800 + Math.random() * 300;
//     }
//   }

//   drawObstaculo() {
//     this.ctx.fillStyle = '#3b2f2f';
//     this.ctx.fillRect(this.obstaculo.x, 210, this.obstaculo.width, this.obstaculo.height);
//   }

//   detectarColision() {
//     const distanciaX = this.obstaculo.x - this.bola.x;
//     if (
//       distanciaX < this.bola.r &&
//       distanciaX > -this.obstaculo.width &&
//       this.bola.y + this.bola.r > 210
//     ) {
//       clearInterval(this.intervalo);
//       localStorage.setItem('puntosDescuento', String(this.puntuacion));
//       alert(`¡Has conseguido ${this.puntuacion} puntos!`);
//     }
//   }
// localStorage.setItem('puntos', this.puntos.toString());


// }

// -------------


// minijuego.component.ts
import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-minijuego',
  imports:[RouterModule],
  providers: [NgStyle],
  templateUrl: './minijuego.component.html',
  styleUrls: ['./minijuego.component.css']
})
export class MinijuegoComponent implements OnInit {
  puntos = 0;
  tiempo = 10; // en segundos
  intervalo: any;
  juegoActivo = false;

  ngOnInit(): void {}

  iniciarJuego() {
    this.puntos = 0;
    this.tiempo = 10;
    this.juegoActivo = true;

    this.intervalo = setInterval(() => {
      this.tiempo--;
      if (this.tiempo === 0) {
        clearInterval(this.intervalo);
        this.finalizarJuego();
      }
    }, 1000);
  }

  clickLogo() {
    if (this.juegoActivo) {
      this.puntos++;
    }
  }

  finalizarJuego() {
    this.juegoActivo = false;
    const puntosPrevios = parseInt(localStorage.getItem('puntos') || '0', 10);
    localStorage.setItem('puntos', (puntosPrevios + this.puntos).toString());
    alert(`¡Juego terminado! Has ganado ${this.puntos} puntos.`);
  }
}
