<script setup lang="ts">
interface Props {
  modelValue: string
  placeholder?: string
}

withDefaults(defineProps<Props>(), {
  placeholder: 'Ürün veya kategori ara...'
})

const emit = defineEmits<{
  'update:modelValue': [value: string]
  search: [query: string]
}>()
</script>

<template>
  <form class="flex items-center w-full" @submit.prevent="emit('search', modelValue)">
    <BaseInput
      :model-value="modelValue"
      type="search"
      :placeholder="placeholder"
      @update:model-value="emit('update:modelValue', $event)"
    />
    <BaseButton type="submit" size="md" variant="primary" class="shrink-0">
      Ara
    </BaseButton>
  </form>
</template>