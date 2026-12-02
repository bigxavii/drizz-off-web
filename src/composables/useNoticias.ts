import { ref } from 'vue'
import type { Noticia } from '../interfaces/noticia.interface'

const noticias = ref<Noticia[]>([])

export const useNoticias = () => {
  const cargarNoticias = async () => {
    const resp = await fetch('/data/noticias.json')
    noticias.value = (await resp.json()) as Noticia[]
  }

  if (noticias.value.length === 0) cargarNoticias()

  return { noticias }
}
