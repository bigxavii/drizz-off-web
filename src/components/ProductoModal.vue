<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import type { Producto } from '../interfaces/producto.interface'
import { useCarrito } from '../composables/useCarrito'
import { useSesion } from '../composables/useSesion'
import { formatearPrecio } from '../helpers/formato'

interface Props {
  producto: Producto
}
const props = defineProps<Props>()
const emits = defineEmits<{
  cerrar: []
}>()

const route = useRoute()
const router = useRouter()
const { agregarAlCarrito } = useCarrito()
const { usuarioActual } = useSesion()

// Lo que elige la persona antes de agregar
const imagenActual = ref(props.producto.imagenes[0])
const tallaElegida = ref(props.producto.tallas.find(t => !props.producto.tallasAgotadas.includes(t)) ?? '')
const colorElegido = ref(props.producto.colores[0] ?? '')
const cantidad = ref(1)

const sumar = () => { cantidad.value++ }
const restar = () => { if (cantidad.value > 1) cantidad.value-- }

const agregar = () => {
  agregarAlCarrito(props.producto, tallaElegida.value, colorElegido.value, cantidad.value)
  emits('cerrar')
}

const irALogin = () => {
  router.push({ name: 'login', query: { redirect: `${route.path}?producto=${props.producto.id}` } })
}
</script>

<template>
  <div class="overlay-modal" @click.self="emits('cerrar')">
    <div class="modal-producto">
      <button class="btn-icono btn-cerrar-modal" aria-label="Cerrar" @click="emits('cerrar')">✕</button>

      <!-- Columna 1: fotos -->
      <div class="galeria">
        <img :src="imagenActual" :alt="producto.nombre" class="foto" />
        <div v-if="producto.imagenes.length > 1" class="miniaturas">
          <img v-for="img in producto.imagenes" :key="img" :src="img" :alt="producto.nombre"
            :class="{ activa: imagenActual === img }" @click="imagenActual = img" />
        </div>
      </div>

      <!-- Columna 2: información y opciones -->
      <div class="info">
        <h2>{{ producto.nombre }}</h2>
        <p class="precio">{{ formatearPrecio(producto.precio) }}</p>
        <p class="texto-gris">{{ producto.estilo }} | {{ producto.gramaje }}</p>
        <p class="descripcion">{{ producto.descripcion }}</p>

        <p class="titulo-opcion">Talla:</p>
        <div class="opciones">
          <button v-for="talla in producto.tallas" :key="talla" class="btn-opcion"
            :class="{ activa: tallaElegida === talla }"
            :disabled="producto.tallasAgotadas.includes(talla)"
            @click="tallaElegida = talla">
            {{ talla }}
          </button>
        </div>

        <p class="titulo-opcion">Color:</p>
        <div class="opciones">
          <button v-for="color in producto.colores" :key="color" class="btn-opcion"
            :class="{ activa: colorElegido === color }" @click="colorElegido = color">
            {{ color }}
          </button>
        </div>

        <p class="titulo-opcion">Cantidad:</p>
        <div class="cantidad">
          <button class="btn-icono" aria-label="Quitar uno" @click="restar">−</button>
          <span>{{ cantidad }}</span>
          <button class="btn-icono" aria-label="Agregar uno" @click="sumar">+</button>
        </div>

        <button v-if="usuarioActual" class="btn-primario btn-bloque" :disabled="!producto.disponible" @click="agregar">
          {{ producto.disponible ? 'Agregar al carrito' : 'Agotado' }}
        </button>
        <button v-else class="btn-secundario btn-bloque" @click="irALogin">Inicia sesión para comprar</button>

        <ul class="caracteristicas">
          <li v-for="c in producto.caracteristicas" :key="c">{{ c }}</li>
        </ul>
      </div>
    </div>
  </div>
</template>

<style scoped>
.modal-producto {
  position: relative; display: grid; grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
  width: 100%; max-width: 1000px; max-height: 90vh;
  background: var(--negro); border: 1px solid #333;
}
.galeria { padding: 20px; background: #0b0b0b; }
.foto { width: 100%; max-height: 70vh; object-fit: contain; display: block; }
.miniaturas { display: flex; gap: 8px; margin-top: 10px; overflow-x: auto; }
.miniaturas img { width: 60px; height: 60px; object-fit: cover; cursor: pointer; border: 2px solid transparent; opacity: 0.6; }
.miniaturas img.activa { opacity: 1; border-color: var(--blanco); }

.info { padding: 30px; overflow-y: auto; max-height: 90vh; }
.info h2 { margin: 0 40px 6px 0; font-family: var(--fuente-titulos); font-size: 1.9rem; }
.precio { font-size: 1.3rem; font-weight: bold; margin: 0; }
.descripcion { color: #bbb; line-height: 1.6; }
.titulo-opcion { margin: 18px 0 8px; font-size: 0.85rem; color: var(--gris-texto); text-transform: uppercase; }
.opciones { display: flex; flex-wrap: wrap; gap: 8px; }
.cantidad { display: flex; align-items: center; gap: 16px; margin-bottom: 24px; }
.cantidad span { font-weight: bold; min-width: 20px; text-align: center; }
.caracteristicas { color: #aaa; line-height: 1.6; padding-left: 18px; font-size: 0.9rem; margin-top: 24px; }

@media (max-width: 800px) {
  .modal-producto { grid-template-columns: minmax(0, 1fr); overflow-y: auto; }
  .foto { max-height: 45vh; }
  .info { max-height: none; overflow: visible; padding: 20px; }
}
</style>
