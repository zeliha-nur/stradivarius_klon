<script setup lang="ts">
export interface ColorOption {
  name: string
  hex: string
}

interface Props {
  colors: ColorOption[]
  selectedHex?: string
}

withDefaults(defineProps<Props>(), {
  selectedHex: ''
})

const emit = defineEmits<{
  select: [color: ColorOption]
}>()
</script>

<template>
  <div class="flex items-center gap-2 flex-wrap">
    <button
      v-for="color in colors"
      :key="color.hex"
      type="button"
      :title="color.name"
      :aria-label="color.name"
      class="w-6 h-6 rounded-full border p-0.5 cursor-pointer transition-transform hover:scale-110"
      :class="selectedHex === color.hex ? 'border-black scale-110' : 'border-neutral-300'"
      @click="emit('select', color)"
    >
      <span class="block w-full h-full rounded-full" :style="{ backgroundColor: color.hex }" />
    </button>
  </div>
</template>