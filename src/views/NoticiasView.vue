<script setup lang="ts">
import { ref } from 'vue'
import { useNoticias } from '../composables/useNoticias'
import { formatearFecha } from '../helpers/fechas'

const { noticias } = useNoticias()

const abierta = ref<number | null>(null)
</script>

<template>
  <section class="seccion">
    <h1 class="titulo-seccion">NOTICIAS</h1>
    <p class="subtitulo-seccion">Lo último de la marca.</p>

    <div class="lista">
      <article v-for="n in noticias" :key="n.id" class="noticia">
        <img v-if="n.imagen" :src="n.imagen" :alt="n.titulo">
        <div class="texto">
          <span class="etiqueta etiqueta-blanca">{{ n.etiqueta }}</span>
          <h3>{{ n.titulo }}</h3>
          <p class="fecha">{{ formatearFecha(n.fecha) }}</p>
          <p>{{ n.resumen }}</p>
          <p v-if="abierta === n.id">{{ n.contenido }}</p>
          <button class="btn-link" @click="abierta = abierta === n.id ? null : n.id">
            {{ abierta === n.id ? 'Leer menos' : 'Leer más' }}
          </button>
        </div>
      </article>
    </div>
  </section>
</template>

<style scoped>
.lista { max-width: 850px; margin: 0 auto; display: flex; flex-direction: column; gap: 24px; }
.noticia { display: grid; grid-template-columns: 240px 1fr; background: var(--gris-fondo); border: 1px solid #222; }
.noticia img { width: 100%; height: 100%; min-height: 180px; object-fit: cover; }
.texto { padding: 22px; }
.texto h3 { margin: 12px 0 4px; font-family: var(--fuente-titulos); font-size: 1.3rem; }
.texto p { color: #bbb; line-height: 1.6; }
.fecha { color: #777 !important; margin: 0; }

@media (max-width: 650px) {
  .noticia { grid-template-columns: 1fr; }
  .noticia img { height: 200px; }
}
</style>
