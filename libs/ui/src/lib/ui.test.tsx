import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'


import { Ui } from './ui'


describe('Ui', () => {
  it('renders correctly', () => {
    render(<Ui />)
    
    expect(document.querySelector('[class]')).toBeInTheDocument()
  })
})
