<script setup lang="ts">
useSeoMeta({
  title: 'Sıkça Sorulan Sorular | Stradivarius',
  description: 'Sipariş, kargo, iade ve ödeme süreçleri hakkında sıkça sorulan sorular.'
})

const openIndex = ref<number | null>(0)

const faqs = [
  {
    q: 'Siparişim ne zaman kargoya verilir?',
    a: 'Standart siparişleriniz genellikle 1-2 iş günü içinde kargoya teslim edilir. Ekspres teslimat seçeneğinde aynı gün içinde hazırlık yapılır.'
  },
  {
    q: 'İade süresi kaç gündür?',
    a: 'Satın aldığınız ürünleri teslim tarihinden itibaren 30 gün içinde ücretsiz olarak iade edebilirsiniz.'
  },
  {
    q: 'Hangi ödeme yöntemlerini kullanabilirim?',
    a: 'Kredi/banka kartı, Troy, hediye kartı ve IN Card ile güvenli şekilde ödeme yapabilirsiniz.'
  },
  {
    q: 'Siparişimi nasıl takip edebilirim?',
    a: 'Giriş yaptıktan sonra Hesabım > Satın alımlar ve iadeler sekmesinden tüm siparişlerinizin durumunu takip edebilirsiniz.'
  }
]
</script>

<template>
  <section class="info-page">
    <div class="info-container">
      <p class="info-kicker">YARDIM</p>
      <h1 class="info-title">SIKÇA SORULAN SORULAR</h1>

      <div class="faq-list">
        <div v-for="(item, idx) in faqs" :key="item.q" class="faq-item">
          <button
            type="button"
            class="faq-question"
            @click="openIndex = openIndex === idx ? null : idx"
          >
            <span>{{ item.q }}</span>
            <span>{{ openIndex === idx ? '−' : '+' }}</span>
          </button>
          <p v-if="openIndex === idx" class="faq-answer">{{ item.a }}</p>
        </div>
      </div>

      <NuxtLink to="/" class="back-link">← ALIŞVERİŞE DÖN</NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.info-page {
  min-height: 70vh;
  padding: 110px 24px 80px;
  background: #ffffff;
  color: #111111;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

.info-container {
  max-width: 760px;
  margin: 0 auto;
}

.info-kicker {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #777777;
  margin-bottom: 8px;
}

.info-title {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 0.02em;
  margin-bottom: 32px;
}

.faq-list {
  border-top: 1px solid #ececec;
}

.faq-item {
  border-bottom: 1px solid #ececec;
}

.faq-question {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px 0;
  border: none;
  background: transparent;
  font-size: 14px;
  font-weight: 600;
  color: #111111;
  text-align: left;
  cursor: pointer;
}

.faq-answer {
  padding-bottom: 20px;
  font-size: 14px;
  line-height: 1.6;
  color: #555555;
}

.back-link {
  display: inline-block;
  margin-top: 32px;
  font-size: 12px;
  font-weight: 700;
  color: #111111;
  text-decoration: none;
  border-bottom: 1.5px solid #111111;
  padding-bottom: 2px;
}
</style>