import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'


import { Switch } from './switch'


describe('Switch', () => {
  it('renders correctly', () => {
    render(<Switch />)
    
    expect(document.querySelector('[class]')).toBeInTheDocument()
  })
})
