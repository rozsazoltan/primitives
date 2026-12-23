<script setup lang="ts">
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useSessionStore } from '../stores/session'

const route = useRoute()
const router = useRouter()
const session = useSessionStore()
const name = ref('')
const redirectAllowlist = ['board'] as const

type RedirectName = typeof redirectAllowlist[number]

function isAllowedRedirect(value: unknown): value is RedirectName {
  return typeof value === 'string' && (redirectAllowlist as readonly string[]).includes(value)
}

function submit(): void {
  if (!name.value.trim()) return
  session.signIn()
  const requested = route.query.redirect
  const target = isAllowedRedirect(requested)
    ? requested
    : 'board'
  void router.push({ name: target })
}
</script>

<template>
  <form @submit.prevent="submit">
    <label>
      Name
      <input v-model="name" autocomplete="username" required>
    </label>
    <button type="submit">Sign in</button>
  </form>
</template>
