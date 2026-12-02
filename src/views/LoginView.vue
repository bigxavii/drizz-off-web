<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSesion } from '../composables/useSesion'

const route = useRoute()
const router = useRouter()
const { iniciarSesion } = useSesion()

const correo = ref('')
const password = ref('')
const error = ref('')

const enviar = () => {
  error.value = iniciarSesion(correo.value, password.value)
  if (error.value === '') {
    const destino = typeof route.query.redirect === 'string' ? route.query.redirect : '/perfil'
    router.push(destino)
  }
}
</script>

<template>
  <section class="seccion">
    <h1 class="titulo-seccion">INICIAR SESIÓN</h1>
    <p class="subtitulo-seccion">Entra para comprar, reservar eventos y ver tu historial.</p>

    <form class="formulario" @submit.prevent="enviar">
      <label class="campo">Correo <input v-model="correo" type="email" class="input" required></label>
      <label class="campo">Contraseña <input v-model="password" type="password" class="input" required></label>
      <p v-if="error" class="error">{{ error }}</p>
      <button type="submit" class="btn-primario btn-bloque">Entrar</button>
      <p>¿No tienes cuenta? <RouterLink :to="{ name: 'registro', query: route.query }">Regístrate</RouterLink></p>
    </form>
  </section>
</template>

<style scoped>
.formulario { max-width: 400px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; }
.formulario a { color: var(--blanco); }
</style>
