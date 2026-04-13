'use client'

import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const [theme, setTheme] = useState<string>('light')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const savedTheme = localStorage.getItem('theme') || 'light'
    setTheme(savedTheme)
    applyTheme(savedTheme)
  }, [])

  const applyTheme = (newTheme: string) => {
    const html = document.documentElement
    if (newTheme === 'dark') {
      html.classList.add('dark')
    } else {
      html.classList.remove('dark')
    }
  }

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light'
    setTheme(newTheme)
    localStorage.setItem('theme', newTheme)
    applyTheme(newTheme)
  }

  if (!mounted) return null

  return (
    <button
      onClick={toggleTheme}
      className="notepad-link"
      style={{
        position: 'fixed',
        top: '1.5rem',
        right: '1.5rem',
        padding: '0.5rem',
        fontSize: '1.5rem',
        border: 'none',
        background: 'none',
        cursor: 'pointer',
        zIndex: 50,
      }}
      aria-label="Toggle theme"
    >
      {theme === 'light' ? '☀' : '▪'}
    </button>
  )
}
