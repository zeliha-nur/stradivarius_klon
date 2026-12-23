<script setup lang="ts">
interface Props {
  title?: string
  description?: string
  buttonText?: string
  buttonTo?: string
}

withDefaults(defineProps<Props>(), {
  title: '',
  description: '',
  buttonText: '',
  buttonTo: ''
})
</script>

<template>
  <div class="state-box" role="status">
    <h2 v-if="title" class="state-title">{{ title }}</h2>
    <p v-if="description" class="state-desc">{{ description }}</p>
    <slot />
    <NuxtLink v-if="buttonText && buttonTo" :to="buttonTo" class="state-btn">
      {{ buttonText }}
    </NuxtLink>
  </div>
</template>

<style scoped>
.state-box {
  max-width: 420px;
  margin: 64px auto;
  padding: 24px 20px;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 14px;
  font-family: 'Barlow', 'Helvetica Neue', Arial, sans-serif;
}

.state-title {
  font-size: 20px;
  font-weight: 700;
  letter-spacing: 0.02em;
  color: #111111;
}

.state-desc {
  font-size: 13px;
  color: #444444;
  line-height: 1.5;
}

.state-btn {
  margin-top: 8px;
  display: inline-block;
  background: #000000;
  color: #ffffff;
  text-decoration: none;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  padding: 13px 28px;
  border-radius: 999px;
}

.state-btn:hover {
  opacity: 0.85;
}
</style>