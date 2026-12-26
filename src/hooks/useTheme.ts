'use client'

import { useSyncExternalStore } from 'react'
import { currentTheme, subscribeTheme, type Theme } from '@/lib/theme'

// Server rejimni bilmaydi: hydration mos kelishi uchun tungi deb olinadi
const onServer = (): Theme => 'dark'

export const useTheme = () => useSyncExternalStore(subscribeTheme, currentTheme, onServer)
