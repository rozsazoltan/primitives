<script setup lang="ts">
import { computed } from 'vue'

const props = withDefaults(
  defineProps<{
    title: string
    state?: 'idle' | 'loading' | 'ready' | 'error'
    detail?: string
  }>(),
  {
    state: 'idle',
    detail: '',
  },
)

const emit = defineEmits<{
  (event: 'retry'): void
}>()

const label = computed(() => {
  switch (props.state) {
    case 'loading':
      return 'Loading...'
    case 'ready':
      return 'Ready'
    case 'error':
      return 'Failed'
    default:
      return 'Waiting'
  }
})
</script>

<template>
  <section :data-state="props.state" aria-live="polite">
    <h2>{{ props.title }}</h2>
    <p data-test="label">{{ label }}</p>
    <p v-if="props.detail" data-test="detail">{{ props.detail }}</p>
    <button v-if="props.state === 'error'" type="button" @click="emit('retry')">
      Retry
    </button>
  </section>
</template>
