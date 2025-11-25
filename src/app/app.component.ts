import { Component } from '@angular/core';
import { RouterModule, RouterOutlet } from '@angular/router';
import { HeaderComponent } from "./componentes/header/header/header.component";
import { FooterComponent } from './componentes/footer/footer/footer.component';
import { HomeComponent } from './componentes/Home/home/home.component';
import { ProductoComponent } from './componentes/productos/producto/producto.component';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, 
    HeaderComponent, 
    FooterComponent,
    RouterModule,
    CommonModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'Panda';
}
