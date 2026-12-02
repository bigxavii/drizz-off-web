import { ref, computed } from 'vue'
import type { Producto } from '../interfaces/producto.interface'

const productos = ref<Producto[]>([])

export const useProductos = () => {
  const cargarProductos = async () => {
    const resp = await fetch('/data/productos.json')
    productos.value = (await resp.json()) as Producto[]
  }

  if (productos.value.length === 0) cargarProductos()

  const destacados = computed(() => productos.value.filter(p => p.destacado))
  const nuevos = computed(() => productos.value.filter(p => p.nuevo))

  return { productos, destacados, nuevos }
}
