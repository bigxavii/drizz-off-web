<script setup lang="ts">
interface Props {
  message: string
  itsMine: boolean
}
defineProps<Props>()
</script>

<template>
  <div :class="itsMine ? 'mio' : 'asistente'">{{ message }}</div>
</template>

<style scoped>
.mio, .asistente { padding: 10px 14px; max-width: 80%; line-height: 1.5; white-space: pre-line; }
.mio { align-self: flex-end; background: var(--blanco); color: #000; }
.asistente { align-self: flex-start; background: #1c1c1c; }
</style>
