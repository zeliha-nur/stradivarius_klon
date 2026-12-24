<script setup lang="ts">
interface Props {
  title: string
  image: string
  price: number
  quantity: number
  size?: string
  color?: string
}

withDefaults(defineProps<Props>(), {
  size: undefined,
  color: undefined
})

const emit = defineEmits<{
  'update:quantity': [value: number]
  remove: []
}>()
</script>

<template>
  <div class="flex gap-4 py-4 border-b border-neutral-200">
    <div class="w-20 shrink-0">
      <BaseImage :src="image" :alt="title" aspect-class="aspect-[3/4]" />
    </div>
    <div class="flex-1 flex flex-col justify-between min-w-0">
      <div>
        <div class="flex items-start justify-between gap-2">
          <h4 class="text-sm font-medium text-black truncate">{{ title }}</h4>
          <BaseButton variant="ghost" size="sm" class="px-1.5 py-0.5 text-neutral-500" @click="emit('remove')">
            ✕
          </BaseButton>
        </div>
        <p v-if="size || color" class="text-xs text-neutral-500 mt-1">
          <span v-if="size">Beden: {{ size }}</span>
          <span v-if="size && color"> · </span>
          <span v-if="color">Renk: {{ color }}</span>
        </p>
      </div>
      <div class="flex items-center justify-between mt-3">
        <QuantitySelector
          :model-value="quantity"
          @update:model-value="emit('update:quantity', $event)"
        />
        <span class="text-sm font-semibold">{{ (price * quantity).toLocaleString('tr-TR') }} TL</span>
      </div>
    </div>
  </div>
</template>