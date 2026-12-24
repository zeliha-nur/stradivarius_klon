export function useToast() {
  const uiStore = useUiStore()

  return {
    toasts: computed(() => uiStore.toasts),
    success: (message: string) => uiStore.addToast(message, 'success'),
    error: (message: string) => uiStore.addToast(message, 'error'),
    info: (message: string) => uiStore.addToast(message, 'info'),
    remove: (id: number) => uiStore.removeToast(id)
  }
}