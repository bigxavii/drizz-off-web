<script setup lang="ts">
import { ref, watch } from 'vue'
import type { ChatMessage } from '../../interfaces/chat-message.interface'
import ChatBubble from './ChatBubble.vue'

interface Props {
  messages: ChatMessage[]
  escribiendo: boolean
}
const { messages } = defineProps<Props>()
const chatRef = ref<HTMLDivElement | null>(null)
watch(
  () => messages.length,
  () => {
    setTimeout(() => {
      chatRef.value?.scrollTo({ top: chatRef.value.scrollHeight, behavior: 'smooth' })
    }, 100)
  },
)
</script>

<template>
  <div ref="chatRef" class="mensajes">
    <ChatBubble v-for="message in messages" :key="message.id" :message="message.message" :its-mine="message.itsMine" />
    <p v-if="escribiendo" class="escribiendo">Escribiendo...</p>
  </div>
</template>

<style scoped>
.mensajes { display: flex; flex-direction: column; gap: 10px; padding: 16px; height: 320px; overflow-y: auto; }
.escribiendo { color: #777; font-size: 0.85rem; margin: 0; }
</style>
