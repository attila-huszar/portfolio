import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { describe, expect, it } from 'vitest'
import { ThemeProvider } from '../context/ThemeProvider'
import { Layout } from './Layout'

function renderLayout(route = '/') {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <ThemeProvider>
        <Layout />
      </ThemeProvider>
    </MemoryRouter>,
  )
}

describe('Layout', () => {
  it('renders navigation links', () => {
    renderLayout()

    expect(screen.getByRole('link', { name: 'home' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'about' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'portfolio' })).toBeInTheDocument()
  })

  it('renders the footer with the current year', () => {
    renderLayout()

    expect(screen.getByText(/Attila Huszár/)).toBeInTheDocument()
    expect(
      screen.getByText(new RegExp(`${new Date().getFullYear()}`)),
    ).toBeInTheDocument()
  })

  it('renders the home page at the index route', () => {
    renderLayout()

    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(
      "Hi, I'm",
    )
  })

  it('renders the about page at /about', () => {
    renderLayout('/about')

    expect(screen.getByText(/cat about/)).toBeInTheDocument()
  })
})
