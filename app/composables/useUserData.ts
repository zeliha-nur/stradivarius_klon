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

export interface UserProfile {
  firstName: string
  lastName: string
  phone: string
}

export interface UserAddress {
  id: string
  title: string
  addressLine: string
  postalCode: string
  city: string
  type: 'address' | 'store' | 'pickup'
  isBilling: boolean
}

export const useUserData = () => {
  const { $firebaseDb } = useNuxtApp()
  const { user } = useAuth()

  const cart = useState<CartItem[]>('user-cart', () => [])
  const favorites = useState<Array<string | number>>('user-favorites', () => [])
  const profile = useState<UserProfile>('user-profile', () => ({
    firstName: '',
    lastName: '',
    phone: ''
  }))
  const addresses = useState<UserAddress[]>('user-addresses', () => [])
  const loading = useState<boolean>('user-data-loading', () => false)
  const initializedForUid = useState<string | null>('user-data-uid', () => null)

  const getUserDocRef = () => {
    if (!user.value || !$firebaseDb) return null
    return doc($firebaseDb, 'users', user.value.uid)
  }

  // Firestore'dan kullanıcının sepet, favori, profil ve adres bilgilerini yükle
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
        addresses.value = Array.isArray(data.addresses) ? data.addresses : []
        profile.value = {
          firstName: data.profile?.firstName ?? '',
          lastName: data.profile?.lastName ?? '',
          phone: data.profile?.phone ?? ''
        }
      } else {
        cart.value = []
        favorites.value = []
        addresses.value = []
        profile.value = { firstName: '', lastName: '', phone: '' }
      }
      initializedForUid.value = user.value?.uid ?? null
    } catch (err) {
      console.error('loadUserData error:', err)
    } finally {
      loading.value = false
    }
  }

  // Profil kaydet
  async function saveProfile(newProfile: Partial<UserProfile>) {
    const docRef = getUserDocRef()
    if (!docRef) return

    const updated: UserProfile = {
      firstName: (newProfile.firstName ?? profile.value.firstName).trim(),
      lastName: (newProfile.lastName ?? profile.value.lastName).trim(),
      phone: (newProfile.phone ?? profile.value.phone).trim()
    }

    profile.value = updated
    await setDoc(
      docRef,
      {
        profile: updated,
        updatedAt: new Date().toISOString()
      },
      { merge: true }
    )
  }

  // Adres listesini Firestore'a kaydet
  async function saveAddressesToDb() {
    const docRef = getUserDocRef()
    if (!docRef) return

    await setDoc(
      docRef,
      {
        addresses: addresses.value,
        updatedAt: new Date().toISOString()
      },
      { merge: true }
    )
  }

  // Yeni adres ekle veya mevcut adresi güncelle
  async function saveAddress(addr: Omit<UserAddress, 'id'> & { id?: string }) {
    const existingIdx = addr.id
      ? addresses.value.findIndex((a) => a.id === addr.id)
      : -1

    let nextAddresses = [...addresses.value]

    // Eğer yeni kayıt fatura adresi ise diğerlerinin fatura işaretini kaldır
    if (addr.isBilling) {
      nextAddresses = nextAddresses.map((a) => ({ ...a, isBilling: false }))
    }

    if (existingIdx > -1) {
      nextAddresses[existingIdx] = {
        ...addr,
        id: addr.id!
      }
    } else {
      nextAddresses.push({
        ...addr,
        id: `addr_${Date.now()}`
      })
    }

    addresses.value = nextAddresses
    await saveAddressesToDb()
  }

  // Adres sil
  async function deleteAddress(id: string) {
    addresses.value = addresses.value.filter((a) => a.id !== id)
    await saveAddressesToDb()
  }

  // Sepet kaydet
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

  // Favori kaydet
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

  async function removeFromCart(id: string | number, size?: string, color?: string) {
    cart.value = cart.value.filter(
      (i) => !(i.id === id && i.size === size && i.color === color)
    )
    await saveCart()
  }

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
          addresses.value = []
          profile.value = { firstName: '', lastName: '', phone: '' }
        }
      },
      { immediate: true }
    )
  }

  return {
    cart,
    favorites,
    profile,
    addresses,
    loading,
    cartCount,
    cartTotal,
    loadUserData,
    saveProfile,
    saveAddress,
    deleteAddress,
    addToCart,
    removeFromCart,
    toggleFavorite,
    isFavorite
  }
}