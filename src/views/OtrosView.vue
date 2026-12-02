<script setup lang="ts">
import { useVideos } from '../composables/useVideos'

const { videos } = useVideos()
</script>

<template>
  <section class="seccion">
    <h1 class="titulo-seccion">MULTIMEDIA</h1>
    <p class="subtitulo-seccion">Videos y publicaciones de la marca y la comunidad.</p>

    <div class="grid-videos">
      <article v-for="v in videos" :key="v.id" class="video">
        <video v-if="v.url.endsWith('.mp4')" :src="v.url" :poster="v.miniatura" controls></video>
        <img v-else :src="v.miniatura" :alt="v.titulo">

        <div class="info">
          <h3>{{ v.titulo }}</h3>
          <p>{{ v.descripcion }}</p>
          <a v-if="v.url && !v.url.endsWith('.mp4')" :href="v.url" target="_blank" class="btn-secundario btn-sm">Ver publicación</a>
          <p v-if="!v.url" class="texto-gris">Próximamente</p>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.grid-videos { display: grid; grid-template-columns: repeat(auto-fill, minmax(300px, 1fr)); gap: 24px; max-width: 1100px; margin: 0 auto; }
.video { background: var(--gris-fondo); border: 1px solid #222; }
.video img, .video video { width: 100%; aspect-ratio: 16 / 9; object-fit: cover; display: block; background: #000; }
.info { padding: 16px; }
.info h3 { margin: 0 0 6px; font-family: var(--fuente-titulos); font-size: 1.05rem; }
.info p { color: var(--gris-texto); margin: 0 0 12px; }
</style>
