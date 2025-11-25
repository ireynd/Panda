import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { NgModel } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';


@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterModule],
  providers: [NgModel],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})


export class LoginComponent {
  usuario = '';
  contrasena = '';

  constructor(private router: Router) {}

  login() {
    // Aquí iría llamada a API o verificación
    if (this.usuario === 'admin'|| this.usuario === 'irene' && this.contrasena === '1234') {
      localStorage.setItem('usuario', this.usuario);
      this.router.navigate(['/']);
    } else {
      alert('Datos incorrectos');
    }
  }
}
