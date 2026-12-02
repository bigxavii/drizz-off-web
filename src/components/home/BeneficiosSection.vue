<script setup lang="ts">
import { useSitio } from '../../composables/useSitio'

// Textos desde public/data/sitio.json -> "beneficios"
const { sitio } = useSitio()
</script>

<template>
  <section class="seccion">
    <div class="grid-beneficios">
      <div v-for="b in sitio?.beneficios" :key="b.id" class="beneficio">
        <h4>{{ b.titulo }}</h4>
        <p>{{ b.texto }}</p>
      </div>
    </div>
  </section>
</template>

<style scoped>
.grid-beneficios { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 40px; max-width: 1100px; margin: 0 auto; text-align: center; }
.beneficio h4 { font-family: var(--fuente-titulos); font-size: 1.1rem; margin-bottom: 12px; }
.beneficio p { color: var(--gris-texto); line-height: 1.6; }
</style>
