import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Terminal } from './Terminal'

describe('Terminal', () => {
  it('renders the given text', () => {
    render(<Terminal text={<p>hello world</p>} />)

    expect(screen.getByText('hello world')).toBeInTheDocument()
  })

  it('renders three window control dots', () => {
    const { container } = render(<Terminal text={<p>hi</p>} />)

    expect(container.querySelectorAll('span')).toHaveLength(3)
  })
})
