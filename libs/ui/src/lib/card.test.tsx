import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'


import { Card } from './card'


describe('Card', () => {
  it('renders correctly', () => {
    render(<Card />)
    
    expect(document.querySelector('[class]')).toBeInTheDocument()
  })
})
