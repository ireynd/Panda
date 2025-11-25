import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HomeComponent } from './componentes/Home/home/home.component';
import { ProductoComponent } from './componentes/productos/producto/producto.component';
import { AppComponent } from './app.component';
import { QuienessomosComponent } from './componentes/pages/quienessomos/quienessomos.component';
import { MarcasComponent } from './componentes/pages/marcas/marcas.component';
import { MinijuegoComponent } from './componentes/pages/minijuego/minijuego/minijuego.component';
import { ProductoIDComponent } from './componentes/pages/productoID/producto-id/producto-id.component';
import { LoginComponent } from './componentes/pages/login/login/login.component';
import { RegistroComponent } from './componentes/pages/registro/registro/registro.component';
import { CarritoComponent } from './componentes/pages/carrito/carrito.component';

 const routes: Routes = [ 

    { path: "quienessomos", component: QuienessomosComponent},
    { path: "marcas", component: MarcasComponent},
    { path: "productos", component: ProductoComponent}, 
    { path: "login", component: LoginComponent},
    { path: "home", component: AppComponent},

    { path: "minijuego", component: MinijuegoComponent},
    { path: "juego", component: MinijuegoComponent},
    { path: "jugar", component: MinijuegoComponent},

    { path: 'carrito', component: CarritoComponent},
    { path: 'producto/:id', component: ProductoIDComponent},
    { path: 'registro', component: RegistroComponent},

    { path: "", redirectTo: "home", pathMatch: "full" },
    { path: "**", redirectTo: "home" },

    // ojo CAMBIAR LAS QUE FALTAN

];


@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
