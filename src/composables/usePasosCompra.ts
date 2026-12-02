import { ref } from 'vue'
import type { PasoCompra } from '../interfaces/paso-compra.interface'

const pasos = ref<PasoCompra[]>([])

export const usePasosCompra = () => {
  const cargarPasos = async () => {
    const resp = await fetch('/data/pasos-compra.json')
    pasos.value = (await resp.json()) as PasoCompra[]
  }

  if (pasos.value.length === 0) cargarPasos()

  return { pasos }
}
