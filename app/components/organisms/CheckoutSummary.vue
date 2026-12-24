<script setup lang="ts">
interface Props {
  subtotal: number
  shipping?: number
  discount?: number
}

const props = withDefaults(defineProps<Props>(), {
  shipping: 0,
  discount: 0
})

const total = computed(() => Math.max(0, props.subtotal + props.shipping - props.discount))
</script>

<template>
  <aside class="border border-neutral-200 bg-neutral-50 p-5 space-y-3">
    <h2 class="text-xs font-semibold uppercase tracking-wider text-black">Sipariş Özeti</h2>
    <div class="flex justify-between text-sm text-neutral-700">
      <span>Ara Toplam</span>
      <span>{{ subtotal.toLocaleString('tr-TR') }} TL</span>
    </div>
    <div class="flex justify-between text-sm text-neutral-700">
      <span>Kargo</span>
      <span>{{ shipping === 0 ? 'Ücretsiz' : `${shipping.toLocaleString('tr-TR')} TL` }}</span>
    </div>
    <div v-if="discount > 0" class="flex justify-between text-sm text-emerald-700">
      <span>İndirim</span>
      <span>-{{ discount.toLocaleString('tr-TR') }} TL</span>
    </div>
    <BaseDivider />
    <div class="flex justify-between text-base font-semibold text-black">
      <span>Toplam</span>
      <span>{{ total.toLocaleString('tr-TR') }} TL</span>
    </div>
    <slot name="action" />
  </aside>
</template>