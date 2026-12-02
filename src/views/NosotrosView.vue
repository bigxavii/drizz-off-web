<script setup lang="ts">
import { useSitio } from '../composables/useSitio'
import HistoriaSection from '../components/home/HistoriaSection.vue'
import AtletasSection from '../components/home/AtletasSection.vue'
import GaleriaSection from '../components/home/GaleriaSection.vue'
import ComunidadSection from '../components/home/ComunidadSection.vue'

const { sitio } = useSitio()
</script>

<template>
  <section id="quienes-somos" class="seccion">
    <h1 class="titulo-seccion">QUIÉNES SOMOS</h1>
    <p class="subtitulo-seccion">{{ sitio?.marca.eslogan }}</p>

    <div class="bloques">
      <div v-for="b in sitio?.nosotros" :key="b.id" class="bloque">
        <h2>{{ b.titulo }}</h2>
        <p>{{ b.texto }}</p>
      </div>
    </div>
  </section>

  <HistoriaSection />
  <AtletasSection />
  <GaleriaSection />
  <ComunidadSection />
</template>

<style scoped>
.bloques { max-width: 1100px; margin: 0 auto; display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 22px; }
.bloque { background: var(--gris-fondo); border: 1px solid #1f1f1f; padding: 26px; }
.bloque h2 { font-family: var(--fuente-titulos); font-size: 1.1rem; margin: 0 0 12px; }
.bloque p { font-family: var(--fuente-maquina); font-size: 1rem; line-height: 1.8; color: #ccc; margin: 0; }
</style>
