export interface Producto {
  id: number;
  nombre: string;
  descripcion: string;
  precio: number;
  imagen: string;
  enlaceAMZ?: string;
  enlaceWallapop?: string;
  cantidad?: number;
}
