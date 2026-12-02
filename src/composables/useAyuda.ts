import { ref } from 'vue'
import type { PreguntaAyuda } from '../interfaces/pregunta-ayuda.interface'

const preguntas = ref<PreguntaAyuda[]>([])

export const useAyuda = () => {
  const cargarPreguntas = async () => {
    const resp = await fetch('/data/ayuda.json')
    preguntas.value = (await resp.json()) as PreguntaAyuda[]
  }

  if (preguntas.value.length === 0) cargarPreguntas()

  return { preguntas }
}
