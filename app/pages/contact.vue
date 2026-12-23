<script setup lang="ts">
useSeoMeta({
  title: 'İletişim | Stradivarius',
  description: 'Müşteri hizmetleri iletişim kanalları ve çalışma saatleri.'
})
</script>

<template>
  <section class="info-page">
    <div class="info-container">
      <p class="info-kicker">DESTEK</p>
      <h1 class="info-title">İLETİŞİM</h1>
      <p class="info-lead">
        Siparişleriniz, ürünlerimiz veya mağazalarımız hakkında sorularınız için bize aşağıdaki kanallardan ulaşabilirsiniz.
      </p>

      <div class="contact-grid">
        <div class="contact-card">
          <h2>CANLI SOHBET</h2>
          <p>Haftanın her günü 10:00 - 18:45 saatleri arasında hizmetinizdeyiz.</p>
        </div>
        <div class="contact-card">
          <h2>WHATSAPP DESTEK</h2>
          <p>Tel: 0530 552 01 47</p>
          <p>Çalışma saatleri: 10:00 - 18:45</p>
        </div>
        <div class="contact-card">
          <h2>E-POSTA</h2>
          <p>destek@stradivarius-clone.demo</p>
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
  margin-bottom: 16px;
}

.info-lead {
  font-size: 15px;
  line-height: 1.6;
  color: #444444;
  margin-bottom: 32px;
}

.contact-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
  gap: 16px;
}

.contact-card {
  border: 1px solid #ececec;
  padding: 22px;
}

.contact-card h2 {
  font-size: 13px;
  font-weight: 700;
  margin-bottom: 10px;
}

.contact-card p {
  font-size: 13px;
  color: #555555;
  line-height: 1.5;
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
