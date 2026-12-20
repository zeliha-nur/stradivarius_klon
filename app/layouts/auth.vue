<template>
  <div class="auth-layout">
    <div class="auth-visual">
      <NuxtLink to="/" class="auth-logo">
        <svg class="auth-emblem" viewBox="0 0 100 160" fill="none" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <line x1="50" y1="10" x2="50" y2="150" />
          <circle cx="50" cy="80" r="36" />
          <path d="M50 10 C70 28, 66 56, 46 72 C28 86, 28 110, 50 110 C64 110, 68 96, 56 88" />
        </svg>
        <span>STRADIVARIUS</span>
      </NuxtLink>
      <img src="/images/latest/latest-01.jpg" alt="Stradivarius" class="auth-bg-img" />
    </div>

    <main class="auth-content">
      <slot />
    </main>
  </div>
</template>

<style scoped>
.auth-layout {
  min-height: 100vh;
  display: grid;
  grid-template-columns: 1fr 1fr;
  background: #ffffff;
  color: #111111;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

.auth-visual {
  position: relative;
  background: #000000;
  overflow: hidden;
  min-height: 100vh;
}

.auth-bg-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.auth-logo {
  position: absolute;
  top: 28px;
  left: 48px;
  z-index: 2;
  display: flex;
  align-items: center;
  gap: 8px;
  font-family: Georgia, 'Times New Roman', serif;
  font-size: 22px;
  letter-spacing: 0.08em;
  color: #ffffff;
  text-decoration: none;
}

.auth-emblem {
  width: 16px;
  height: 26px;
}

.auth-content {
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 48px 36px;
}

@media (max-width: 900px) {
  .auth-layout {
    grid-template-columns: 1fr;
  }
  .auth-visual {
    display: none;
  }
}
</style>