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

  const getCollectionDocRef = (collectionName: 'carts' | 'favorites' | 'addresses') => {
    if (!user.value || !$firebaseDb) return null
    return doc($firebaseDb, collectionName, user.value.uid)
  }

  // Firestore'dan users, carts, favorites ve addresses koleksiyonlarını yükle
  async function loadUserData() {
    const userDocRef = getUserDocRef()
    const cartDocRef = getCollectionDocRef('carts')
    const favDocRef = getCollectionDocRef('favorites')
    const addrDocRef = getCollectionDocRef('addresses')

    if (!userDocRef || !cartDocRef || !favDocRef || !addrDocRef) return

    loading.value = true
    try {
      const [userSnap, cartSnap, favSnap, addrSnap] = await Promise.all([
        getDoc(userDocRef),
        getDoc(cartDocRef),
        getDoc(favDocRef),
        getDoc(addrDocRef)
      ])

      const userData = userSnap.exists() ? userSnap.data() : {}

      // Profil
      profile.value = {
        firstName: userData.profile?.firstName ?? '',
        lastName: userData.profile?.lastName ?? '',
        phone: userData.profile?.phone ?? ''
      }

      // Sepet: Önce carts koleksiyonuna bak, yoksa users içinden taşı
      if (cartSnap.exists() && Array.isArray(cartSnap.data().items)) {
        cart.value = cartSnap.data().items
      } else if (Array.isArray(userData.cart)) {
        cart.value = userData.cart
        await setDoc(cartDocRef, {
          userId: user.value!.uid,
          items: cart.value,
          updatedAt: new Date().toISOString()
        }, { merge: true })
      } else {
        cart.value = []
      }

      // Favoriler: Önce favorites koleksiyonuna bak, yoksa users içinden taşı
      if (favSnap.exists() && Array.isArray(favSnap.data().items)) {
        favorites.value = favSnap.data().items
      } else if (Array.isArray(userData.favorites)) {
        favorites.value = userData.favorites
        await setDoc(favDocRef, {
          userId: user.value!.uid,
          items: favorites.value,
          updatedAt: new Date().toISOString()
        }, { merge: true })
      } else {
        favorites.value = []
      }

      // Adresler: Önce addresses koleksiyonuna bak, yoksa users içinden taşı
      if (addrSnap.exists() && Array.isArray(addrSnap.data().items)) {
        addresses.value = addrSnap.data().items
      } else if (Array.isArray(userData.addresses)) {
        addresses.value = userData.addresses
        await setDoc(addrDocRef, {
          userId: user.value!.uid,
          items: addresses.value,
          updatedAt: new Date().toISOString()
        }, { merge: true })
      } else {
        addresses.value = []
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

  // Adres listesini addresses kök koleksiyonuna kaydet
  async function saveAddressesToDb() {
    const addrDocRef = getCollectionDocRef('addresses')
    if (!addrDocRef) return

    await setDoc(
      addrDocRef,
      {
        userId: user.value!.uid,
        items: addresses.value,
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

  // Sepet kaydet (carts kök koleksiyonu)
  async function saveCart() {
    const cartDocRef = getCollectionDocRef('carts')
    if (!cartDocRef) return

    await setDoc(
      cartDocRef,
      {
        userId: user.value!.uid,
        items: cart.value,
        updatedAt: new Date().toISOString()
      },
      { merge: true }
    )
  }

  // Favori kaydet (favorites kök koleksiyonu)
  async function saveFavorites() {
    const favDocRef = getCollectionDocRef('favorites')
    if (!favDocRef) return

    await setDoc(
      favDocRef,
      {
        userId: user.value!.uid,
        items: favorites.value,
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