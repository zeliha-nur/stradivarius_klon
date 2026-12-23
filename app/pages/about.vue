<script setup lang="ts">
useSeoMeta({
  title: 'Hakkımızda | Stradivarius',
  description: 'Stradivarius marka hikayesi, vizyonu ve sürdürülebilirlik yaklaşımı.'
})
</script>

<template>
  <section class="info-page">
    <div class="info-container">
      <p class="info-kicker">KURUMSAL</p>
      <h1 class="info-title">HAKKIMIZDA</h1>
      <p class="info-lead">
        Stradivarius, modayı herkes için erişilebilir, özgün ve zamansız kılma vizyonuyla yola çıkan modern bir giyim ve aksesuar markasıdır.
      </p>

      <div class="info-block">
        <h2>Tasarım Anlayışımız</h2>
        <p>
          Her sezon değişen global trendleri günlük yaşamın konforuyla birleştiriyoruz. Minimalist kesimler, dikkat çekici dokular ve güçlü silüetlerle kendi stilini özgürce ifade etmeni sağlıyoruz.
        </p>
      </div>

      <div class="info-block">
        <h2>Sürdürülebilirlik</h2>
        <p>
          Üretim süreçlerimizde su ve enerji tasarrufunu önceliklendiriyor, geri dönüştürülmüş ve organik sertifikalı kumaş kullanımını her geçen gün artırıyoruz.
        </p>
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
  margin-bottom: 20px;
}

.info-lead {
  font-size: 16px;
  line-height: 1.6;
  color: #222222;
  margin-bottom: 36px;
}

.info-block {
  border-top: 1px solid #ececec;
  padding: 24px 0;
}

.info-block h2 {
  font-size: 15px;
  font-weight: 700;
  margin-bottom: 10px;
}

.info-block p {
  font-size: 14px;
  line-height: 1.65;
  color: #444444;
}

.back-link {
  display: inline-block;
  margin-top: 24px;
  font-size: 12px;
  font-weight: 700;
  color: #111111;
  text-decoration: none;
  border-bottom: 1.5px solid #111111;
  padding-bottom: 2px;
}
</style>