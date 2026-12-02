<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { useSesion } from '../composables/useSesion'
import { useHistorial } from '../composables/useHistorial'
import { formatearFecha } from '../helpers/fechas'
import { formatearPrecio } from '../helpers/formato'
import IconoUsuario from '../components/IconoUsuario.vue'

const router = useRouter()
const { usuarioActual, cerrarSesion } = useSesion()
const { pedidosDe, reservasDe } = useHistorial()

const correo = computed(() => usuarioActual.value ? usuarioActual.value.correo : '')
const misPedidos = computed(() => pedidosDe(correo.value))
const misReservas = computed(() => reservasDe(correo.value))

const salir = () => {
  cerrarSesion()
  router.push('/')
}
</script>

<template>
  <section v-if="usuarioActual" class="seccion">
    <h1 class="titulo-seccion">MI PERFIL</h1>

    <div class="datos">
      <IconoUsuario />
      <div>
        <h2>{{ usuarioActual.nombre }}</h2>
        <p class="texto-gris">{{ usuarioActual.correo }}</p>
      </div>
      <button class="btn-peligro btn-sm" @click="salir">Cerrar sesión</button>
    </div>

    <h3 class="subtitulo">HISTORIAL DE COMPRAS</h3>
    <p v-if="misPedidos.length === 0" class="vacio">Todavía no has hecho compras.</p>
    <div v-for="pedido in misPedidos" :key="pedido.id" class="tarjeta">
      <p class="encabezado">Pedido {{ pedido.folio }} | {{ formatearFecha(pedido.fecha) }}</p>
      <ul>
        <li v-for="(item, i) in pedido.items" :key="i">
          {{ item.cantidad }}x {{ item.nombre }} ({{ item.talla }} | {{ item.color }})
        </li>
      </ul>
      <p>Total: <strong>{{ formatearPrecio(pedido.total) }}</strong></p>
    </div>

    <h3 class="subtitulo">MIS EVENTOS</h3>
    <p v-if="misReservas.length === 0" class="vacio">Todavía no tienes boletos. <RouterLink to="/eventos">Ver eventos</RouterLink></p>
    <div v-for="r in misReservas" :key="r.id" class="tarjeta">
      <p class="encabezado">{{ r.nombreEvento }}</p>
      <p class="texto-gris">{{ formatearFecha(r.fechaEvento) }} | {{ r.cantidad }} boleto(s) | Folio {{ r.folio }}</p>
      <p>Total: <strong>{{ r.total === 0 ? 'Gratis' : formatearPrecio(r.total) }}</strong></p>
    </div>
  </section>
</template>

<style scoped>
.datos, .subtitulo, .tarjeta, .vacio { max-width: 750px; margin-left: auto; margin-right: auto; }
.datos { display: flex; align-items: center; gap: 16px; background: var(--gris-fondo); border: 1px solid #222; padding: 20px; }
.datos div { flex: 1; }
.datos h2 { margin: 0; font-family: var(--fuente-titulos); font-size: 1.3rem; }
.datos p { margin: 4px 0 0; }
.subtitulo { font-family: var(--fuente-titulos); margin-top: 40px; margin-bottom: 14px; }
.tarjeta { background: var(--gris-fondo); border: 1px solid #222; padding: 18px; margin-bottom: 12px; }
.tarjeta p { margin: 4px 0; }
.encabezado { font-weight: bold; }
.vacio { text-align: left; }
.vacio a { color: var(--blanco); }
</style>
