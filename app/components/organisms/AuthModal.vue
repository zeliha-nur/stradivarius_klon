<script setup lang="ts">
const uiStore = useUiStore()
const { errors, validateField, clearErrors } = useFormValidation()

const email = ref('')
const password = ref('')

const emit = defineEmits<{
  submit: [payload: { email: string; password: string }]
}>()

function close() {
  clearErrors()
  uiStore.closeAuthModal()
}

function handleSubmit() {
  const emailOk = validateField('email', email.value, { required: true, email: true })
  const passOk = validateField('password', password.value, { required: true, minLength: 6 })
  if (emailOk && passOk) {
    emit('submit', { email: email.value.trim(), password: password.value })
    close()
  }
}
</script>

<template>
  <div v-if="uiStore.isAuthModalOpen" class="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" @click.self="close">
    <div class="w-full max-w-md bg-white p-6 shadow-xl border border-neutral-200">
      <div class="flex items-center justify-between mb-4">
        <h2 class="text-sm font-semibold uppercase tracking-wider">Giriş Yap</h2>
        <BaseButton variant="ghost" size="sm" @click="close">✕</BaseButton>
      </div>

      <form class="space-y-4" @submit.prevent="handleSubmit">
        <FormField
          v-model="email"
          label="E-posta"
          type="email"
          placeholder="ornek@mail.com"
          required
          :error="errors.email"
        />
        <FormField
          v-model="password"
          label="Şifre"
          type="password"
          placeholder="••••••"
          required
          :error="errors.password"
        />
        <BaseButton type="submit" variant="primary" class="w-full">
          Giriş Yap
        </BaseButton>
      </form>
    </div>
  </div>
</template>