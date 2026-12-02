<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSesion } from '../composables/useSesion'

const route = useRoute()
const router = useRouter()
const { registrar } = useSesion()

const nombre = ref('')
const correo = ref('')
const password = ref('')
const confirmar = ref('')
const error = ref('')

const enviar = () => {
  if (password.value !== confirmar.value) {
    error.value = 'Las contraseñas no coinciden.'
    return
  }
  error.value = registrar(nombre.value, correo.value, password.value)
  if (error.value === '') {
    const destino = typeof route.query.redirect === 'string' ? route.query.redirect : '/perfil'
    router.push(destino)
  }
}
</script>

<template>
  <section class="seccion">
    <h1 class="titulo-seccion">CREAR CUENTA</h1>
    <p class="subtitulo-seccion">Regístrate con tu correo electrónico.</p>

    <form class="formulario" @submit.prevent="enviar">
      <label class="campo">Nombre <input v-model="nombre" class="input" required></label>
      <label class="campo">Correo <input v-model="correo" type="email" class="input" required></label>
      <label class="campo">Contraseña (mínimo 4 caracteres) <input v-model="password" type="password" class="input" required></label>
      <label class="campo">Confirmar contraseña <input v-model="confirmar" type="password" class="input" required></label>
      <p v-if="error" class="error">{{ error }}</p>
      <button type="submit" class="btn-primario btn-bloque">Registrarme</button>
      <p>¿Ya tienes cuenta? <RouterLink :to="{ name: 'login', query: route.query }">Inicia sesión</RouterLink></p>
    </form>
  </section>
</template>

<style scoped>
.formulario { max-width: 400px; margin: 0 auto; display: flex; flex-direction: column; gap: 16px; }
.formulario a { color: var(--blanco); }
</style>
