<script setup lang="ts">
import { ref } from 'vue'

const emits = defineEmits<{
  sendMessage: [text: string]
}>()

const message = ref('')

const sendMessage = () => {
  if (!message.value) return
  emits('sendMessage', message.value)
  message.value = ''
}
</script>

<template>
  <div class="caja">
    <input v-model="message" type="text" class="input" placeholder="Escribe tu pregunta..."
      aria-label="Escribe tu pregunta" @keypress.enter="sendMessage" />
    <button class="btn-primario btn-sm" @click="sendMessage">Enviar</button>
  </div>
</template>

<style scoped>
.caja { display: flex; gap: 8px; padding: 12px; border-top: 1px solid #222; }
</style>
