import { ref } from 'vue'
import type { PublicacionInsta } from '../interfaces/publicacion-insta.interface'

const publicaciones = ref<PublicacionInsta[]>([])

export const usePublicaciones = () => {
  const cargarPublicaciones = async () => {
    const resp = await fetch('/data/publicaciones.json')
    publicaciones.value = (await resp.json()) as PublicacionInsta[]
  }

  if (publicaciones.value.length === 0) cargarPublicaciones()

  return { publicaciones }
}
