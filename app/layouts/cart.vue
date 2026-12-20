<template>
  <div class="layout-cart">
    <header class="cart-header">
      <button type="button" class="cart-header-btn" aria-label="Geri" @click="$router.back()">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">
          <line x1="19" y1="12" x2="5" y2="12" />
          <polyline points="11 18 5 12 11 6" />
        </svg>
      </button>

      <NuxtLink to="/" class="cart-header-logo">
        <svg class="cart-header-emblem" viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="50" y1="10" x2="50" y2="150" />
          <circle cx="50" cy="80" r="36" />
          <path d="M50 10 C70 28, 66 56, 46 72 C28 86, 28 110, 50 110 C64 110, 68 96, 56 88" />
        </svg>
        <span>STRADIVARIUS</span>
      </NuxtLink>

      <div class="cart-header-right">
        <NuxtLink to="/account/favorites" class="cart-header-btn" aria-label="Favoriler">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <path d="M12 20s-7-4.5-9-9.5C1.5 7 3.8 4 7 4c2 0 3.5 1 5 2.8C13.5 5 15 4 17 4c3.2 0 5.5 3 4 6.5C19 15.5 12 20 12 20z" />
          </svg>
        </NuxtLink>
        <NuxtLink to="/faq" class="cart-header-btn" aria-label="Yardım">
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
            <circle cx="12" cy="12" r="9" />
            <path d="M9.5 9.5a2.5 2.5 0 1 1 3.8 2.1c-.8.5-1.3 1-1.3 2" />
            <circle cx="12" cy="16.8" r="0.6" fill="currentColor" />
          </svg>
        </NuxtLink>
      </div>
    </header>

    <main class="cart-main">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.layout-cart {
  min-height: 100vh;
  background: #ffffff;
  color: #111111;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

.cart-header {
  position: sticky;
  top: 0;
  z-index: 50;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 20px 36px;
  background: #ffffff;
  border-bottom: 1px solid #f0f0f0;
}

.cart-header-btn {
  border: none;
  background: transparent;
  color: #111111;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  padding: 4px;
}

.cart-header-logo {
  display: flex;
  align-items: center;
  gap: 7px;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 21px;
  letter-spacing: 0.06em;
  color: #111111;
  text-decoration: none;
}

.cart-header-emblem {
  width: 15px;
  height: 24px;
}

.cart-header-right {
  display: flex;
  align-items: center;
  gap: 14px;
}

.cart-main {
  max-width: 1280px;
  margin: 0 auto;
  padding: 48px 40px 80px;
}

@media (max-width: 768px) {
  .cart-header {
    padding: 16px 18px;
  }
  .cart-main {
    padding: 28px 16px 64px;
  }
}
</style>