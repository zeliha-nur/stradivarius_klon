<script setup lang="ts">
definePageMeta({
  layout: 'auth',
  middleware: 'guest'
})

useSeoMeta({
  title: 'Oturum Açın veya Kaydolun | Stradivarius',
  description: 'Stradivarius hesabınıza giriş yapın veya yeni hesap oluşturarak siparişlerinizi ve favorilerinizi kolayca yönetin.'
})

const route = useRoute()
const redirectPath = computed(() => String(route.query.redirect || '/'))

const { login, register } = useAuth()

const step = ref<'email' | 'code'>('email')
const email = ref('')
const password = ref('')
const isRegisterMode = ref(false)
const emailError = ref('')
const loading = ref(false)

const code = ref<string[]>(['', '', '', '', '', ''])
const timer = ref(60)
let intervalId: ReturnType<typeof setInterval> | null = null

const maskedEmail = computed(() => {
  const val = email.value.trim()
  if (!val.includes('@')) return val
  const [name, domain] = val.split('@')
  return `${name?.[0] || 'z'}*****@${domain}`
})

async function handleContinue() {
  emailError.value = ''
  const trimmed = email.value.trim()

  if (!trimmed || !trimmed.includes('@')) {
    emailError.value = 'Lütfen geçerli bir e-posta adresi girin.'
    return
  }

  if (!password.value || password.value.length < 6) {
    emailError.value = 'Lütfen en az 6 karakterli bir şifre girin.'
    return
  }

  loading.value = true
  try {
    if (isRegisterMode.value) {
      await register(trimmed, password.value)
    } else {
      await login(trimmed, password.value)
    }
    await navigateTo(redirectPath.value)
  } catch (err: unknown) {
    const codeErr = err && typeof err === 'object' && 'code' in err ? String((err as { code?: unknown }).code) : ''
    if (codeErr === 'auth/user-not-found' || codeErr === 'auth/invalid-credential') {
      emailError.value = 'E-posta veya şifre hatalı. Yeni hesap açmak için aşağıdan "Hesap Oluştur"a geçebilirsin.'
    } else if (codeErr === 'auth/email-already-in-use') {
      emailError.value = 'Bu e-posta zaten kayıtlı. Giriş yapmayı deneyin.'
    } else if (codeErr === 'auth/weak-password') {
      emailError.value = 'Şifre en az 6 karakter olmalıdır.'
    } else {
      emailError.value = 'Giriş yapılamadı. Lütfen bilgilerinizi kontrol edin.'
    }
  } finally {
    loading.value = false
  }
}

function startTimer() {
  timer.value = 57
  if (intervalId) clearInterval(intervalId)
  intervalId = setInterval(() => {
    if (timer.value > 0) timer.value--
    else if (intervalId) clearInterval(intervalId)
  }, 1000)
}

function onCodeInput(idx: number, e: Event) {
  const input = e.target as HTMLInputElement
  const val = input.value.replace(/\D/g, '').slice(0, 1)
  code.value[idx] = val
  if (val && idx < 5) {
    const next = document.getElementById(`otp-${idx + 1}`)
    next?.focus()
  }
  if (code.value.every((d) => d !== '')) {
    navigateTo(redirectPath.value)
  }
}

async function continueAsGuest() {
  await navigateTo(redirectPath.value)
}

onUnmounted(() => {
  if (intervalId) clearInterval(intervalId)
})
</script>

