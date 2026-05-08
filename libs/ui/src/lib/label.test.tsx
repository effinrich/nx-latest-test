import '@testing-library/jest-dom/vitest'
import { describe, it, expect } from 'vitest'
import { render } from '@testing-library/react'

import { Label } from './label'


describe('Label', () => {
  it('renders correctly', () => {
    render(<Label />)
    
    expect(document.querySelector('[class]')).toBeInTheDocument()
  })
})
