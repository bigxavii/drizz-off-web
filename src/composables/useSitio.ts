import { ref } from 'vue'
import type { Sitio } from '../interfaces/sitio.interface'

const sitio = ref<Sitio | null>(null)

export const useSitio = () => {
  const cargarSitio = async () => {
    const resp = await fetch('/data/sitio.json')
    sitio.value = (await resp.json()) as Sitio
  }

  if (sitio.value === null) cargarSitio()

  return { sitio }
}
