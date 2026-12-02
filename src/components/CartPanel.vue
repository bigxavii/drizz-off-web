<script setup lang="ts">
import { useRouter } from 'vue-router'
import { useCarrito } from '../composables/useCarrito'
import { formatearPrecio } from '../helpers/formato'

// Este panel solo aparece si hay sesión
const router = useRouter()
const {
  carrito, mostrarCarrito, toggleCarrito,
  eliminarDelCarrito, cambiarCantidad, vaciarCarrito,
  totalArticulos, subtotal,
} = useCarrito()

const irAPagar = () => {
  toggleCarrito()
  router.push('/checkout')
}
</script>

<template>
  <div v-if="mostrarCarrito" class="overlay-carrito">
    <div class="fondo-oscuro" @click="toggleCarrito"></div>
    <aside class="panel-carrito" aria-label="Bolsa de compras">
      <div class="cabecera">
        <h3>TU BOLSA ({{ totalArticulos }})</h3>
        <button class="btn-icono" aria-label="Cerrar la bolsa" @click="toggleCarrito">✕</button>
      </div>

      <div class="cuerpo">
        <p v-if="carrito.length === 0" class="vacio">Tu bolsa está vacía.</p>

        <div v-for="item in carrito" :key="item.idUnico" class="item">
          <img :src="item.imagen" :alt="item.nombre" />
          <div class="detalles">
            <h5>{{ item.nombre }}</h5>
            <p>Talla {{ item.talla }} | {{ item.color }}</p>
            <p>{{ formatearPrecio(item.precio) }} c/u</p>
            <div class="cantidad">
              <button class="btn-icono" aria-label="Quitar uno" @click="cambiarCantidad(item.idUnico, -1)">−</button>
              <span>{{ item.cantidad }}</span>
              <button class="btn-icono" aria-label="Agregar uno" @click="cambiarCantidad(item.idUnico, 1)">+</button>
            </div>
          </div>
          <button class="btn-icono" aria-label="Eliminar de la bolsa" @click="eliminarDelCarrito(item.idUnico)">✕</button>
        </div>

        <button v-if="carrito.length > 0" class="btn-peligro btn-sm" @click="vaciarCarrito">Vaciar bolsa</button>
      </div>

      <div class="pie">
        <div class="total"><span>SUBTOTAL:</span><span>{{ formatearPrecio(subtotal) }}</span></div>
        <button class="btn-primario btn-bloque" :disabled="carrito.length === 0" @click="irAPagar">Ir a pagar</button>
      </div>
    </aside>
  </div>
</template>

<style scoped>
.overlay-carrito { position: fixed; inset: 0; z-index: 3000; display: flex; justify-content: flex-end; }
.fondo-oscuro { position: absolute; inset: 0; background-color: rgba(0,0,0,0.7); }
.panel-carrito { position: relative; width: 100%; max-width: 400px; height: 100%; background-color: var(--negro); border-left: 1px solid #333; display: flex; flex-direction: column; }
.cabecera { display: flex; justify-content: space-between; align-items: center; padding: 20px; border-bottom: 1px solid #222; }
.cabecera h3 { font-family: var(--fuente-titulos); margin: 0; }
.cuerpo { flex: 1; overflow-y: auto; padding: 20px; }
.item { display: flex; align-items: flex-start; gap: 12px; margin-bottom: 16px; background-color: var(--gris-fondo); padding: 10px; border: 1px solid #222; }
.item img { width: 60px; height: 80px; object-fit: cover; }
.detalles { flex: 1; }
.detalles h5 { margin: 0 0 4px; font-size: 0.9rem; }
.detalles p { margin: 0 0 4px; color: #999; font-size: 0.82rem; }
.cantidad { display: flex; align-items: center; gap: 10px; margin-top: 6px; }
.cantidad .btn-icono { width: 28px; height: 28px; }
.pie { padding: 20px; border-top: 1px solid #222; background-color: var(--gris-fondo); }
.total { display: flex; justify-content: space-between; font-size: 1.1rem; font-weight: bold; margin-bottom: 16px; }
</style>
