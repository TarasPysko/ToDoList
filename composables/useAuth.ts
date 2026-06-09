import type { User } from '~/types/api'
import { AUTH_STORAGE_KEY, USERS_URL } from '~/constants/api'
import { phonesMatch } from '~/utils/phone'

export function useAuth() {
  const user = useState<User | null>('auth-user', () => null)
  const isHydrated = useState('auth-hydrated', () => false)

  const isAuthenticated = computed(() => user.value !== null)

  function persistUser(value: User | null) {
    if (!import.meta.client) return

    if (value) {
      sessionStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(value))
    } else {
      sessionStorage.removeItem(AUTH_STORAGE_KEY)
    }
  }

  function hydrateFromStorage() {
    if (!import.meta.client || isHydrated.value) return

    const stored = sessionStorage.getItem(AUTH_STORAGE_KEY)
    if (stored) {
      try {
        user.value = JSON.parse(stored) as User
      } catch {
        sessionStorage.removeItem(AUTH_STORAGE_KEY)
      }
    }

    isHydrated.value = true
  }

  function setUser(value: User | null) {
    user.value = value
    persistUser(value)
  }

  async function login(username: string, phone: string): Promise<boolean> {
    const users = await $fetch<User[]>(USERS_URL)

    const matchedUser = users.find(
      (candidate) =>
        candidate.username.toLowerCase() === username.trim().toLowerCase() &&
        phonesMatch(phone, candidate.phone),
    )

    if (!matchedUser) return false

    setUser(matchedUser)
    return true
  }

  function logout() {
    setUser(null)
  }

  return {
    user: readonly(user),
    isAuthenticated,
    isHydrated: readonly(isHydrated),
    hydrateFromStorage,
    login,
    logout,
  }
}
