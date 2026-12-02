<script setup lang="ts">
import { useSitio } from '../../composables/useSitio'


const { sitio } = useSitio()
</script>
<template>
  <header v-if="sitio" class="hero">
    <div class="fondo" :style="sitio.hero.imagen ? { backgroundImage: `url(${sitio.hero.imagen})` } : {}"></div>
    <div class="capa" :style="{ opacity: sitio.hero.oscurecer }"></div>

    <div class="contenido">
      <p class="etiqueta-hero">{{ sitio.hero.etiqueta }}</p>
      <h1>{{ sitio.hero.titulo }}</h1>
      <p class="texto">{{ sitio.hero.texto }}</p>
      <div class="botones">
        <RouterLink to="/tienda" class="btn-primario">Comprar el último drop</RouterLink>
        <RouterLink to="/eventos" class="btn-secundario">Ver eventos</RouterLink>
      </div>
    </div>

    <ul class="franja">
      <li v-for="texto in sitio.hero.franja" :key="texto">{{ texto }}</li>
    </ul>
  </header>
</template>

<style scoped>
.hero { position: relative; min-height: 600px; display: flex; flex-direction: column; justify-content: center; padding: 0 5% 80px; background: #0a0a0a; border-bottom: 1px solid #222; }
.fondo { position: absolute; inset: 0; background-size: cover; background-position: center; }
.capa { position: absolute; inset: 0; background: #000; }
.contenido { position: relative; max-width: 700px; }
.etiqueta-hero { font-family: var(--fuente-maquina); color: #aaa; letter-spacing: 2px; }
.contenido h1 { font-family: var(--fuente-titulos); font-size: 4.5rem; margin: 10px 0 20px; line-height: 1.05; }
.texto { color: #ccc; font-size: 1.15rem; line-height: 1.6; }
.botones { display: flex; gap: 14px; flex-wrap: wrap; margin-top: 30px; }
.franja { position: absolute; bottom: 0; left: 0; right: 0; display: flex; justify-content: center; gap: 50px; flex-wrap: wrap; list-style: none; margin: 0; padding: 18px 5%; border-top: 1px solid #222; background: rgba(0,0,0,0.6); font-family: var(--fuente-titulos); font-size: 0.8rem; }

@media (max-width: 700px) {
  .contenido h1 { font-size: 2.6rem; }
  .franja { position: static; margin: 40px -5% -80px; gap: 12px 30px; }
}
</style>
