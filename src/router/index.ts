import { createRouter, createWebHistory, type RouteRecordRaw } from 'vue-router'
import { useSesion } from '../composables/useSesion'
import type { Permiso } from '../interfaces/usuario.interface'
import Home from '../views/Home.vue'
import OtrosView from '../views/OtrosView.vue'
import TiendaView from '../views/TiendaView.vue'
import NosotrosView from '../views/NosotrosView.vue'
import EventosView from '../views/EventosView.vue'
import NoticiasView from '../views/NoticiasView.vue'
import ContactoView from '../views/ContactoView.vue'
import ComoComprarView from '../views/ComoComprarView.vue'
import LoginView from '../views/LoginView.vue'
import RegistroView from '../views/RegistroView.vue'
import PerfilView from '../views/PerfilView.vue'
import CheckoutView from '../views/CheckoutView.vue'
import AdminEventosView from '../views/AdminEventosView.vue'
import AccesoDenegadoView from '../views/AccesoDenegadoView.vue'

const routes: RouteRecordRaw[] = [
  { path: '/', name: 'home', component: Home },
  { path: '/otros', name: 'otros', component: OtrosView },
  { path: '/tienda', name: 'tienda', component: TiendaView },
  { path: '/tienda/:categoria', name: 'tiendaCategoria', component: TiendaView, props: true },
  { path: '/nosotros', name: 'nosotros', component: NosotrosView },
  { path: '/eventos', name: 'eventos', component: EventosView },
  { path: '/noticias', name: 'noticias', component: NoticiasView },
  { path: '/contacto', name: 'contacto', component: ContactoView },
  { path: '/como-comprar', name: 'comoComprar', component: ComoComprarView },
  { path: '/login', name: 'login', component: LoginView },
  { path: '/registro', name: 'registro', component: RegistroView },

  { path: '/perfil', name: 'perfil', component: PerfilView, meta: { permiso: 'perfil:ver' } },
  { path: '/checkout', name: 'checkout', component: CheckoutView, meta: { permiso: 'tienda:comprar' } },
  { path: '/admin/eventos', name: 'adminEventos', component: AdminEventosView, meta: { permiso: 'admin:eventos' } },

  { path: '/acceso-denegado', name: 'accesoDenegado', component: AccesoDenegadoView },
  { path: '/:pathMatch(.*)*', redirect: '/' },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to) {
    if (to.hash) return { el: to.hash, top: 80 }
    return { top: 0 }
  },
})

router.beforeEach((to) => {
  const permiso = to.meta.permiso as Permiso | undefined
  if (!permiso) return true

  const { usuarioActual, tienePermiso } = useSesion()
  if (!usuarioActual.value) return { name: 'login', query: { redirect: to.fullPath } }
  if (!tienePermiso(permiso)) return { name: 'accesoDenegado' }
  return true
})

export default router
