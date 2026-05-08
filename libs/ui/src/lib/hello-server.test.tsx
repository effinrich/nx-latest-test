import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'


import { HelloServer } from './hello-server'


describe('HelloServer', () => {
  it('renders correctly', () => {
    render(<HelloServer />)
    
    expect(document.querySelector('[class]')).toBeInTheDocument()
  })
})
