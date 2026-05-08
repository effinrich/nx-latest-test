import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'


import { Chart } from './chart'


describe('Chart', () => {
  it('renders correctly', () => {
    render(<Chart />)
    
    expect(document.querySelector('[class]')).toBeInTheDocument()
  })
})
