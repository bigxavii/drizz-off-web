<script setup lang="ts">
import { useGaleria } from '../../composables/useGaleria'

// Fotos desde public/data/galeria.json
const { fotos } = useGaleria()
</script>

<template>
  <section id="galeria" class="seccion">
    <h2 class="titulo-seccion">EN ACCIÓN</h2>
    <div class="carrusel">
      <img v-for="foto in fotos" :key="foto.id" :src="foto.img" :alt="foto.alt">
    </div>
    <p class="instruccion">← Desliza para ver más →</p>
  </section>
</template>

<style scoped>
.carrusel { display: flex; gap: 20px; overflow-x: auto; scroll-snap-type: x mandatory; padding-bottom: 10px; }
.carrusel img { flex: 0 0 70%; height: 500px; object-fit: cover; scroll-snap-align: center; border: 1px solid #333; }
.instruccion { text-align: center; color: #666; font-family: var(--fuente-maquina); }

@media (max-width: 800px) {
  .carrusel img { flex-basis: 90%; height: 320px; }
}
</style>
