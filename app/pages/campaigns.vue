<script setup lang="ts">
useSeoMeta({
  title: 'Kampanyalar | Stradivarius',
  description: 'Güncel sezon kampanyaları, indirim fırsatları ve özel koleksiyonlar.'
})

const campaigns = [
  {
    id: 'winter-edit',
    tag: 'YENİ SEZON',
    title: 'KIŞ KOLEKSİYONU %30’A VARAN İNDİRİM',
    desc: 'Seçili kaban, triko ve bot modellerinde sezon ortası fırsatlarını keşfedin.',
    link: '/search'
  },
  {
    id: 'denim-days',
    tag: 'ÖZEL FİYAT',
    title: 'DENİM GÜNLERİ',
    desc: 'En çok tercih edilen straight, wide-leg ve mom jean kesimlerinde avantajlı fiyatlar.',
    link: '/search?q=jean'
  },
  {
    id: 'free-shipping',
    tag: 'KARGO FIRSATI',
    title: '1.500 TL VE ÜZERİ ÜCRETSİZ TESLİMAT',
    desc: 'Tüm standart eve teslim ve teslim alma noktası siparişlerinde geçerlidir.',
    link: '/'
  }
]
</script>

<template>
  <section class="campaigns-page">
    <div class="campaigns-header">
      <p class="kicker">FIRSATLAR</p>
      <h1 class="page-title">KAMPANYALAR</h1>
      <p class="page-desc">
        Sezonun öne çıkan indirimlerini ve özel koleksiyon fırsatlarını tek yerde inceleyin.
      </p>
    </div>

    <div class="campaigns-grid">
      <article v-for="camp in campaigns" :key="camp.id" class="campaign-card">
        <span class="camp-tag">{{ camp.tag }}</span>
        <h2 class="camp-title">{{ camp.title }}</h2>
        <p class="camp-desc">{{ camp.desc }}</p>
        <NuxtLink :to="camp.link" class="camp-link">KOLEKSİYONU KEŞFET →</NuxtLink>
      </article>
    </div>

    <div class="bottom-nav">
      <NuxtLink to="/" class="back-link">← ANA SAYFAYA DÖN</NuxtLink>
    </div>
  </section>
</template>

<style scoped>
.campaigns-page {
  min-height: 75vh;
  padding: 110px 40px 80px;
  background: #ffffff;
  color: #111111;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

.campaigns-header {
  max-width: 760px;
  margin: 0 auto 48px;
  text-align: center;
}

.kicker {
  font-size: 11px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #777777;
  margin-bottom: 8px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  letter-spacing: 0.02em;
  margin-bottom: 12px;
}

.page-desc {
  font-size: 14px;
  color: #555555;
  line-height: 1.6;
}

.campaigns-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
  max-width: 1240px;
  margin: 0 auto;
}

.campaign-card {
  border: 1px solid #ececec;
  padding: 32px 26px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  background: #fafafa;
}

.camp-tag {
  font-size: 10px;
  font-weight: 700;
  letter-spacing: 0.08em;
  color: #ffffff;
  background: #111111;
  padding: 4px 8px;
  width: fit-content;
}

.camp-title {
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;
}

.camp-desc {
  font-size: 13px;
  color: #444444;
  line-height: 1.6;
  margin-bottom: 8px;
}

.camp-link {
  margin-top: auto;
  font-size: 12px;
  font-weight: 700;
  color: #111111;
  text-decoration: none;
  border-bottom: 1.5px solid #111111;
  padding-bottom: 2px;
  width: fit-content;
}

.bottom-nav {
  text-align: center;
  margin-top: 48px;
}

.back-link {
  font-size: 12px;
  font-weight: 700;
  color: #111111;
  text-decoration: none;
  border-bottom: 1.5px solid #111111;
  padding-bottom: 2px;
}

@media (max-width: 900px) {
  .campaigns-grid {
    grid-template-columns: 1fr;
  }
  .campaigns-page {
    padding: 96px 16px 60px;
  }
}
</style>