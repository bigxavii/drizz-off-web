<script setup lang="ts">
import { useSitio } from '../../composables/useSitio'

const { sitio } = useSitio()
</script>

<template>
  <section v-if="sitio" id="historia" class="seccion bg-oscuro">
    <div class="grid-historia">
      <div class="imagen-historia">
        <img :src="sitio.historia.imagen" alt="Historia Drizz Off" loading="lazy">
      </div>
      <div class="texto-historia">
        <h2 class="titulo-seccion izq">{{ sitio.historia.titulo }}</h2>
        <p v-for="(parrafo, i) in sitio.historia.parrafos" :key="i">{{ parrafo }}</p>
      </div>
    </div>

    <div class="valores">
      <span v-for="v in sitio.historia.valores" :key="v" class="valor">{{ v }}</span>
    </div>
  </section>
</template>

<style scoped>
.grid-historia { display: grid; grid-template-columns: 1fr 1fr; gap: 60px; align-items: center; max-width: 1100px; margin: 0 auto; }
.texto-historia p { font-family: var(--fuente-maquina); font-size: 1.1rem; line-height: 1.8; color: #ccc; margin: 0 0 22px; }
.imagen-historia img { width: 100%; aspect-ratio: 3 / 4; max-height: 620px; object-fit: cover; filter: grayscale(100%) contrast(1.2); display: block; }

.valores { display: flex; justify-content: center; gap: 20px; margin-top: 60px; flex-wrap: wrap; }
.valor { font-family: var(--fuente-titulos); font-size: 1.15rem; border: 1px solid #333; padding: 14px 28px; }
.valor:hover { background: var(--blanco); color: #000; }

@media (max-width: 900px) {
  .grid-historia { grid-template-columns: 1fr; gap: 30px; }
  .imagen-historia img { aspect-ratio: 4 / 3; }
}
</style>
