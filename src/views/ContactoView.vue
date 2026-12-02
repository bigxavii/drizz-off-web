<script setup lang="ts">
import { ref } from 'vue'
import ChatAyuda from '../components/chat/ChatAyuda.vue'
import { useSitio } from '../composables/useSitio'

const { sitio } = useSitio()

// Formulario de contacto
const nombre = ref('')
const correo = ref('')
const mensaje = ref('')
const enviado = ref(false)

const enviar = () => {
  if (nombre.value && correo.value && mensaje.value) enviado.value = true
}
</script>

<template>
  <section class="seccion">
    <h1 class="titulo-seccion">CONTACTO</h1>
    <p class="subtitulo-seccion">Escríbenos o resuelve tus dudas en el chat.</p>

    <div class="grid-contacto">
      <div>
        <form v-if="!enviado" class="formulario" @submit.prevent="enviar">
          <label class="campo">Nombre <input v-model="nombre" class="input" required></label>
          <label class="campo">Correo <input v-model="correo" type="email" class="input" required></label>
          <label class="campo">Mensaje <textarea v-model="mensaje" class="input" required></textarea></label>
          <button type="submit" class="btn-primario">Enviar mensaje</button>
        </form>
        <p v-else class="exito">¡Gracias, {{ nombre }}! Te responderemos a {{ correo }}.</p>

        <div v-if="sitio" class="datos">
          <p>{{ sitio.contacto.ciudad }}</p>
          <p>{{ sitio.contacto.horario }}</p>
          <p v-if="sitio.contacto.correo">{{ sitio.contacto.correo }}</p>
          <a :href="sitio.contacto.redes.instagram" target="_blank">Instagram</a>
          <a :href="sitio.contacto.redes.tiktok" target="_blank">TikTok</a>
          <a :href="sitio.contacto.redes.facebook" target="_blank">Facebook</a>
        </div>
      </div>

      <ChatAyuda />
    </div>
  </section>
</template>

<style scoped>
.grid-contacto { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; max-width: 1000px; margin: 0 auto; align-items: start; }
.formulario { display: flex; flex-direction: column; gap: 14px; }
.datos { margin-top: 30px; }
.datos p { margin: 6px 0; color: #ccc; }
.datos a { color: var(--gris-texto); margin-right: 16px; }
.datos a:hover { color: var(--blanco); }

@media (max-width: 800px) {
  .grid-contacto { grid-template-columns: 1fr; }
}
</style>
