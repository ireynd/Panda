import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http";
import { Observable } from "rxjs";

@Injectable ({
    providedIn: 'root'
})

export class DatosService {

    userLogged:boolean =  false; 


    constructor(private http: HttpClient) {}

login(username: string, password: string): Observable<any>{
    const params = new HttpParams().set('username', username).set('password', password);
    return this.http.get('http://localhost:8082/Servlet/login', {params});
}

getMensaje(): Observable<any> {
    return this.http.get('http://localhost:8082/Servlet/login');
}

getToken(username: string, password: string, cups: string, distributorCode: string ):  Observable<any>{
    const params = new HttpParams().set('username', username).set('password', password).set('cups', cups).set('distributorCode',distributorCode);
    return this.http.get('http://localhost:8082/Servlet/datos', {params});

}


registrarUsuario(username:string, password:string): Observable<any>{
    const body = new HttpParams().set('username', username).set('password', password);
    return this.http.post('http://localhost:8082/Servlet/registro', body)
}

obtenerTexto(): Observable<any> {
    return this.http.get('http://localhost:8082/Servlet/recursos?tipo=texto', { responseType: 'text' });
  }
  
  obtenerLista(): Observable<string> {
    return this.http.get('http://localhost:8082/Servlet/recursos?tipo=lista', { responseType: 'text' });
  }
  
  obtenerImagenURL(): Observable<string> {
    return this.http.get('http://localhost:8082/Servlet/recursos?tipo=imagen', { responseType: 'text' });
  }
  

  
  obtenerImagenURL2(): Observable<string> {
    return this.http.get('http://localhost:8082/Servlet/recursos?tipo=imagen2', { responseType: 'text' });
  }
}