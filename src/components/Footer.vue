<script setup lang="ts">
import { ref } from 'vue'
import { useSitio } from '../composables/useSitio'

// Redes sociales desde public/data/sitio.json -> "contacto"
const { sitio } = useSitio()

const correoSuscripcion = ref('')
const suscrito = ref(false)
</script>

<template>
  <footer class="footer bg-oscuro">
    <div class="grid-footer">
      <div>
        <p class="logo">DRIZZ OFF</p>
        <p class="eslogan">The Underdog Brand.</p>
        <div v-if="sitio" class="redes">
          <a :href="sitio.contacto.redes.instagram" target="_blank">Instagram</a>
          <a :href="sitio.contacto.redes.tiktok" target="_blank">TikTok</a>
          <a :href="sitio.contacto.redes.facebook" target="_blank">Facebook</a>
        </div>
      </div>

      <div class="columna">
        <h4>EXPLORA</h4>
        <RouterLink to="/tienda">Tienda</RouterLink>
        <RouterLink to="/otros">Multimedia</RouterLink>
        <RouterLink to="/nosotros">Nosotros</RouterLink>
        <RouterLink to="/eventos">Eventos</RouterLink>
        <RouterLink to="/como-comprar">Cómo comprar</RouterLink>
        <RouterLink to="/contacto">Contacto</RouterLink>
      </div>

      <div>
        <h4>ÚNETE A LA LEGIÓN</h4>
        <form v-if="!suscrito" class="suscripcion" @submit.prevent="suscrito = true">
          <input v-model="correoSuscripcion" type="email" class="input" placeholder="Tu correo electrónico" required>
          <button type="submit" class="btn-primario btn-sm">Suscribirme</button>
        </form>
        <p v-else class="texto-gris">Te avisaremos de nuevos drops a: {{ correoSuscripcion }}</p>
      </div>
    </div>
    <p class="copyright">© 2026 Drizz Off. Todos los derechos reservados.</p>
  </footer>
</template>

<style scoped>
.footer { padding: 70px 5% 30px; border-top: 1px solid #1a1a1a; }
.grid-footer { display: grid; grid-template-columns: repeat(auto-fit, minmax(230px, 1fr)); gap: 40px; max-width: 1100px; margin: 0 auto; }
.logo { font-family: var(--fuente-titulos); font-size: 2.2rem; margin: 0; }
.eslogan { font-family: var(--fuente-maquina); }
.redes { display: flex; gap: 16px; }
.redes a, .columna a { color: #888; text-decoration: none; }
.redes a:hover, .columna a:hover { color: var(--blanco); }
.columna { display: flex; flex-direction: column; gap: 8px; }
h4 { font-family: var(--fuente-titulos); margin: 0 0 16px; }
.suscripcion { display: flex; flex-direction: column; gap: 10px; }
.copyright { text-align: center; color: #555; font-size: 0.85rem; margin: 50px 0 0; }
</style>
