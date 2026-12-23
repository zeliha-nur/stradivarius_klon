<template>
  <div class="account-layout-wrapper">
    <OrganismsHeader />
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

.account-main {
  width: 100%;
}
</style>