<template>
  <div class="auth-box">
    <!-- ADIM 1: E-POSTA & ŞİFRE -->
    <template v-if="step === 'email'">
      <h1 class="auth-title">
        {{ isRegisterMode ? 'HESAP OLUŞTURUN' : 'OTURUM AÇIN VEYA KAYDOLUN' }}
      </h1>

      <form class="auth-form" @submit.prevent="handleContinue">
        <div class="field-wrap">
          <input
            v-model="email"
            type="email"
            placeholder="E-posta*"
            aria-label="E-posta adresi"
            class="underline-input"
            autocomplete="email"
          />
        </div>

        <div class="field-wrap">
          <input
            v-model="password"
            type="password"
            placeholder="Şifre* (en az 6 karakter)"
            aria-label="Şifre"
            class="underline-input"
            autocomplete="current-password"
          />
          <p v-if="emailError" class="field-error" role="alert">{{ emailError }}</p>
        </div>

        <button type="submit" class="btn-primary-arrow" :disabled="loading">
          <span>{{ loading ? 'İŞLENİYOR...' : isRegisterMode ? 'KAYIT OL' : 'DEVAM ET' }}</span>
          <span aria-hidden="true">→</span>
        </button>

        <button
          type="button"
          class="btn-outline"
          @click="isRegisterMode = !isRegisterMode; emailError = ''"
        >
          {{ isRegisterMode ? 'ZATEN HESABIM VAR, GİRİŞ YAP' : 'YENİ HESAP OLUŞTUR' }}
        </button>

        <button type="button" class="btn-outline" style="margin-top: -22px;" @click="continueAsGuest">
          MİSAFİR OLARAK DEVAM EDİN
        </button>
      </form>

      <div class="social-block">
        <h2 class="social-title">BUNUNLA ERİŞİM SAĞLA</h2>
        <p class="social-note">
          Sosyal medya giriş bilgilerimle giriş yaparak, hesabımı aşağıdaki koşullara uygun olarak bağlamayı kabul ediyorum
          <NuxtLink to="/privacy">Gizlilik Politikası</NuxtLink>
        </p>

        <div class="social-buttons">
          <button type="button" class="social-item" aria-label="QR ile giriş yap" @click="continueAsGuest">
            <span class="social-icon" aria-hidden="true">▦</span>
            <span>QR</span>
          </button>
          <button type="button" class="social-item" aria-label="Google ile giriş yap" @click="continueAsGuest">
            <span class="social-icon google-g" aria-hidden="true">G</span>
            <span>Google</span>
          </button>
          <button type="button" class="social-item" aria-label="Apple ile giriş yap" @click="continueAsGuest">
            <span class="social-icon" aria-hidden="true"></span>
            <span>Apple</span>
          </button>
        </div>
      </div>
    </template>

    <!-- ADIM 2: KOD DOĞRULAMA -->
    <template v-else>
      <button type="button" class="back-link" @click="step = 'email'">← Geri</button>
      <h1 class="auth-title">OTURUM AÇMAK İÇİN KODU GİRİN</h1>
      <p class="otp-desc">
        <strong>{{ maskedEmail }}</strong> e-posta adresine bir kod gönderdik
      </p>

      <div class="otp-row">
        <input
          v-for="(_, idx) in code"
          :id="`otp-${idx}`"
          :key="idx"
          v-model="code[idx]"
          type="text"
          maxlength="1"
          :aria-label="`Doğrulama kodu ${idx + 1}. hane`"
          class="otp-input"
          @input="(e) => onCodeInput(idx, e)"
        />
      </div>

      <p class="otp-timer">
        <strong>{{ timer }}</strong> saniye içinde yeni kod iste.
      </p>

      <button type="button" class="password-link" @click="step = 'email'">
        Şifre ile giriş yapın
      </button>
    </template>
  </div>
</template>

<style scoped>
.auth-box {
  width: 100%;
  max-width: 380px;
}

.auth-title {
  font-size: 26px;
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: 0.01em;
  margin-bottom: 32px;
}

.field-wrap {
  margin-bottom: 24px;
}

.underline-input {
  width: 100%;
  border: none;
  border-bottom: 1px solid #333333;
  padding: 10px 0;
  font-size: 13px;
  outline: none;
  background: transparent;
}

.field-error {
  color: #e60023;
  font-size: 12px;
  margin-top: 6px;
}

.btn-primary-arrow {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: #000000;
  color: #ffffff;
  border: none;
  padding: 14px 18px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  cursor: pointer;
  margin-bottom: 12px;
}

.btn-primary-arrow:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.btn-outline {
  width: 100%;
  background: #ffffff;
  color: #111111;
  border: 1px solid #111111;
  padding: 13px 18px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.04em;
  cursor: pointer;
  margin-bottom: 34px;
}

.social-title {
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 8px;
}

.social-note {
  font-size: 11px;
  color: #666666;
  line-height: 1.5;
  margin-bottom: 20px;
}

.social-note a {
  color: #111111;
  text-decoration: underline;
}

.social-buttons {
  display: flex;
  gap: 18px;
}

.social-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  border: none;
  background: transparent;
  font-size: 11px;
  color: #333333;
  cursor: pointer;
}

.social-icon {
  width: 44px;
  height: 44px;
  border: 1px solid #e0e0e0;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 20px;
}

.google-g {
  font-weight: 700;
  color: #ea4335;
}

.back-link {
  border: none;
  background: transparent;
  font-size: 12px;
  cursor: pointer;
  margin-bottom: 20px;
  color: #111111;
}

.otp-desc {
  font-size: 13px;
  color: #333333;
  margin-bottom: 28px;
  line-height: 1.45;
}

.otp-row {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 10px;
  width: 100%;
  margin-bottom: 24px;
}

.otp-input {
  width: 100%;
  min-width: 0;
  box-sizing: border-box;
  border: none;
  border-bottom: 1.5px solid #999999;
  text-align: center;
  font-size: 20px;
  padding: 8px 0;
  outline: none;
  background: transparent;
}

.otp-input:focus {
  border-bottom-color: #000000;
}

.otp-timer {
  font-size: 12px;
  color: #444444;
  margin-bottom: 24px;
}

.password-link {
  border: none;
  background: transparent;
  font-size: 12px;
  text-decoration: underline;
  text-underline-offset: 3px;
  cursor: pointer;
  color: #111111;
}
</style>