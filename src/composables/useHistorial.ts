import { ref } from 'vue'
import type { Pedido, Reserva } from '../interfaces/pedido.interface'
import { leerGuardado, guardar } from '../helpers/storage'

const pedidos = ref<Pedido[]>(leerGuardado<Pedido[]>('drizzoff-pedidos', []))
const reservas = ref<Reserva[]>(leerGuardado<Reserva[]>('drizzoff-reservas', []))

export const useHistorial = () => {
  const registrarPedido = (pedido: Pedido) => {
    pedidos.value.push(pedido)
    guardar('drizzoff-pedidos', pedidos.value)
  }
  const pedidosDe = (correo: string) => pedidos.value.filter(p => p.correo === correo)

  const registrarReserva = (reserva: Reserva) => {
    reservas.value.push(reserva)
    guardar('drizzoff-reservas', reservas.value)
  }
  const reservasDe = (correo: string) => reservas.value.filter(r => r.correo === correo)

  const yaAsiste = (correo: string, eventoId: number) =>
    reservas.value.some(r => r.correo === correo && r.eventoId === eventoId)

  return { registrarPedido, pedidosDe, registrarReserva, reservasDe, yaAsiste }
}
