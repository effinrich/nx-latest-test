import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'


import { Dialog } from './dialog'


describe('Dialog', () => {
  it('renders correctly', () => {
    render(<Dialog />)
    
    expect(document.querySelector('[class]')).toBeInTheDocument()
  })
})
