<script setup lang="ts">
import type { Atleta } from '../interfaces/atleta.interface'

interface Props {
  atleta: Atleta
}
defineProps<Props>()
const emits = defineEmits<{ cerrar: [] }>()
</script>

<template>
  <div class="overlay-modal" @click.self="emits('cerrar')">
    <div class="modal-caja modal-atleta">
      <button class="btn-icono btn-cerrar-modal" aria-label="Cerrar" @click="emits('cerrar')">✕</button>

      <img v-if="atleta.foto" :src="atleta.foto" :alt="atleta.nombre" class="foto">
      <span class="etiqueta etiqueta-blanca">{{ atleta.tipo }}</span>
      <h2>{{ atleta.nombre }}</h2>
      <p class="texto-gris">{{ atleta.usuario }} | {{ atleta.disciplina }}</p>

      <h4>Logros</h4>
      <ul>
        <li v-for="logro in atleta.logros" :key="logro">{{ logro }}</li>
      </ul>

      <h4>Historia</h4>
      <p>{{ atleta.historia }}</p>

      <div v-if="atleta.galeria.length > 0" class="galeria">
        <img v-for="f in atleta.galeria" :key="f" :src="f" :alt="atleta.nombre">
      </div>

      <a v-if="atleta.instagram" :href="atleta.instagram" target="_blank" class="btn-secundario btn-sm">Ver Instagram</a>
    </div>
  </div>
</template>

<style scoped>
.modal-atleta { max-width: 600px; }
.foto { width: 100%; max-height: 50vh; object-fit: cover; margin-bottom: 16px; }
h2 { font-family: var(--fuente-titulos); margin: 10px 0 4px; }
h4 { font-family: var(--fuente-titulos); margin: 20px 0 8px; }
p, li { color: #ccc; line-height: 1.6; }
.galeria { display: grid; grid-template-columns: repeat(3, 1fr); gap: 8px; margin: 16px 0; }
.galeria img { width: 100%; aspect-ratio: 1; object-fit: cover; }
</style>
