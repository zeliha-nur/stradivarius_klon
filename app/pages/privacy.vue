<script setup lang="ts">
useSeoMeta({
  title: 'Gizlilik Politikası | Stradivarius',
  description: 'Kişisel verilerin korunması ve gizlilik politikası hakkında bilgilendirme.'
})
</script>

<template>
  <section class="info-page">
    <div class="info-container">
      <p class="info-kicker">YASAL</p>
      <h1 class="info-title">GİZLİLİK POLİTİKASI</h1>
      <p class="info-lead">
        Kişisel verilerinizin gizliliği ve güvenliği bizim için önceliklidir. Bu sayfa, eğitim amaçlı geliştirilen bu uygulamada verilerin nasıl işlendiğini özetler.
      </p>

      <div class="info-block">
        <h2>Toplanan Veriler</h2>
        <p>
          Hesap oluşturma ve sipariş simülasyonu kapsamında e-posta adresi, ad-soyad, telefon numarası, teslimat adresi ve favori/sepet bilgileriniz Firebase üzerinde yalnızca kullanıcı hesabınıza özel olarak saklanır.
        </p>
      </div>

      <div class="info-block">
        <h2>Veri Güvenliği</h2>
        <p>
          Kullanıcı verileri kimlik doğrulama ve erişim kurallarıyla korunur; her kullanıcı yalnızca kendi verilerine erişebilir. Gerçek ödeme bilgisi veya kart numarası saklanmaz.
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