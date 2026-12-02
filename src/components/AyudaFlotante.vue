<script setup lang="ts">
import { ref } from 'vue'
import ChatAyuda from './chat/ChatAyuda.vue'

const abierto = ref(false)
</script>

<template>
  <button class="btn-ayuda" aria-label="Abrir ayuda" @click="abierto = !abierto">{{ abierto ? '✕' : '?' }}</button>

  <div v-if="abierto" class="panel-ayuda">
    <ChatAyuda />
    <RouterLink to="/como-comprar" class="link" @click="abierto = false">Ver la guía "Cómo comprar"</RouterLink>
  </div>
</template>

<style scoped>
.btn-ayuda { position: fixed; bottom: 22px; right: 22px; z-index: 1500; width: 52px; height: 52px; border-radius: 50%; border: none; background: var(--blanco); color: #000; font-family: var(--fuente-titulos); font-size: 1.4rem; cursor: pointer; }
.panel-ayuda { position: fixed; bottom: 86px; right: 22px; z-index: 1500; width: min(380px, calc(100vw - 44px)); background: var(--negro); border: 1px solid #333; padding: 10px; }
.link { display: block; text-align: center; padding: 10px 0 4px; color: var(--gris-texto); font-size: 0.85rem; }
</style>
