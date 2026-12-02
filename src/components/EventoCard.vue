<script setup lang="ts">
import type { Evento } from '../interfaces/evento.interface'
import { useEventos } from '../composables/useEventos'
import { formatearFecha } from '../helpers/fechas'
import { formatearPrecio } from '../helpers/formato'

interface Props {
  evento: Evento
}
defineProps<Props>()

// Avisa al padre cuál evento se eligió
const emits = defineEmits<{
  seleccionar: [evento: Evento]
}>()
const { infoTipo } = useEventos()
</script>

<template>
  <article class="evento" :style="{ borderLeftColor: infoTipo(evento.tipo).color }">
    <div class="etiquetas">
      <span class="tipo" :style="{ background: infoTipo(evento.tipo).color }">
        {{ infoTipo(evento.tipo).icono }} {{ evento.tipo }}
      </span>
      <span class="etiqueta">Importancia {{ evento.importancia }}</span>
    </div>
    <h4>{{ evento.nombre }}</h4>
    <p class="dato">{{ formatearFecha(evento.fechaInicio) }} | {{ evento.horaInicio }} h</p>
    <p class="dato">{{ evento.lugar }}</p>
    <p class="precio">{{ evento.precio === 0 ? 'Entrada libre' : formatearPrecio(evento.precio) }}</p>
    <button class="btn-primario btn-sm" @click="emits('seleccionar', evento)">Ver detalle</button>
  </article>
</template>

<style scoped>
.evento { display: flex; flex-direction: column; gap: 6px; padding: 20px; background: var(--gris-fondo); border: 1px solid #222; border-left: 5px solid; }
.etiquetas { display: flex; gap: 8px; flex-wrap: wrap; }
.tipo { color: #fff; padding: 3px 10px; font-size: 0.75rem; font-weight: bold; text-transform: uppercase; }
.evento h4 { margin: 8px 0 0; font-family: var(--fuente-titulos); font-size: 1.15rem; }
.dato { margin: 0; color: var(--gris-texto); }
.precio { font-weight: bold; margin: 4px 0 8px; }
.evento .btn-primario { align-self: flex-start; }
</style>
