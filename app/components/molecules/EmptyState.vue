<script setup lang="ts">
interface Props {
  title: string
  description?: string
  actionLabel?: string
}

withDefaults(defineProps<Props>(), {
  description: '',
  actionLabel: ''
})

const emit = defineEmits<{
  action: []
}>()
</script>

<template>
  <div class="flex flex-col items-center justify-center text-center py-12 px-4 border border-dashed border-neutral-300 bg-neutral-50">
    <h3 class="text-base font-medium text-black">{{ title }}</h3>
    <p v-if="description" class="text-sm text-neutral-500 mt-1 max-w-md">{{ description }}</p>
    <BaseButton v-if="actionLabel" variant="outline" size="sm" class="mt-4" @click="emit('action')">
      {{ actionLabel }}
    </BaseButton>
  </div>
</template>