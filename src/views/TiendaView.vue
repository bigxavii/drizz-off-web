<script setup lang="ts">
import { ref, computed, watch, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import { useProductos } from '../composables/useProductos'
import { useCategorias } from '../composables/useCategorias'
import ProductoCard from '../components/ProductoCard.vue'
import ProductoModal from '../components/ProductoModal.vue'
import type { Producto } from '../interfaces/producto.interface'

interface Props {
  categoria?: string
}
const props = defineProps<Props>()

const { productos } = useProductos()
const { categorias } = useCategorias()

const busqueda = ref('')

const secciones = computed(() => {
  const lista = props.categoria ? categorias.value.filter(c => c.slug === props.categoria) : categorias.value
  return lista.map(c => ({
    categoria: c,
    productos: productos.value.filter(p =>
      p.categoria === c.slug && p.nombre.toLowerCase().includes(busqueda.value.toLowerCase())),
  }))
})

const productoSeleccionado = ref<Producto | null>(null)

const route = useRoute()
const abrirProductoDeLaDireccion = () => {
  const id = Number(route.query.producto)
  const encontrado = productos.value.find(p => p.id === id)
  if (encontrado) productoSeleccionado.value = encontrado
}
onMounted(abrirProductoDeLaDireccion)
watch(productos, abrirProductoDeLaDireccion)
</script>

<template>
  <section class="seccion">
    <h1 class="titulo-seccion">TIENDA</h1>

    <nav class="categorias" aria-label="Categorías">
      <RouterLink to="/tienda" class="btn-opcion" :class="{ activa: !props.categoria }">Todo</RouterLink>
      <RouterLink v-for="c in categorias" :key="c.slug" class="btn-opcion" active-class="activa"
        :to="{ name: 'tiendaCategoria', params: { categoria: c.slug } }">
        {{ c.nombre }}
      </RouterLink>
    </nav>

    <input v-model="busqueda" type="search" class="input buscador" placeholder="Buscar producto..." aria-label="Buscar producto">

    <div v-for="s in secciones" :key="s.categoria.slug" class="bloque">
      <h2 class="titulo-bloque">{{ s.categoria.nombre.toUpperCase() }}</h2>
      <p v-if="s.productos.length === 0" class="vacio">No hay productos.</p>
      <div class="grid-tienda">
        <ProductoCard v-for="item in s.productos" :key="item.id" :producto="item" @seleccionar="productoSeleccionado = $event" />
      </div>
    </div>

    <ProductoModal v-if="productoSeleccionado" :producto="productoSeleccionado" @cerrar="productoSeleccionado = null" />
  </section>
</template>

<style scoped>
.categorias { display: flex; justify-content: center; gap: 10px; flex-wrap: wrap; margin-bottom: 24px; }
.buscador { display: block; max-width: 1100px; margin: 0 auto 40px; }
.bloque { max-width: 1100px; margin: 0 auto 60px; }
.titulo-bloque { font-family: var(--fuente-titulos); font-size: 1.4rem; border-bottom: 1px solid #222; padding-bottom: 10px; margin: 0 0 24px; }
.grid-tienda { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 24px; }
</style>
