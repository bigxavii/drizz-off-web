<script setup lang="ts">
import { ref } from 'vue'
import { useEventos } from '../composables/useEventos'
import type { Importancia, TipoEvento } from '../interfaces/evento.interface'
import { formatearFecha } from '../helpers/fechas'

const { tiposEvento, eventosAdmin, agregarEvento, eliminarEvento } = useEventos()
const importancias: Importancia[] = ['Alta', 'Media', 'Baja']

const nombre = ref('')
const tipo = ref<TipoEvento>('Entrenamiento')
const fechaInicio = ref('')
const fechaFin = ref('')
const horaInicio = ref('10:00')
const horaFin = ref('12:00')
const descripcion = ref('')
const importancia = ref<Importancia>('Media')
const lugar = ref('')
const precio = ref(0)

const error = ref('')
const mensaje = ref('')

const crearEvento = () => {
  mensaje.value = ''
  if (!nombre.value || !fechaInicio.value || !fechaFin.value || !lugar.value || !descripcion.value) {
    error.value = 'Llena todos los campos.'
    return
  }
  if (fechaFin.value < fechaInicio.value) {
    error.value = 'La fecha de fin no puede ser antes de la fecha de inicio.'
    return
  }
  error.value = ''

  agregarEvento({
    id: Date.now(),
    nombre: nombre.value,
    tipo: tipo.value,
    fechaInicio: fechaInicio.value,
    fechaFin: fechaFin.value,
    horaInicio: horaInicio.value,
    horaFin: horaFin.value,
    descripcion: descripcion.value,
    importancia: importancia.value,
    lugar: lugar.value,
    precio: precio.value,
  })
  mensaje.value = `Evento "${nombre.value}" creado. Ya aparece en Eventos.`

  // Limpiar el formulario
  nombre.value = ''
  descripcion.value = ''
  lugar.value = ''
  precio.value = 0
}
</script>

<template>
  <section class="seccion">
    <h1 class="titulo-seccion">PANEL DE EVENTOS</h1>
    <p class="subtitulo-seccion">Agrega nuevos eventos a la agenda.</p>

    <form class="formulario" @submit.prevent="crearEvento">
      <label class="campo">Nombre del evento <input v-model="nombre" class="input"></label>

      <div class="dos">
        <label class="campo">Temática (tipo)
          <select v-model="tipo" class="input">
            <option v-for="t in tiposEvento" :key="t.nombre" :value="t.nombre">{{ t.icono }} {{ t.nombre }}</option>
          </select>
        </label>
        <label class="campo">Nivel de importancia
          <select v-model="importancia" class="input">
            <option v-for="i in importancias" :key="i" :value="i">{{ i }}</option>
          </select>
        </label>
      </div>

      <div class="dos">
        <label class="campo">Fecha de inicio <input v-model="fechaInicio" type="date" class="input"></label>
        <label class="campo">Fecha de fin <input v-model="fechaFin" type="date" class="input"></label>
      </div>

      <div class="dos">
        <label class="campo">Hora de inicio <input v-model="horaInicio" type="time" class="input"></label>
        <label class="campo">Hora de fin <input v-model="horaFin" type="time" class="input"></label>
      </div>

      <label class="campo">Lugar <input v-model="lugar" class="input"></label>
      <label class="campo">Precio del boleto (0 = entrada libre) <input v-model.number="precio" type="number" min="0" class="input"></label>
      <label class="campo">Descripción <textarea v-model="descripcion" class="input"></textarea></label>

      <p v-if="error" class="error">{{ error }}</p>
      <p v-if="mensaje" class="exito">{{ mensaje }}</p>
      <button type="submit" class="btn-primario">Crear evento</button>
    </form>

    <h2 class="titulo-lista">EVENTOS CREADOS DESDE EL PANEL</h2>
    <p v-if="eventosAdmin.length === 0" class="vacio">Todavía no has creado eventos.</p>
    <div v-for="e in eventosAdmin" :key="e.id" class="fila-evento">
      <div>
        <strong>{{ e.nombre }}</strong>
        <p class="texto-gris">{{ e.tipo }} | {{ formatearFecha(e.fechaInicio) }} | {{ e.lugar }}</p>
      </div>
      <button class="btn-peligro btn-sm" @click="eliminarEvento(e.id)">Eliminar</button>
    </div>
  </section>
</template>

<style scoped>
.formulario { max-width: 700px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; background: var(--gris-fondo); border: 1px solid #222; padding: 26px; }
.dos { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
.titulo-lista { max-width: 700px; margin: 50px auto 16px; font-family: var(--fuente-titulos); font-size: 1.1rem; }
.fila-evento { max-width: 700px; margin: 0 auto 10px; display: flex; justify-content: space-between; align-items: center; gap: 10px; background: var(--gris-fondo); border: 1px solid #222; padding: 14px 18px; }
.fila-evento p { margin: 4px 0 0; }

@media (max-width: 600px) {
  .dos { grid-template-columns: 1fr; }
}
</style>
