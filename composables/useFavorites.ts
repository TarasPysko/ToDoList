import { FAVORITES_STORAGE_KEY } from '~/constants/api'

export function useFavorites() {
  const favoriteIds = useState<number[]>('favorite-ids', () => [])
  const isHydrated = useState('favorites-hydrated', () => false)

  function persistFavorites() {
    if (!import.meta.client) return
    localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds.value))
  }

  function hydrateFromStorage() {
    if (!import.meta.client || isHydrated.value) return

    const stored = localStorage.getItem(FAVORITES_STORAGE_KEY)
    if (stored) {
      try {
        favoriteIds.value = JSON.parse(stored) as number[]
      } catch {
        localStorage.removeItem(FAVORITES_STORAGE_KEY)
      }
    }

    isHydrated.value = true
  }

  const favoriteIdSet = computed(() => new Set(favoriteIds.value))

  function isFavorite(todoId: number): boolean {
    return favoriteIdSet.value.has(todoId)
  }

  function toggleFavorite(todoId: number) {
    if (isFavorite(todoId)) {
      favoriteIds.value = favoriteIds.value.filter((id) => id !== todoId)
    } else {
      favoriteIds.value = [...favoriteIds.value, todoId]
    }
    persistFavorites()
  }

  return {
    favoriteIds: readonly(favoriteIds),
    isHydrated: readonly(isHydrated),
    hydrateFromStorage,
    isFavorite,
    toggleFavorite,
  }
}
