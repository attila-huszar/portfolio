import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { PortfolioBlock } from './PortfolioBlock'

const blurHash = 'L34.*$yF8wL}-@a+I9V:D4Vr%#tm'

function renderBlock(props = {}) {
  return render(
    <PortfolioBlock
      title="Test Project"
      deploy="https://example.com"
      code="https://github.com/example/test"
      image="test.webp"
      blurHash={blurHash}
      width={350}
      height={185}
      {...props}
    />,
  )
}

describe('PortfolioBlock', () => {
  it('renders the project title and screenshot', () => {
    renderBlock()

    expect(screen.getByText('Test Project')).toBeInTheDocument()
    expect(
      screen.getByAltText('Screenshot of Test Project'),
    ).toBeInTheDocument()
  })

  it('renders Site and Code buttons when both links are provided', () => {
    renderBlock()

    expect(screen.getByRole('link', { name: 'Site' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Code' })).toBeInTheDocument()
  })

  it('omits the Site button when no deploy link is provided', () => {
    renderBlock({ deploy: '' })

    expect(screen.queryByRole('link', { name: 'Site' })).not.toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Code' })).toBeInTheDocument()
  })
})
