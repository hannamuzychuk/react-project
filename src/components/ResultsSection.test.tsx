import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { ResultsSection } from './ResultsSection'

describe('ResultsSection', () => {
  it('shows loading state when request is in progress', () => {
    render(
      <ResultsSection
        isLoading
        errorMessage={null}
        items={[]}
        selectedItemId={null}
        onItemSelect={vi.fn()}
      />,
    )

    expect(screen.getByRole('status')).toBeInTheDocument()
  })

  it('shows error message when request fails', () => {
    render(
      <ResultsSection
        isLoading={false}
        errorMessage="Could not load data. Please try again later."
        items={[]}
        selectedItemId={null}
        onItemSelect={vi.fn()}
      />,
    )

    expect(
      screen.getByText('Could not load data. Please try again later.'),
    ).toBeInTheDocument()
  })

  it('shows items list when loading is finished and no error exists', () => {
    render(
      <ResultsSection
        isLoading={false}
        errorMessage={null}
        items={[
          {
            id: 1,
            name: 'Lipstick',
            description: 'Red matte lipstick',
            imageUrl: null,
          },
          {
            id: 2,
            name: 'Mascara',
            description: 'Waterproof mascara',
            imageUrl: null,
          },
        ]}
        selectedItemId={1}
        onItemSelect={vi.fn()}
      />,
    )

    expect(screen.getByText('Lipstick')).toBeInTheDocument()
    expect(screen.getByText('Mascara')).toBeInTheDocument()
  })
})
