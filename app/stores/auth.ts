import { defineStore } from 'pinia'

export interface AuthUserState {
  uid: string
  email: string | null
  displayName: string | null
}

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AuthUserState | null>(null)
  const loading = ref(false)
  const isAuthenticated = computed(() => user.value !== null)

  function setUser(nextUser: AuthUserState | null) {
    user.value = nextUser
  }

  function setLoading(value: boolean) {
    loading.value = value
  }

  function clearUser() {
    user.value = null
  }

  return { user, loading, isAuthenticated, setUser, setLoading, clearUser }
})