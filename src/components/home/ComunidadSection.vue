<script setup lang="ts">
import { usePublicaciones } from '../../composables/usePublicaciones'

const { publicaciones } = usePublicaciones()
</script>

<template>
  <section id="comunidad" class="seccion">
    <h2 class="titulo-seccion">LA TRINCHERA</h2>
    <p class="subtitulo-seccion">Nuestra comunidad dominando. Etiquétanos en Instagram.</p>
    <div class="grid-instagram">
      <iframe v-for="post in publicaciones" :key="post.id" :src="post.urlIframe"
        title="Publicación de Instagram" height="500" scrolling="no"></iframe>
    </div>
  </section>
</template>

<style scoped>
.grid-instagram { display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 26px; max-width: 1100px; margin: 0 auto; }
iframe { width: 100%; border: none; background: #fff; }
</style>
