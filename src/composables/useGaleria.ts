import { ref } from 'vue'
import type { FotoGaleria } from '../interfaces/foto-galeria.interface'

const fotos = ref<FotoGaleria[]>([])

export const useGaleria = () => {
  const cargarFotos = async () => {
    const resp = await fetch('/data/galeria.json')
    fotos.value = (await resp.json()) as FotoGaleria[]
  }

  if (fotos.value.length === 0) cargarFotos()

  return { fotos }
}
