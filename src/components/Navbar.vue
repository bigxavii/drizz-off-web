<script setup lang="ts">
import { ref, computed, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useCarrito } from '../composables/useCarrito'
import { useSesion } from '../composables/useSesion'
import { useCategorias } from '../composables/useCategorias'
import IconoUsuario from './IconoUsuario.vue'

const route = useRoute()
const router = useRouter()
const { totalArticulos, toggleCarrito } = useCarrito()
const { usuarioActual, esAdmin, cerrarSesion } = useSesion()
const { categorias } = useCategorias()

const showMenuTienda = ref(false)
const showMenuNosotros = ref(false)
const menuAbierto = ref(false)

const paginaDeRegreso = computed(() =>
  route.path === '/login' || route.path === '/registro' ? '/perfil' : route.fullPath)
watch(() => route.fullPath, () => { menuAbierto.value = false })

const salir = () => {
  cerrarSesion()
  router.push('/')
}
</script>

<template>
  <nav class="navbar">
    <RouterLink to="/" aria-label="Drizz Off, inicio">
      <img src="/media/marca/logo.png" alt="Drizz Off" class="logo" />
    </RouterLink>

    <div class="enlaces" :class="{ abierto: menuAbierto }">
      <RouterLink to="/">INICIO</RouterLink>
      <RouterLink to="/otros">OTROS</RouterLink>

      <div class="dropdown" @mouseenter="showMenuTienda = true" @mouseleave="showMenuTienda = false">
        <RouterLink to="/tienda">TIENDA</RouterLink>
        <div v-show="showMenuTienda" class="submenu">
          <RouterLink v-for="c in categorias" :key="c.slug" :to="{ name: 'tiendaCategoria', params: { categoria: c.slug } }">
            {{ c.nombre }}
          </RouterLink>
        </div>
      </div>

      <div class="dropdown" @mouseenter="showMenuNosotros = true" @mouseleave="showMenuNosotros = false">
        <RouterLink to="/nosotros">NOSOTROS</RouterLink>
        <div v-show="showMenuNosotros" class="submenu">
          <RouterLink :to="{ path: '/nosotros', hash: '#historia' }">Historia</RouterLink>
          <RouterLink :to="{ path: '/nosotros', hash: '#atletas' }">Atletas</RouterLink>
          <RouterLink :to="{ path: '/nosotros', hash: '#galeria' }">Galería</RouterLink>
        </div>
      </div>

      <RouterLink to="/eventos">EVENTOS</RouterLink>
      <RouterLink to="/noticias">NOTICIAS</RouterLink>
      <RouterLink to="/contacto">CONTACTO</RouterLink>

      <!-- Controles de sesión -->
      <div class="sesion">
        <RouterLink v-if="esAdmin" to="/admin/eventos" class="btn-secundario btn-sm">Admin</RouterLink>
        <template v-if="usuarioActual">
          <RouterLink to="/perfil" class="btn-secundario btn-sm"><IconoUsuario /> {{ usuarioActual.nombre }}</RouterLink>
          <button class="btn-peligro btn-sm" @click="salir">Salir</button>
        </template>
        <RouterLink v-else :to="{ name: 'login', query: { redirect: paginaDeRegreso } }" class="btn-primario btn-sm">
          <IconoUsuario /> Iniciar sesión
        </RouterLink>
      </div>
    </div>

    <!-- El carrito solo existe con sesión iniciada -->
    <button v-if="usuarioActual" class="btn-carrito" aria-label="Abrir la bolsa" @click="toggleCarrito">
      🛒 {{ totalArticulos }}
    </button>

    <button class="btn-icono hamburguesa" aria-label="Abrir menú" @click="menuAbierto = !menuAbierto">
      {{ menuAbierto ? '✕' : '☰' }}
    </button>
  </nav>
</template>

<style scoped>
.navbar { position: sticky; top: 0; z-index: 1000; display: flex; align-items: center; gap: 20px; padding: 12px 30px; background-color: var(--negro); border-bottom: 1px solid #222; }
.logo { height: 40px; display: block; }
.enlaces { flex: 1; display: flex; align-items: center; gap: 24px; }
.enlaces > a, .dropdown > a { color: #ccc; text-decoration: none; font-family: var(--fuente-titulos); font-size: 0.85rem; padding: 8px 0; border-bottom: 2px solid transparent; }
/* Link de la página actual y hover */
.enlaces a:hover, .enlaces > a.router-link-active, .dropdown > a.router-link-active { color: var(--blanco); border-bottom-color: var(--blanco); }

.dropdown { position: relative; }
.submenu { position: absolute; top: 100%; left: 0; min-width: 170px; display: flex; flex-direction: column; background: var(--gris-fondo); border: 1px solid #333; }
.submenu a { padding: 10px 14px; color: #ccc; text-decoration: none; }
.submenu a:hover { background: #222; color: var(--blanco); }

.sesion { margin-left: auto; display: flex; align-items: center; gap: 8px; }
.sesion a, .sesion button { display: inline-flex; align-items: center; gap: 6px; }
.btn-carrito { background: none; border: 1px solid #333; color: var(--blanco); padding: 8px 14px; cursor: pointer; font-weight: bold; }
.btn-carrito:hover { border-color: var(--blanco); }
.hamburguesa { display: none; font-size: 1.2rem; }

@media (max-width: 1100px) {
  .navbar { padding: 12px 18px; }
  .navbar > a:first-child { margin-right: auto; }
  .hamburguesa { display: block; }
  .enlaces {
    display: none; position: absolute; top: 100%; left: 0; right: 0;
    flex-direction: column; align-items: stretch; gap: 0; padding: 10px 18px 20px;
    background: var(--negro); border-bottom: 1px solid #222; max-height: 85vh; overflow-y: auto;
  }
  .enlaces.abierto { display: flex; }
  .enlaces > a, .dropdown > a { display: block; padding: 14px 0; border-bottom: 1px solid #1a1a1a; }
  .submenu { display: flex !important; position: static; border: none; background: none; padding-left: 14px; }
  .sesion { margin: 16px 0 0; flex-wrap: wrap; }
}
</style>
