import { ref } from 'vue'
import type { Categoria } from '../interfaces/producto.interface'

const categorias = ref<Categoria[]>([])

export const useCategorias = () => {
  const cargarCategorias = async () => {
    const resp = await fetch('/data/categorias.json')
    categorias.value = (await resp.json()) as Categoria[]
  }

  if (categorias.value.length === 0) cargarCategorias()

  return { categorias }
}
