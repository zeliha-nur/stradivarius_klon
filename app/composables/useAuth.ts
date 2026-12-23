import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
  type User
} from 'firebase/auth'

export const useAuth = () => {
  const { $firebaseAuth } = useNuxtApp()
  const user = useState<User | null>('auth-user', () => null)
  const authReady = useState<boolean>('auth-ready', () => false)

  if (import.meta.client && $firebaseAuth && !authReady.value) {
    onAuthStateChanged($firebaseAuth, (firebaseUser) => {
      user.value = firebaseUser
      authReady.value = true
    })
  }

  async function login(email: string, password: string) {
    const res = await signInWithEmailAndPassword($firebaseAuth, email, password)
    user.value = res.user
    return res.user
  }

  async function register(email: string, password: string, displayName?: string) {
    const res = await createUserWithEmailAndPassword($firebaseAuth, email, password)
    if (displayName) {
      await updateProfile(res.user, { displayName })
    }
    user.value = res.user
    return res.user
  }

  async function logout() {
    await signOut($firebaseAuth)
    user.value = null
  }

  return {
    user,
    authReady,
    isLoggedIn: computed(() => !!user.value),
    login,
    register,
    logout
  }
}