<script setup lang="ts">
import ChatMessages from './ChatMessages.vue'
import MessageBox from './MessageBox.vue'
import { useChat } from '../../composables/useChat'

const { messages, escribiendo, onMessage } = useChat()
</script>

<template>
  <div class="chat">
    <p class="cabecera">ASISTENTE DRIZZ OFF</p>
    <ChatMessages :messages="messages" :escribiendo="escribiendo" />
    <MessageBox @send-message="onMessage($event)" />
  </div>
</template>

<style scoped>
.chat { border: 1px solid #333; background: var(--negro); }
.cabecera { margin: 0; padding: 12px 16px; background: var(--gris-fondo); border-bottom: 1px solid #222; font-family: var(--fuente-titulos); font-size: 0.9rem; }
</style>
