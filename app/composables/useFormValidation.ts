export interface ValidationRule {
  required?: boolean
  minLength?: number
  email?: boolean
  message?: string
}

export function useFormValidation() {
  const errors = ref<Record<string, string>>({})

  function validateField(name: string, value: string, rule: ValidationRule): boolean {
    const trimmed = value.trim()

    if (rule.required && !trimmed) {
      errors.value[name] = rule.message || 'Bu alan zorunludur.'
      return false
    }

    if (rule.minLength && trimmed.length < rule.minLength) {
      errors.value[name] = rule.message || `En az ${rule.minLength} karakter girilmelidir.`
      return false
    }

    if (rule.email && trimmed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      errors.value[name] = rule.message || 'Geçerli bir e-posta adresi giriniz.'
      return false
    }

    delete errors.value[name]
    return true
  }

  function clearErrors() {
    errors.value = {}
  }

  return { errors, validateField, clearErrors }
}