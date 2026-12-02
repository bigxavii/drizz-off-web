<script setup lang="ts">
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import CartPanel from './components/CartPanel.vue'
import AyudaFlotante from './components/AyudaFlotante.vue'
import { useSesion } from './composables/useSesion'

const { usuarioActual } = useSesion()
</script>

<template>
  <div class="layout-landing">
    <Navbar />
    <RouterView />
    <Footer />
    <CartPanel v-if="usuarioActual" />
    <AyudaFlotante />
  </div>
</template>
