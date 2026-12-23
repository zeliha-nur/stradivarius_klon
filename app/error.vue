<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const is404 = computed(() => props.error?.statusCode === 404)

function handleClear() {
  clearError({ redirect: '/' })
}

useSeoMeta({
  title: is404.value ? 'Sayfa Bulunamadı | Stradivarius' : 'Bir Hata Oluştu | Stradivarius'
})
</script>

<template>
  <main class="error-page">
    <div class="error-card">
      <p class="error-code">{{ error?.statusCode || 500 }}</p>
      <h1 class="error-title">
        {{ is404 ? 'ARADIĞINIZ SAYFA BULUNAMADI' : 'BİR HATA OLUŞTU' }}
      </h1>
      <p class="error-desc">
        {{
          is404
            ? 'Ulaşmaya çalıştığınız sayfa taşınmış, silinmiş veya hiç var olmamış olabilir.'
            : error?.message || 'Beklenmeyen bir sorun oluştu. Lütfen tekrar deneyin.'
        }}
      </p>

      <div class="error-actions">
        <button type="button" class="btn-black" @click="handleClear">
          ANA SAYFAYA DÖN
        </button>
        <NuxtLink to="/search" class="btn-outline" @click="clearError()">
          ÜRÜN ARA
        </NuxtLink>
      </div>
    </div>
  </main>
</template>

<style scoped>
.error-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 40px 20px;
  background: #ffffff;
  color: #111111;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

.error-card {
  max-width: 480px;
  text-align: center;
}

.error-code {
  font-size: 72px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.04em;
  margin-bottom: 16px;
}

.error-title {
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.02em;
  margin-bottom: 12px;
}

.error-desc {
  font-size: 13px;
  color: #555555;
  line-height: 1.6;
  margin-bottom: 32px;
}

.error-actions {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 12px;
  flex-wrap: wrap;
}

.btn-black {
  background: #000000;
  color: #ffffff;
  border: none;
  padding: 13px 28px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  cursor: pointer;
}

.btn-outline {
  background: #ffffff;
  color: #111111;
  border: 1px solid #111111;
  padding: 12px 28px;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-decoration: none;
}
</style>