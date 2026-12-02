<script setup lang="ts">
import { ref } from 'vue'
import { useAtletas } from '../../composables/useAtletas'
import type { Atleta } from '../../interfaces/atleta.interface'
import AtletaModal from '../AtletaModal.vue'

const { atletas } = useAtletas()
const atletaAbierto = ref<Atleta | null>(null)
</script>

<template>
  <section id="atletas" class="seccion">
    <h2 class="titulo-seccion">NUESTROS ATLETAS</h2>
    <p class="subtitulo-seccion">Las personas que entrenan y representan a Drizz Off.</p>

    <div class="grid-atletas">
      <article v-for="a in atletas" :key="a.id" class="atleta">
        <img v-if="a.foto" :src="a.foto" :alt="a.nombre" class="foto">
        <div v-else class="foto sin-foto">DRIZZ OFF</div>
        <div class="datos">
          <span class="etiqueta etiqueta-blanca">{{ a.tipo }}</span>
          <h4>{{ a.nombre }}</h4>
          <p>{{ a.usuario }}</p>
          <button class="btn-secundario btn-sm btn-bloque" @click="atletaAbierto = a">Leer más</button>
        </div>
      </article>
    </div>

    <AtletaModal v-if="atletaAbierto" :atleta="atletaAbierto" @cerrar="atletaAbierto = null" />
  </section>
</template>

<style scoped>
.grid-atletas { display: grid; grid-template-columns: repeat(auto-fill, minmax(220px, 1fr)); gap: 24px; max-width: 1100px; margin: 0 auto; }
.atleta { background: var(--gris-fondo); border: 1px solid #1c1c1c; }
.foto { width: 100%; aspect-ratio: 3 / 4; object-fit: cover; display: block; }
.sin-foto { background: #161616; display: flex; align-items: center; justify-content: center; color: #333; font-family: var(--fuente-titulos); }
.datos { padding: 16px; }
.datos h4 { margin: 10px 0 2px; font-family: var(--fuente-titulos); }
.datos p { color: #888; margin: 0 0 12px; }
</style>
