<script setup lang="ts">
import { useCartStore } from '../stores/cart'

const cartStore = useCartStore()
</script>

<template>
  <div class="account-layout-wrapper">
    <header class="site-header is-solid">
      <div class="header-left">
        <NuxtLink to="/" class="menu-btn" aria-label="Ana sayfa">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <line x1="3" y1="6" x2="21" y2="6" />
            <line x1="3" y1="12" x2="21" y2="12" />
            <line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </NuxtLink>

        <NuxtLink to="/" class="header-logo">
          <svg class="header-emblem" viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <line x1="50" y1="10" x2="50" y2="150" />
            <circle cx="50" cy="80" r="36" />
            <path d="M50 10 C70 28, 66 56, 46 72 C28 86, 28 110, 50 110 C64 110, 68 96, 56 88" />
          </svg>
          <span class="logo-text">STRADIVARIUS</span>
        </NuxtLink>
      </div>

      <div class="header-right">
        <NuxtLink to="/search" class="search-box">
          <span>Ne aramak istersin?</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="11" cy="11" r="7" />
            <line x1="20" y1="20" x2="16.5" y2="16.5" />
          </svg>
        </NuxtLink>

        <NuxtLink to="/account" class="icon-btn" aria-label="Hesabım">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="8" r="4" />
            <path d="M4 20c0-4 3.6-7 8-7s8 3 8 7" />
          </svg>
        </NuxtLink>

        <NuxtLink to="/account/favorites" class="icon-btn" aria-label="Favoriler">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M12 20s-7-4.5-9-9.5C1.5 7 3.8 4 7 4c2 0 3.5 1 5 2.8C13.5 5 15 4 17 4c3.2 0 5.5 3 4 6.5C19 15.5 12 20 12 20z" />
          </svg>
        </NuxtLink>

        <NuxtLink to="/cart" class="icon-btn cart-icon" aria-label="Sepet">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M6 8h12l-1 12H7L6 8z" />
            <path d="M9 8V6a3 3 0 0 1 6 0v2" />
          </svg>
          <span v-if="cartStore.totalItems > 0" class="cart-badge">
            {{ cartStore.totalItems }}
          </span>
        </NuxtLink>
      </div>
    </header>

    <main class="account-main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.account-layout-wrapper {
  min-height: 100vh;
  background: #ffffff;
  color: #111111;
}

.site-header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 28px;
  z-index: 100;
  background: #ffffff;
  color: #111111;
  border-bottom: 1px solid #ececec;
}

.header-left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.menu-btn {
  width: 40px;
  height: 40px;
  border: 1px solid #111111;
  background: transparent;
  color: #111111;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  text-decoration: none;
}

.header-logo {
  display: flex;
  align-items: center;
  gap: 10px;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 28px;
  letter-spacing: 0.08em;
  color: #111111;
  text-decoration: none;
}

.header-emblem {
  width: 24px;
  height: 36px;
  color: #111111;
}

.search-box {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 28px;
  padding: 9px 16px;
  background: #f4f4f4;
  border: none;
  font-size: 13px;
  color: #111111;
  min-width: 220px;
  cursor: pointer;
  text-decoration: none;
}

.header-right {
  display: flex;
  align-items: center;
  gap: 20px;
}

.icon-btn {
  position: relative;
  display: flex;
  align-items: center;
  color: #111111;
}

.cart-badge {
  position: absolute;
  top: -6px;
  right: -8px;
  background: #111111;
  color: #ffffff;
  font-size: 10px;
  font-weight: 700;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.account-main {
  width: 100%;
  padding-top: 76px;
}

@media (max-width: 768px) {
  .search-box {
    display: none;
  }
}
</style>