<script setup lang="ts">
interface Props {
  currentPage: number
  totalPages: number
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:currentPage': [page: number]
}>()

function goTo(page: number) {
  if (page >= 1 && page <= props.totalPages) {
    emit('update:currentPage', page)
  }
}
</script>

<template>
  <nav v-if="totalPages > 1" aria-label="Sayfalama" class="flex items-center justify-center gap-2 mt-8">
    <BaseButton variant="outline" size="sm" :disabled="currentPage <= 1" @click="goTo(currentPage - 1)">
      Önceki
    </BaseButton>
    <BaseButton
      v-for="page in totalPages"
      :key="page"
      :variant="page === currentPage ? 'primary' : 'outline'"
      size="sm"
      @click="goTo(page)"
    >
      {{ page }}
    </BaseButton>
    <BaseButton variant="outline" size="sm" :disabled="currentPage >= totalPages" @click="goTo(currentPage + 1)">
      Sonraki
    </BaseButton>
  </nav>
</template>