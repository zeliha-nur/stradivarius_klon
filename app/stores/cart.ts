import { defineStore } from 'pinia'
import { computed, ref, watch } from 'vue'
import { doc, getDoc, setDoc } from 'firebase/firestore'
import type { CartItem } from '../types'

export const useCartStore = defineStore('cart', () => {
  const items = ref<CartItem[]>([])
  const loading = ref(false)

  const { $firebaseDb } = useNuxtApp()
  const { user } = useAuth()

  const totalItems = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0)
  )

  const totalPrice = computed(() =>
    items.value.reduce((sum, item) => sum + item.price * item.quantity, 0)
  )

  function getUserDocRef() {
    if (!user.value || !$firebaseDb) return null
    return doc($firebaseDb, 'users', user.value.uid)
  }

  async function loadFromFirestore() {
    const docRef = getUserDocRef()
    if (!docRef) return

    loading.value = true
    try {
      const snap = await getDoc(docRef)
      if (snap.exists()) {
        const data = snap.data()
        items.value = Array.isArray(data.cart) ? data.cart : []
      }
    } catch (err) {
      console.error('Sepet yüklenirken hata:', err)
    } finally {
      loading.value = false
    }
  }

  async function saveToFirestore() {
    const docRef = getUserDocRef()
    if (!docRef) return

    try {
      await setDoc(
        docRef,
        {
          cart: items.value,
          updatedAt: new Date().toISOString()
        },
        { merge: true }
      )
    } catch (err) {
      console.error('Sepet kaydedilirken hata:', err)
    }
  }

  function addItem(newItem: CartItem) {
    const existing = items.value.find(
      (item) =>
        item.productId === newItem.productId &&
        item.color === newItem.color &&
        item.size === newItem.size
    )
    if (existing) {
      existing.quantity += newItem.quantity
    } else {
      items.value.push({ ...newItem })
    }
    saveToFirestore()
  }

  function removeItem(productId: string, color: string, size: string) {
    items.value = items.value.filter(
      (item) =>
        !(item.productId === productId && item.color === color && item.size === size)
    )
    saveToFirestore()
  }

  function clearCart() {
    items.value = []
    saveToFirestore()
  }

  // Kullanıcı giriş yaptığında Firestore'dan sepeti çek, çıkışta temizle
  if (import.meta.client) {
    watch(
      () => user.value?.uid,
      (uid) => {
        if (uid) {
          loadFromFirestore()
        } else {
          items.value = []
        }
      },
      { immediate: true }
    )
  }

  return {
    items,
    loading,
    totalItems,
    totalPrice,
    addItem,
    removeItem,
    clearCart
  }
})