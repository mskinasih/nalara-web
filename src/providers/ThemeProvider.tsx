'use client'

import { createContext, useContext, useEffect, useState } from 'react'

type Theme = 'dark' | 'light' | 'system'

interface ThemeContextType {
    theme: Theme
    setTheme: (theme: Theme) => void
    resolvedTheme: 'dark' | 'light'
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined)

export function ThemeProvider({
    children,
    defaultTheme = 'system',
    storageKey = 'theme',
}: {
    children: React.ReactNode
    defaultTheme?: Theme
    storageKey?: string
}) {
    const [theme, setTheme] = useState<Theme>(defaultTheme)

    const [mounted, setMounted] = useState(false)

    useEffect(() => {
        // eslint-disable-next-line 
        setMounted(true)
        const stored = localStorage.getItem(storageKey) as Theme | null
        if (stored) {
            setTheme(stored)
        }
    }, [storageKey])

    useEffect(() => {
        if (mounted) {
            localStorage.setItem(storageKey, theme)
        }
    }, [theme, storageKey, mounted])

    useEffect(() => {
        if (!mounted) return

        const root = document.documentElement
        root.classList.remove('light', 'dark')

        const resolved = theme === 'system'
            ? (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
            : theme

        root.classList.add(resolved)

        const metaThemeColor = document.querySelector('meta[name="theme-color"]')
        if (metaThemeColor) {
            metaThemeColor.setAttribute('content', resolved === 'dark' ? '#09090b' : '#ffffff')
        }
    }, [theme, mounted])

    const getResolvedTheme = (): 'dark' | 'light' => {
        if (!mounted) return 'light'
        if (theme === 'system') {
            return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
        }
        return theme
    }

    const resolvedTheme = getResolvedTheme()

    return (
        <ThemeContext.Provider value={{
            theme,
            setTheme,
            resolvedTheme,
        }}>
            {children}
        </ThemeContext.Provider>
    )
}

export const useTheme = () => {
    const context = useContext(ThemeContext)
    if (!context) throw new Error('useTheme must be used within ThemeProvider')
    return context
}
