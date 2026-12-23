<script setup lang="ts">
import { RouterLink, RouterView, useRouter } from 'vue-router'
import { useSessionStore } from './stores/session'

const router = useRouter()
const session = useSessionStore()

function signOut(): void {
  session.signOut()
  void router.push({ name: 'login' })
}
</script>

<template>
  <header>
    <RouterLink to="/board">Board</RouterLink>
    <button v-if="session.isAuthenticated" type="button" @click="signOut">Sign out</button>
  </header>
  <RouterView />
</template>
