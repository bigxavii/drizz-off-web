// Historial de compras del usuario (se guarda en localStorage)

export interface DatosEnvio {
  nombre: string
  telefono: string
  direccion: string
  ciudad: string
  codigoPostal: string
}

// Una línea del pedido
export interface ItemPedido {
  nombre: string
  talla: string
  color: string
  cantidad: number
  precio: number
}

// Compra de la tienda
export interface Pedido {
  id: number
  folio: string
  correo: string        // de quién es el pedido
  fecha: string         // AAAA-MM-DD
  items: ItemPedido[]
  envio: number
  total: number
  metodoPago: string
  datosEnvio: DatosEnvio
}

// Boletos de un evento. Al reservar, el usuario queda registrado como asistente.
export interface Reserva {
  id: number
  folio: string
  correo: string
  eventoId: number
  nombreEvento: string
  fechaEvento: string
  cantidad: number
  total: number
}
