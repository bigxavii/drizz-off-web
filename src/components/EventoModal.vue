<script setup lang="ts">
import { ref, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { Evento } from '../interfaces/evento.interface'
import type { Reserva } from '../interfaces/pedido.interface'
import { useEventos } from '../composables/useEventos'
import { useSesion } from '../composables/useSesion'
import { useHistorial } from '../composables/useHistorial'
import { formatearFecha, hoyISO } from '../helpers/fechas'
import { formatearPrecio, generarFolio } from '../helpers/formato'

interface Props {
  evento: Evento
}
const props = defineProps<Props>()
const emits = defineEmits<{ cerrar: [] }>()

const route = useRoute()
const router = useRouter()
const { infoTipo } = useEventos()
const { usuarioActual } = useSesion()
const { registrarReserva, yaAsiste } = useHistorial()

const terminado = computed(() => props.evento.fechaFin < hoyISO())
const asistire = computed(() => usuarioActual.value !== null && yaAsiste(usuarioActual.value.correo, props.evento.id))

//Compra de boletos
const cantidad = ref(1)
const total = computed(() => props.evento.precio * cantidad.value)
const reservaHecha = ref<Reserva | null>(null)

const reservar = () => {
  if (!usuarioActual.value) return
  const reserva: Reserva = {
    id: Date.now(),
    folio: generarFolio('EVT'),
    correo: usuarioActual.value.correo,
    eventoId: props.evento.id,
    nombreEvento: props.evento.nombre,
    fechaEvento: props.evento.fechaInicio,
    cantidad: cantidad.value,
    total: total.value,
  }
  registrarReserva(reserva)
  reservaHecha.value = reserva
}

const irALogin = () => {
  router.push({ name: 'login', query: { redirect: route.fullPath } })
}
</script>

<template>
  <div class="overlay-modal" @click.self="emits('cerrar')">
    <div class="modal-caja" :style="{ borderTop: `5px solid ${infoTipo(evento.tipo).color}` }">
      <button class="btn-icono btn-cerrar-modal" aria-label="Cerrar" @click="emits('cerrar')">✕</button>

      <!-- Confirmación de la reserva -->
      <div v-if="reservaHecha" class="confirmacion">
        <h2>¡Reserva confirmada!</h2>
        <p>Folio: <strong>{{ reservaHecha.folio }}</strong></p>
        <p>{{ reservaHecha.cantidad }} boleto(s) para {{ evento.nombre }}</p>
        <p>Total: {{ reservaHecha.total === 0 ? 'Gratis' : formatearPrecio(reservaHecha.total) }}</p>
        <p class="exito">Tu asistencia quedó registrada en tu perfil.</p>
        <RouterLink to="/perfil" class="btn-primario btn-bloque">Ver mi perfil</RouterLink>
      </div>

      <!-- Detalle del evento -->
      <template v-else>
        <p class="tipo">{{ infoTipo(evento.tipo).icono }} {{ evento.tipo }} | Importancia {{ evento.importancia }}</p>
        <h2>{{ evento.nombre }}</h2>
        <p>
          <strong>Inicio:</strong> {{ formatearFecha(evento.fechaInicio) }}, {{ evento.horaInicio }} h<br>
          <strong>Fin:</strong> {{ formatearFecha(evento.fechaFin) }}, {{ evento.horaFin }} h<br>
          <strong>Lugar:</strong> {{ evento.lugar }}<br>
          <strong>Precio:</strong> {{ evento.precio === 0 ? 'Entrada libre' : formatearPrecio(evento.precio) }}
        </p>
        <p class="texto-gris">{{ evento.descripcion }}</p>

        <p v-if="terminado" class="error">Este evento ya terminó.</p>

        <div v-else-if="usuarioActual" class="reserva">
          <p v-if="asistire" class="exito">✓ Ya registraste tu asistencia a este evento.</p>
          <div class="fila">
            <span>Boletos:</span>
            <button class="btn-icono" aria-label="Quitar boleto" :disabled="cantidad <= 1" @click="cantidad--">−</button>
            <strong>{{ cantidad }}</strong>
            <button class="btn-icono" aria-label="Agregar boleto" @click="cantidad++">+</button>
          </div>
          <p class="total">Total: {{ total === 0 ? 'Gratis' : formatearPrecio(total) }}</p>
          <button class="btn-primario btn-bloque" @click="reservar">
            {{ evento.precio === 0 ? 'Registrar mi asistencia' : 'Comprar boletos' }}
          </button>
        </div>

        <div v-else class="reserva">
          <p class="texto-gris">Inicia sesión para comprar boletos y registrar tu asistencia.</p>
          <button class="btn-secundario btn-bloque" @click="irALogin">Iniciar sesión</button>
        </div>
      </template>
    </div>
  </div>
</template>

<style scoped>
.tipo { color: #888; margin: 0; padding-right: 40px; }
h2 { font-family: var(--fuente-titulos); margin: 10px 0 14px; }
p { line-height: 1.7; }
.reserva { margin-top: 16px; padding: 16px; background: var(--gris-fondo); border: 1px solid #222; }
.fila { display: flex; align-items: center; gap: 12px; }
.total { font-size: 1.1rem; font-weight: bold; }
.confirmacion { text-align: center; }
</style>
