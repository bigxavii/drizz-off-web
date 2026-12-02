<script setup lang="ts">
import { ref, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import HeroSection from '../components/home/HeroSection.vue'
import CategoriasSection from '../components/home/CategoriasSection.vue'
import UltimaColeccion from '../components/home/UltimaColeccion.vue'
import ProductosDestacados from '../components/home/ProductosDestacados.vue'
import BeneficiosSection from '../components/home/BeneficiosSection.vue'
import ProximosEventos from '../components/home/ProximosEventos.vue'
import ProductoModal from '../components/ProductoModal.vue'
import type { Producto } from '../interfaces/producto.interface'
import { useProductos } from '../composables/useProductos'

const productoSeleccionado = ref<Producto | null>(null)

const route = useRoute()
const { productos } = useProductos()
const abrirProductoDeLaDireccion = () => {
  const id = Number(route.query.producto)
  const encontrado = productos.value.find(p => p.id === id)
  if (encontrado) productoSeleccionado.value = encontrado
}
onMounted(abrirProductoDeLaDireccion)
watch(productos, abrirProductoDeLaDireccion) 
</script>

<template>
  <HeroSection />
  <CategoriasSection />
  <UltimaColeccion @seleccionar="productoSeleccionado = $event" />
  <ProductosDestacados @seleccionar="productoSeleccionado = $event" />
  <BeneficiosSection />
  <ProximosEventos />

  <ProductoModal v-if="productoSeleccionado" :producto="productoSeleccionado" @cerrar="productoSeleccionado = null" />
</template>
