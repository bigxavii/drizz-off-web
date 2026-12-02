<script setup lang="ts">
import { useSesion } from '../composables/useSesion'

const { usuarioActual } = useSesion()
</script>

<template>
  <section class="seccion centro">
    <p class="codigo">403</p>
    <h1 class="titulo-seccion">ACCESO DENEGADO</h1>
    <p class="subtitulo-seccion">
      {{ usuarioActual ? `${usuarioActual.nombre}, tu cuenta (${usuarioActual.rol}) no tiene permiso para ver esta sección.` : 'Necesitas iniciar sesión.' }}
    </p>
    <RouterLink to="/" class="btn-primario">Volver al inicio</RouterLink>
  </section>
</template>

<style scoped>
.codigo { font-family: var(--fuente-titulos); font-size: 5rem; color: #333; margin: 0; }
</style>
