<script setup lang="ts">
import { useProductos } from '../../composables/useProductos'
import ProductoCard from '../ProductoCard.vue'
import type { Producto } from '../../interfaces/producto.interface'

const { nuevos } = useProductos()

const emits = defineEmits<{
  seleccionar: [producto: Producto]
}>()
</script>

<template>
  <section class="seccion">
    <h2 class="titulo-seccion">ÚLTIMA COLECCIÓN</h2>
    <p class="subtitulo-seccion">Lo más reciente de la marca.</p>
    <div class="grid-productos">
      <ProductoCard v-for="item in nuevos" :key="item.id" :producto="item" @seleccionar="emits('seleccionar', $event)" />
    </div>
  </section>
</template>

<style scoped>
.grid-productos { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 26px; max-width: 1100px; margin: 0 auto; }
</style>
