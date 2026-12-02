<script setup lang="ts">
import { useCategorias } from '../../composables/useCategorias'

// Categorías desde public/data/categorias.json
const { categorias } = useCategorias()
</script>

<template>
  <section class="seccion">
    <h2 class="titulo-seccion">ELIGE TU EQUIPO</h2>
    <p class="subtitulo-seccion">Playeras, hoodies y pants pensados para entrenar pesado.</p>

    <div class="grid-categorias">
      <RouterLink v-for="c in categorias" :key="c.slug" class="tarjeta-categoria"
        :to="{ name: 'tiendaCategoria', params: { categoria: c.slug } }">
        <img :src="c.imagen" :alt="c.nombre" />
        <span class="nombre">{{ c.nombre }}</span>
      </RouterLink>
    </div>
  </section>
</template>

<style scoped>
.grid-categorias { display: grid; grid-template-columns: repeat(3, 1fr); gap: 26px; max-width: 1100px; margin: 0 auto; }
.tarjeta-categoria { position: relative; display: block; aspect-ratio: 4 / 5; overflow: hidden; background: var(--gris-fondo); border: 1px solid #222; }
.tarjeta-categoria img { width: 100%; height: 100%; object-fit: cover; opacity: 0.5; filter: grayscale(100%); transition: opacity 0.3s, filter 0.3s; }
.nombre { position: absolute; bottom: 22px; left: 22px; color: var(--blanco); font-family: var(--fuente-titulos); font-size: 1.8rem; }
.tarjeta-categoria:hover { border-color: var(--blanco); }
.tarjeta-categoria:hover img { opacity: 1; filter: grayscale(0%); }

@media (max-width: 800px) {
  .grid-categorias { grid-template-columns: 1fr; }
  .tarjeta-categoria { aspect-ratio: 16 / 10; }
}
</style>
