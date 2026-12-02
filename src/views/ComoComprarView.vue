<script setup lang="ts">
import { usePasosCompra } from '../composables/usePasosCompra'
import { useAyuda } from '../composables/useAyuda'

const { pasos } = usePasosCompra()
const { preguntas } = useAyuda()
</script>

<template>
  <section class="seccion">
    <h1 class="titulo-seccion">CÓMO COMPRAR</h1>
    <p class="subtitulo-seccion">Comprar en Drizz Off es sencillo. Sigue estos pasos.</p>

    <ol class="pasos">
      <li v-for="paso in pasos" :key="paso.id" class="paso">
        <span class="numero">{{ paso.id }}</span>
        <div>
          <h2>{{ paso.titulo }}</h2>
          <p>{{ paso.texto }}</p>
        </div>
      </li>
    </ol>

    <h2 class="titulo-faq">PREGUNTAS FRECUENTES</h2>
    <div class="faq">
      <details v-for="p in preguntas" :key="p.id">
        <summary>{{ p.pregunta }}</summary>
        <p>{{ p.respuesta }}</p>
      </details>
    </div>

    <div class="extras">
      <div class="extra">
        <h3>¿QUIERES IR A UN EVENTO?</h3>
        <p>Abre el evento, elige tus boletos y confirma la reserva.</p>
        <RouterLink to="/eventos" class="btn-primario">Ver eventos</RouterLink>
      </div>
      <div class="extra">
        <h3>¿TIENES DUDAS?</h3>
        <p>Escríbele al chat de ayuda o mándanos un mensaje.</p>
        <RouterLink to="/contacto" class="btn-secundario">Ir a contacto</RouterLink>
      </div>
    </div>
  </section>
</template>

<style scoped>
.pasos { max-width: 760px; margin: 0 auto 60px; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 16px; }
.paso { display: flex; gap: 20px; align-items: flex-start; background: var(--gris-fondo); border: 1px solid #222; padding: 20px; }
.numero { flex-shrink: 0; width: 44px; height: 44px; border-radius: 50%; background: var(--blanco); color: #000; font-family: var(--fuente-titulos); font-size: 1.2rem; display: flex; align-items: center; justify-content: center; }
.paso h2 { margin: 0 0 6px; font-family: var(--fuente-titulos); font-size: 1.05rem; }
.paso p { margin: 0; color: #aaa; line-height: 1.6; }

.titulo-faq { text-align: center; font-family: var(--fuente-titulos); margin: 0 0 20px; }
.faq { max-width: 760px; margin: 0 auto 60px; display: flex; flex-direction: column; gap: 10px; }
.faq details { background: var(--gris-fondo); border: 1px solid #222; padding: 16px 20px; }
.faq summary { cursor: pointer; font-weight: 700; }
.faq details[open] summary { margin-bottom: 10px; }
.faq p { margin: 0; color: #aaa; line-height: 1.6; }

.extras { max-width: 760px; margin: 0 auto; display: grid; grid-template-columns: 1fr 1fr; gap: 20px; }
.extra { text-align: center; background: var(--gris-fondo); border: 1px solid #222; padding: 24px; }
.extra h3 { font-family: var(--fuente-titulos); margin: 0 0 8px; }
.extra p { color: #aaa; }

@media (max-width: 640px) {
  .extras { grid-template-columns: 1fr; }
}
</style>
