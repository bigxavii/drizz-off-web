<script setup lang="ts">
import { useProductos } from '../../composables/useProductos'
import ProductoCard from '../ProductoCard.vue'
import type { Producto } from '../../interfaces/producto.interface'
const { destacados } = useProductos()

const emits = defineEmits<{
  seleccionar: [producto: Producto]
}>()
</script>

<template>
  <section class="seccion bg-oscuro">
    <h2 class="titulo-seccion">LO MÁS POPULAR</h2>
    <p class="subtitulo-seccion">Las prendas favoritas de la comunidad.</p>
    <div class="grid-productos">
      <ProductoCard v-for="item in destacados" :key="item.id" :producto="item" @seleccionar="emits('seleccionar', $event)" />
    </div>
    <div class="centro">
      <RouterLink to="/tienda" class="btn-secundario">Ver toda la tienda</RouterLink>
    </div>
  </section>
</template>

<style scoped>
.grid-productos { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 26px; max-width: 1100px; margin: 0 auto; }
</style>
