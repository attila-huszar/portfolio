import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { About } from './About'

describe('About', () => {
  it('renders bio, skills and hobbies from the info context', () => {
    render(<About />)

    expect(screen.getByText(/cat about/)).toBeInTheDocument()
    expect(screen.getByText('JavaScript')).toBeInTheDocument()
    expect(screen.getByText('React')).toBeInTheDocument()
    expect(screen.getByText(/Cycling/)).toBeInTheDocument()
  })
})
