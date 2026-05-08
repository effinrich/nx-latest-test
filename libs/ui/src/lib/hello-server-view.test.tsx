import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'


import { HelloServerView } from './hello-server-view'


describe('HelloServerView', () => {
  it('renders correctly', () => {
    render(<HelloServerView />)
    
    expect(document.querySelector('[class]')).toBeInTheDocument()
  })
})
