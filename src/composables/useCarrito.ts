import { ref, computed } from 'vue'
import type { Producto, ItemCarrito } from '../interfaces/producto.interface'

const carrito = ref<ItemCarrito[]>([])
const mostrarCarrito = ref(false)

export const useCarrito = () => {
  const toggleCarrito = () => { mostrarCarrito.value = !mostrarCarrito.value }

  const agregarAlCarrito = (producto: Producto, talla: string, color: string, cantidad: number) => {
    const idUnico = `${producto.id}-${talla}-${color}`
    const existente = carrito.value.find(item => item.idUnico === idUnico)

    if (existente) {
      existente.cantidad += cantidad
    } else {
      carrito.value.push({
        idUnico,
        nombre: producto.nombre,
        precio: producto.precio,
        imagen: producto.imagenes[0] ?? '',
        talla,
        color,
        cantidad,
      })
    }
    mostrarCarrito.value = true
  }

  const eliminarDelCarrito = (idUnico: string) => {
    carrito.value = carrito.value.filter(item => item.idUnico !== idUnico)
  }

  const cambiarCantidad = (idUnico: string, delta: number) => {
    const item = carrito.value.find(i => i.idUnico === idUnico)
    if (!item) return
    item.cantidad += delta
    if (item.cantidad <= 0) eliminarDelCarrito(idUnico)
  }

  const vaciarCarrito = () => { carrito.value = [] }

  const totalArticulos = computed(() => carrito.value.reduce((total, item) => total + item.cantidad, 0))
  const subtotal = computed(() => carrito.value.reduce((total, item) => total + item.precio * item.cantidad, 0))

  return {
    carrito, mostrarCarrito, toggleCarrito,
    agregarAlCarrito, eliminarDelCarrito, cambiarCantidad, vaciarCarrito,
    totalArticulos, subtotal,
  }
}
