import { doc, getDoc, setDoc } from 'firebase/firestore'

export interface CartItem {
  id: string | number
  slug: string
  name: string
  price: number
  image?: string
  size?: string
  color?: string
  quantity: number
}

export const useUserData = () => {
  const { $firebaseDb } = useNuxtApp()
  const { user } = useAuth()

  const cart = useState<CartItem[]>('user-cart', () => [])
  const favorites = useState<Array<string | number>>('user-favorites', () => [])
  const loading = useState<boolean>('user-data-loading', () => false)
  const initializedForUid = useState<string | null>('user-data-uid', () => null)

  const getUserDocRef = () => {
    if (!user.value || !$firebaseDb) return null
    return doc($firebaseDb, 'users', user.value.uid)
  }

  // Firestore'dan kullanıcının sepet ve favorilerini yükle
  async function loadUserData() {
    const docRef = getUserDocRef()
    if (!docRef) return

    loading.value = true
    try {
      const snap = await getDoc(docRef)
      if (snap.exists()) {
        const data = snap.data()
        cart.value = Array.isArray(data.cart) ? data.cart : []
        favorites.value = Array.isArray(data.favorites) ? data.favorites : []
      } else {
        cart.value = []
        favorites.value = []
      }
      initializedForUid.value = user.value?.uid ?? null
    } catch (err) {
      console.error('loadUserData error:', err)
    } finally {
      loading.value = false
    }
  }

  // Sadece sepeti Firestore'a kaydet (favorileri ezmez)
  async function saveCart() {
    const docRef = getUserDocRef()
    if (!docRef) return

    await setDoc(
      docRef,
      {
        cart: cart.value,
        updatedAt: new Date().toISOString()
      },
      { merge: true }
    )
  }

  // Sadece favorileri Firestore'a kaydet (sepeti ezmez)
  async function saveFavorites() {
    const docRef = getUserDocRef()
    if (!docRef) return

    await setDoc(
      docRef,
      {
        favorites: favorites.value,
        updatedAt: new Date().toISOString()
      },
      { merge: true }
    )
  }

  // Sepete ekle
  async function addToCart(item: CartItem) {
    const existing = cart.value.find(
      (i) => i.id === item.id && i.size === item.size && i.color === item.color
    )
    if (existing) {
      existing.quantity += item.quantity
    } else {
      cart.value.push({ ...item })
    }
    await saveCart()
  }

  // Sepetten çıkar
  async function removeFromCart(id: string | number, size?: string, color?: string) {
    cart.value = cart.value.filter(
      (i) => !(i.id === id && i.size === size && i.color === color)
    )
    await saveCart()
  }

  // Favori ekle / çıkar
  async function toggleFavorite(productId: string | number) {
    const idStr = String(productId)
    const exists = favorites.value.some((id) => String(id) === idStr)

    if (exists) {
      favorites.value = favorites.value.filter((id) => String(id) !== idStr)
    } else {
      favorites.value = [...favorites.value, productId]
    }

    try {
      await saveFavorites()
    } catch (err) {
      console.error('Favori kaydedilemedi:', err)
    }
  }

  const isFavorite = (productId: string | number) =>
    favorites.value.some((id) => String(id) === String(productId))

  const cartCount = computed(() =>
    cart.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const cartTotal = computed(() =>
    cart.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  // Kullanıcı giriş yaptığında verileri sadece BİR KEZ çek, çıkışta temizle
  if (import.meta.client) {
    watch(
      () => user.value?.uid,
      (uid) => {
        if (uid && initializedForUid.value !== uid) {
          loadUserData()
        } else if (!uid) {
          initializedForUid.value = null
          cart.value = []
          favorites.value = []
        }
      },
      { immediate: true }
    )
  }

  return {
    cart,
    favorites,
    loading,
    cartCount,
    cartTotal,
    loadUserData,
    addToCart,
    removeFromCart,
    toggleFavorite,
    isFavorite
  }
}