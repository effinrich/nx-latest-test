import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'


import { Stat } from './stat'


describe('Stat', () => {
  it('renders correctly', () => {
    render(<Stat label="Test label" value="Test value" />)
    
    expect(document.querySelector('[class]')).toBeInTheDocument()
  })
})
