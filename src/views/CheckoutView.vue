<script setup lang="ts">
import { ref, reactive, computed } from 'vue'
import { useCarrito } from '../composables/useCarrito'
import { useSesion } from '../composables/useSesion'
import { useHistorial } from '../composables/useHistorial'
import { useSitio } from '../composables/useSitio'
import type { DatosEnvio, Pedido } from '../interfaces/pedido.interface'
import { formatearPrecio, generarFolio } from '../helpers/formato'
import { hoyISO } from '../helpers/fechas'

const { carrito, subtotal, vaciarCarrito } = useCarrito()
const { usuarioActual } = useSesion()
const { registrarPedido } = useHistorial()
const { sitio } = useSitio()

const envio = computed(() => {
  if (!sitio.value) return 0
  return subtotal.value >= sitio.value.tienda.envioGratisDesde ? 0 : sitio.value.tienda.costoEnvio
})
const total = computed(() => subtotal.value + envio.value)

// Datos del formulario
const datos = reactive<DatosEnvio>({
  nombre: usuarioActual.value ? usuarioActual.value.nombre : '',
  telefono: '',
  direccion: '',
  ciudad: '',
  codigoPostal: '',
})
const metodoPago = ref('Tarjeta')
const error = ref('')

const pedidoConfirmado = ref<Pedido | null>(null)

const confirmarPedido = () => {
  if (!datos.nombre || !datos.direccion || !datos.ciudad) {
    error.value = 'Llena todos los datos de envío.'
    return
  }
  if (datos.telefono.length !== 10) {
    error.value = 'El teléfono debe tener 10 dígitos.'
    return
  }
  if (datos.codigoPostal.length !== 5) {
    error.value = 'El código postal debe tener 5 dígitos.'
    return
  }
  if (!usuarioActual.value) return
  error.value = ''

  const pedido: Pedido = {
    id: Date.now(),
    folio: generarFolio('PED'),
    correo: usuarioActual.value.correo,
    fecha: hoyISO(),
    items: carrito.value.map(i => ({ nombre: i.nombre, talla: i.talla, color: i.color, cantidad: i.cantidad, precio: i.precio })),
    envio: envio.value,
    total: total.value,
    metodoPago: metodoPago.value,
    datosEnvio: { ...datos },
  }
  registrarPedido(pedido)
  vaciarCarrito()
  pedidoConfirmado.value = pedido
}
</script>

<template>
  <section class="seccion">
    <!-- Pantalla de confirmación -->
    <div v-if="pedidoConfirmado" class="caja">
      <h1 class="titulo-seccion">¡PEDIDO CONFIRMADO!</h1>
      <p>Folio: <strong>{{ pedidoConfirmado.folio }}</strong></p>
      <p>Envío a: {{ pedidoConfirmado.datosEnvio.direccion }}, {{ pedidoConfirmado.datosEnvio.ciudad }}</p>
      <p>Pago: {{ pedidoConfirmado.metodoPago }}</p>
      <ul>
        <li v-for="(item, i) in pedidoConfirmado.items" :key="i">
          {{ item.cantidad }}x {{ item.nombre }} ({{ item.talla }} | {{ item.color }})
        </li>
      </ul>
      <p class="total">Total: {{ formatearPrecio(pedidoConfirmado.total) }}</p>
      <RouterLink to="/perfil" class="btn-primario">Ver mi historial</RouterLink>
    </div>

    <!-- Bolsa vacía -->
    <div v-else-if="carrito.length === 0" class="caja">
      <h1 class="titulo-seccion">TU BOLSA ESTÁ VACÍA</h1>
      <RouterLink to="/tienda" class="btn-primario">Ir a la tienda</RouterLink>
    </div>

    <!-- Formulario de envío y pago -->
    <div v-else class="grid-checkout">
      <form class="caja formulario" @submit.prevent="confirmarPedido">
        <h1 class="titulo-seccion izq">DATOS DE ENVÍO</h1>
        <label class="campo">Nombre de quien recibe <input v-model="datos.nombre" class="input"></label>
        <label class="campo">Teléfono (10 dígitos) <input v-model="datos.telefono" class="input" maxlength="10"></label>
        <label class="campo">Dirección (calle, número y colonia) <input v-model="datos.direccion" class="input"></label>
        <label class="campo">Ciudad <input v-model="datos.ciudad" class="input"></label>
        <label class="campo">Código postal <input v-model="datos.codigoPostal" class="input" maxlength="5"></label>
        <label class="campo">Método de pago
          <select v-model="metodoPago" class="input">
            <option>Tarjeta</option>
            <option>Transferencia</option>
            <option>Pago contra entrega</option>
          </select>
        </label>
        <p v-if="error" class="error">{{ error }}</p>
        <button type="submit" class="btn-primario btn-bloque">Pagar {{ formatearPrecio(total) }}</button>
      </form>

      <aside class="caja">
        <h3>TU PEDIDO</h3>
        <p v-for="item in carrito" :key="item.idUnico" class="linea">
          <span>{{ item.cantidad }}x {{ item.nombre }} ({{ item.talla }})</span>
          <span>{{ formatearPrecio(item.precio * item.cantidad) }}</span>
        </p>
        <p class="linea"><span>Envío</span><span>{{ envio === 0 ? 'Gratis' : formatearPrecio(envio) }}</span></p>
        <p class="linea total"><span>Total</span><span>{{ formatearPrecio(total) }}</span></p>
      </aside>
    </div>
  </section>
</template>

<style scoped>
.caja { max-width: 700px; margin: 0 auto; background: var(--gris-fondo); border: 1px solid #222; padding: 26px; }
.grid-checkout { display: grid; grid-template-columns: 1.4fr 1fr; gap: 26px; max-width: 1000px; margin: 0 auto; align-items: start; }
.grid-checkout .caja { margin: 0; max-width: none; }
.formulario { display: flex; flex-direction: column; gap: 14px; }
.formulario .titulo-seccion { font-size: 1.4rem; }
h3 { font-family: var(--fuente-titulos); margin-top: 0; }
.linea { display: flex; justify-content: space-between; gap: 10px; color: #ccc; }
.total { font-weight: bold; color: var(--blanco); font-size: 1.15rem; border-top: 1px solid #333; padding-top: 10px; }

@media (max-width: 800px) {
  .grid-checkout { grid-template-columns: 1fr; }
}
</style>
