import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useSessionStore = defineStore('session', () => {
  const isAuthenticated = ref(false)
  function signIn(): void {
    isAuthenticated.value = true
  }
  function signOut(): void {
    isAuthenticated.value = false
  }
  return { isAuthenticated, signIn, signOut }
})
