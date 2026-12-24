<script setup lang="ts">
const year = new Date().getFullYear()
</script>

<template>
  <footer class="bg-neutral-50 border-t border-neutral-200 mt-16">
    <div class="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 text-sm">
      <div>
        <h3 class="text-xs font-semibold uppercase tracking-wider mb-3">Kurumsal</h3>
        <ul class="space-y-2 text-neutral-600">
          <li><NuxtLink to="/hakkimizda" class="hover:text-black">Hakkımızda</NuxtLink></li>
          <li><NuxtLink to="/iletisim" class="hover:text-black">İletişim</NuxtLink></li>
          <li><NuxtLink to="/sss" class="hover:text-black">Sıkça Sorulan Sorular</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h3 class="text-xs font-semibold uppercase tracking-wider mb-3">Yasal</h3>
        <ul class="space-y-2 text-neutral-600">
          <li><NuxtLink to="/gizlilik" class="hover:text-black">Gizlilik Politikası</NuxtLink></li>
          <li><NuxtLink to="/iade" class="hover:text-black">İade ve Değişim</NuxtLink></li>
          <li><NuxtLink to="/kullanim-kosullari" class="hover:text-black">Kullanım Koşulları</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h3 class="text-xs font-semibold uppercase tracking-wider mb-3">Alışveriş</h3>
        <ul class="space-y-2 text-neutral-600">
          <li><NuxtLink to="/sepet" class="hover:text-black">Sepetim</NuxtLink></li>
          <li><NuxtLink to="/hesabim/siparislerim" class="hover:text-black">Siparişlerim</NuxtLink></li>
          <li><NuxtLink to="/hesabim/favorilerim" class="hover:text-black">Favorilerim</NuxtLink></li>
        </ul>
      </div>
      <div>
        <h3 class="text-xs font-semibold uppercase tracking-wider mb-3">Bülten</h3>
        <p class="text-neutral-600 text-xs">Yeni koleksiyon ve kampanyalardan haberdar olun.</p>
      </div>
    </div>
    <BaseDivider />
    <div class="max-w-7xl mx-auto px-4 pb-6 text-xs text-neutral-500 text-center">
      © {{ year }} Stradivarius Klon — Eğitim amaçlı geliştirilmiştir.
    </div>
  </footer>
</template>