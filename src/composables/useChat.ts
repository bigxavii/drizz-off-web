import { ref } from 'vue'
import type { ChatMessage } from '../interfaces/chat-message.interface'
import { useAyuda } from './useAyuda'
import { useProductos } from './useProductos'
import { useEventos } from './useEventos'
import { sleep } from '../helpers/sleep'
import { formatearPrecio } from '../helpers/formato'
import { formatearFecha, hoyISO } from '../helpers/fechas'

const messages = ref<ChatMessage[]>([
  { id: 1, itsMine: false, message: '¡Hola! Pregúntame sobre tallas, envíos, pagos, productos o eventos.' },
])
const escribiendo = ref(false)

export const useChat = () => {
  const { preguntas } = useAyuda()
  const { productos } = useProductos()
  const { eventos } = useEventos()

  const buscarRespuesta = (texto: string): string => {
    const t = texto.toLowerCase()

    const producto = productos.value.find(p => t.includes(p.nombre.toLowerCase()))
    if (producto) {
      return `${producto.nombre} cuesta ${formatearPrecio(producto.precio)}. Tallas: ${producto.tallas.join(', ')}. `
        + (producto.disponible ? 'Está disponible.' : 'Por ahora está agotada.')
    }

    if (t.includes('evento') && !t.includes('reserv')) {
      const lista = eventos.value
        .filter(e => e.fechaFin >= hoyISO())
        .slice(0, 3)
        .map(e => `• ${e.nombre} (${formatearFecha(e.fechaInicio)})`)
      return 'Estos son los próximos eventos:\n' + lista.join('\n')
    }

    const pregunta = preguntas.value.find(p => p.palabrasClave.some(clave => t.includes(clave)))
    if (pregunta) return pregunta.respuesta

    return 'No entendí tu pregunta. Puedes preguntarme por pedidos, tallas, envíos, pagos, productos o eventos.'
  }

  const onMessage = async (text: string) => {
    if (text.trim().length === 0) return
    messages.value.push({ id: Date.now(), itsMine: true, message: text })

    escribiendo.value = true
    await sleep(1)
    messages.value.push({ id: Date.now(), itsMine: false, message: buscarRespuesta(text) })
    escribiendo.value = false
  }

  return { messages, escribiendo, onMessage }
}
