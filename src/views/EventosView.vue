<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import FullCalendar from '@fullcalendar/vue3'
import dayGridPlugin from '@fullcalendar/daygrid'
import esLocale from '@fullcalendar/core/locales/es'
import type { CalendarOptions, EventClickArg } from '@fullcalendar/core'
import { useEventos } from '../composables/useEventos'
import type { Evento, Importancia, TipoEvento } from '../interfaces/evento.interface'
import EventoCard from '../components/EventoCard.vue'
import EventoModal from '../components/EventoModal.vue'
import { hoyISO } from '../helpers/fechas'

const { eventos, tiposEvento, infoTipo } = useEventos()
const importancias: Importancia[] = ['Alta', 'Media', 'Baja']

const filtroTipo = ref<TipoEvento | ''>('')
const filtroImportancia = ref<Importancia | ''>('')
const desde = ref('')
const hasta = ref('')

const limpiarFiltros = () => {
  filtroTipo.value = ''
  filtroImportancia.value = ''
  desde.value = ''
  hasta.value = ''
}

const eventosFiltrados = computed(() => eventos.value.filter(e => {
  if (filtroTipo.value && e.tipo !== filtroTipo.value) return false
  if (filtroImportancia.value && e.importancia !== filtroImportancia.value) return false
  if (desde.value && e.fechaFin < desde.value) return false
  if (hasta.value && e.fechaInicio > hasta.value) return false
  return true
}))

const eventosLista = computed(() => eventosFiltrados.value.filter(e => e.fechaFin >= hoyISO()))

const porPagina = 3
const pagina = ref(1)
const totalPaginas = computed(() => Math.max(1, Math.ceil(eventosLista.value.length / porPagina)))
const eventosPagina = computed(() => eventosLista.value.slice((pagina.value - 1) * porPagina, pagina.value * porPagina))
watch([filtroTipo, filtroImportancia, desde, hasta], () => { pagina.value = 1 })

// ---------- Modal ----------
const eventoSeleccionado = ref<Evento | null>(null)

const calendarOptions = computed<CalendarOptions>(() => ({
  plugins: [dayGridPlugin],
  initialView: 'dayGridMonth',
  locale: esLocale,
  height: 'auto',
  headerToolbar: { left: 'prev,next today', center: 'title', right: '' },
  events: eventosFiltrados.value.map(e => ({
    id: String(e.id),
    title: `${infoTipo(e.tipo).icono} ${e.nombre}`,
    start: `${e.fechaInicio}T${e.horaInicio}`,
    end: `${e.fechaFin}T${e.horaFin}`,
    color: infoTipo(e.tipo).color,
  })),
  eventClick: (info: EventClickArg) => {
    const encontrado = eventos.value.find(e => String(e.id) === info.event.id)
    if (encontrado) eventoSeleccionado.value = encontrado
  },
}))
</script>

<template>
  <section class="seccion">
    <h1 class="titulo-seccion">EVENTOS</h1>
    <p class="subtitulo-seccion">Entrenos, pop-ups, competencias y lanzamientos de la comunidad.</p>

    <!-- Filtros -->
    <div class="filtros">
      <label class="campo">Tipo
        <select v-model="filtroTipo" class="input">
          <option value="">Todos</option>
          <option v-for="t in tiposEvento" :key="t.nombre" :value="t.nombre">{{ t.icono }} {{ t.nombre }}</option>
        </select>
      </label>
      <label class="campo">Importancia
        <select v-model="filtroImportancia" class="input">
          <option value="">Todas</option>
          <option v-for="i in importancias" :key="i" :value="i">{{ i }}</option>
        </select>
      </label>
      <label class="campo">Desde <input v-model="desde" type="date" class="input"></label>
      <label class="campo">Hasta <input v-model="hasta" type="date" class="input"></label>
      <button class="btn-secundario btn-sm" @click="limpiarFiltros">Limpiar</button>
    </div>

    <div class="dos-columnas">
      <div>
        <p v-if="eventosLista.length === 0" class="vacio">No hay eventos con esos filtros.</p>
        <div class="lista">
          <EventoCard v-for="e in eventosPagina" :key="e.id" :evento="e" @seleccionar="eventoSeleccionado = $event" />
        </div>
        <div v-if="totalPaginas > 1" class="paginacion">
          <button class="btn-paginacion" :disabled="pagina === 1" @click="pagina--">Anterior</button>
          <span>Página {{ pagina }} de {{ totalPaginas }}</span>
          <button class="btn-paginacion" :disabled="pagina === totalPaginas" @click="pagina++">Siguiente</button>
        </div>
      </div>

      <div class="calendario">
        <FullCalendar :options="calendarOptions" />
      </div>
    </div>

    <EventoModal v-if="eventoSeleccionado" :evento="eventoSeleccionado" @cerrar="eventoSeleccionado = null" />
  </section>
</template>

<style scoped>
.filtros { display: flex; gap: 14px; flex-wrap: wrap; align-items: flex-end; max-width: 1200px; margin: 0 auto 30px; }
.filtros .campo { min-width: 150px; }
.dos-columnas { display: grid; grid-template-columns: 1fr 1.4fr; gap: 30px; max-width: 1200px; margin: 0 auto; align-items: start; }
.lista { display: flex; flex-direction: column; gap: 16px; }
.paginacion { display: flex; justify-content: center; align-items: center; gap: 14px; margin-top: 20px; color: var(--gris-texto); }

.calendario { background: var(--gris-fondo); padding: 14px; border: 1px solid #222; --fc-border-color: #333; --fc-page-bg-color: #111; --fc-neutral-bg-color: #161616; --fc-today-bg-color: #1f1f1f; --fc-button-bg-color: #1a1a1a; --fc-button-border-color: #333; --fc-button-hover-bg-color: #2a2a2a; --fc-button-active-bg-color: #333; }
.calendario :deep(a) { color: #fff; text-decoration: none; }
.calendario :deep(.fc-event) { cursor: pointer; }
.calendario :deep(.fc-toolbar-title) { font-size: 1.1rem; }

@media (max-width: 950px) {
  .dos-columnas { grid-template-columns: 1fr; }
}
</style>
