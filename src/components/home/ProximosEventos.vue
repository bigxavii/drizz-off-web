<script setup lang="ts">
import { ref, computed } from 'vue'
import { useEventos } from '../../composables/useEventos'
import type { Evento } from '../../interfaces/evento.interface'
import EventoCard from '../EventoCard.vue'
import EventoModal from '../EventoModal.vue'
import { hoyISO } from '../../helpers/fechas'

const { eventos } = useEventos()
const proximos = computed(() => eventos.value.filter(e => e.fechaFin >= hoyISO()).slice(0, 3))

const eventoSeleccionado = ref<Evento | null>(null)
</script>

<template>
  <section class="seccion bg-oscuro">
    <h2 class="titulo-seccion">PRÓXIMOS EVENTOS</h2>
    <div class="grid-eventos">
      <EventoCard v-for="e in proximos" :key="e.id" :evento="e" @seleccionar="eventoSeleccionado = $event" />
    </div>
    <div class="centro">
      <RouterLink to="/eventos" class="btn-secundario">Ver el calendario</RouterLink>
    </div>
    <EventoModal v-if="eventoSeleccionado" :evento="eventoSeleccionado" @cerrar="eventoSeleccionado = null" />
  </section>
</template>

<style scoped>
.grid-eventos { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; max-width: 1100px; margin: 0 auto; }
</style>
