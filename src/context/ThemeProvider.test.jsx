import { useContext } from 'react'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { beforeEach, describe, expect, it } from 'vitest'
import { ThemeContext, ThemeProvider } from './ThemeProvider'

function ThemeConsumer() {
  const { theme, toggleDarkMode } = useContext(ThemeContext)

  return <button onClick={toggleDarkMode}>theme: {theme}</button>
}

function renderWithProvider() {
  return render(
    <ThemeProvider>
      <ThemeConsumer />
    </ThemeProvider>,
  )
}

describe('ThemeProvider', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  it('provides light theme by default', () => {
    renderWithProvider()

    expect(screen.getByRole('button')).toHaveTextContent('theme: light')
    expect(document.documentElement.dataset.theme).toBe('light')
  })

  it('toggles the theme and persists it to localStorage', async () => {
    const user = userEvent.setup()
    renderWithProvider()

    await user.click(screen.getByRole('button'))

    expect(screen.getByRole('button')).toHaveTextContent('theme: dark')
    expect(localStorage.getItem('dark-mode')).toBe('true')
    expect(document.documentElement.dataset.theme).toBe('dark')
  })
})
