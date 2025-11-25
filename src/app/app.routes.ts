import { Routes } from '@angular/router';
import { HomeComponent } from './componentes/Home/home/home.component';
import { ProductoComponent } from './componentes/productos/producto/producto.component';
import { AppComponent } from './app.component';
import { QuienessomosComponent } from './componentes/pages/quienessomos/quienessomos.component';
import { MarcasComponent } from './componentes/pages/marcas/marcas.component';
import { MinijuegoComponent } from './componentes/pages/minijuego/minijuego/minijuego.component';
import { LoginComponent } from './componentes/pages/login/login/login.component';
import { RegistroComponent } from './componentes/pages/registro/registro/registro.component';
import { ProductoIDComponent } from './componentes/pages/productoID/producto-id/producto-id.component';
import { CarritoComponent } from './componentes/pages/carrito/carrito.component';
import { ProductosPageComponent } from './componentes/pages/productosPage/productos-page/productos-page.component';

export const routes: Routes = [ 

   

    { path: "quienessomos", component: QuienessomosComponent},
    { path: "marcas", component: MarcasComponent},
    { path: "productos", component: ProductosPageComponent}, 
    { path: "home", component: HomeComponent},

    { path: "minijuego", component: MinijuegoComponent},
    { path: "juego", component: MinijuegoComponent},
    { path: "jugar", component: MinijuegoComponent},

    { path: 'carrito', component: CarritoComponent},
    
    { path: 'producto/:id', component: ProductoIDComponent},
    { path: "login", component: LoginComponent},
    { path: 'registro', component: RegistroComponent},
    
    { path: "", redirectTo: "home", pathMatch: "full" },
    { path: "**", redirectTo: "home" },
    // ojo CAMBIAR LAS QUE FALTAN

];






