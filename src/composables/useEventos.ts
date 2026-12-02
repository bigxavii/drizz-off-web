import { ref, computed } from 'vue'
import type { Evento, TipoEvento, TipoEventoInfo } from '../interfaces/evento.interface'
import { leerGuardado, guardar } from '../helpers/storage'


const eventosJson = ref<Evento[]>([])
const tiposEvento = ref<TipoEventoInfo[]>([])

const eventosAdmin = ref<Evento[]>(leerGuardado<Evento[]>('drizzoff-eventos-admin', []))

export const useEventos = () => {
  const cargarEventos = async () => {
    const respEventos = await fetch('/data/eventos.json')
    eventosJson.value = (await respEventos.json()) as Evento[]

    const respTipos = await fetch('/data/tipos-evento.json')
    tiposEvento.value = (await respTipos.json()) as TipoEventoInfo[]
  }

  if (eventosJson.value.length === 0) cargarEventos()

  const eventos = computed(() =>
    [...eventosJson.value, ...eventosAdmin.value].sort((a, b) => a.fechaInicio < b.fechaInicio ? -1 : 1)
  )

  const infoTipo = (tipo: TipoEvento): TipoEventoInfo => {
    const encontrado = tiposEvento.value.find(t => t.nombre === tipo)
    return encontrado ? encontrado : { nombre: tipo, icono: '📌', color: '#666666' }
  }

  const agregarEvento = (evento: Evento) => {
    eventosAdmin.value.push(evento)
    guardar('drizzoff-eventos-admin', eventosAdmin.value)
  }

  const eliminarEvento = (id: number) => {
    eventosAdmin.value = eventosAdmin.value.filter(e => e.id !== id)
    guardar('drizzoff-eventos-admin', eventosAdmin.value)
  }

  return { eventos, eventosAdmin, tiposEvento, infoTipo, agregarEvento, eliminarEvento }
}
