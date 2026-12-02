<script setup lang="ts">
import type { Producto } from '../interfaces/producto.interface'
import { useSesion } from '../composables/useSesion'
import { formatearPrecio } from '../helpers/formato'

interface Props {
  producto: Producto
}
defineProps<Props>()

// Avisa al padre cuál producto se eligio
const emits = defineEmits<{
  seleccionar: [producto: Producto]
}>()

const { usuarioActual } = useSesion()
</script>

<template>
  <article class="tarjeta-producto">
    <div class="imagen" @click="emits('seleccionar', producto)">
      <img :src="producto.imagenes[0]" :alt="producto.nombre" />
      <span class="etiqueta" :class="producto.disponible ? 'etiqueta-blanca' : 'etiqueta-gris'">
        {{ producto.disponible ? 'Disponible' : 'Agotado' }}
      </span>
    </div>
    <div class="info">
      <h4>{{ producto.nombre }}</h4>
      <p>{{ formatearPrecio(producto.precio) }}</p>
      <button v-if="usuarioActual" class="btn-primario btn-sm btn-bloque" @click="emits('seleccionar', producto)">
        Comprar
      </button>
    </div>
  </article>
</template>

<style scoped>
.tarjeta-producto { background-color: var(--gris-fondo); border: 1px solid #1c1c1c; }
.imagen { position: relative; aspect-ratio: 4 / 5; max-height: 380px; overflow: hidden; cursor: pointer; }
.imagen img { width: 100%; height: 100%; object-fit: cover; display: block; }
.imagen .etiqueta { position: absolute; top: 12px; left: 12px; }
.info { padding: 18px; text-align: center; }
.info h4 { margin: 0 0 6px; font-size: 1.15rem; font-family: var(--fuente-titulos); }
.info p { margin: 0 0 12px; color: var(--gris-texto); }
</style>
