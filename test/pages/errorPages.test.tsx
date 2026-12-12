import { fireEvent, render, screen } from '@testing-library/react'
import { afterEach, describe, expect, it } from 'vitest'

import NotFoundPage from '@/pages/404'
import ServerErrorPage from '@/pages/500'
import Home from '@/pages/index'

describe('landing page', () => {
  afterEach(() => window.localStorage.clear())

  it('menampilkan judul, katalog template, dan semua bagian navigasi', () => {
    render(<Home />)

    expect(screen.getByRole('heading', { level: 1, name: /skip months of ui work/i })).toBeInTheDocument()
    expect(screen.getAllByText('Ledger').length).toBeGreaterThan(0)
    expect(screen.getAllByText('Holdings').length).toBeGreaterThan(0)
    for (const id of ['templates', 'system', 'included', 'pricing']) {
      expect(document.getElementById(id)).not.toBeNull()
    }
  })

  it('tombol ID mengganti teks ke bahasa Indonesia', () => {
    render(<Home />)

    fireEvent.click(screen.getByRole('button', { name: 'id' }))
    expect(screen.getByRole('heading', { level: 1, name: /tak perlu desain dari nol/i })).toBeInTheDocument()
    expect(document.documentElement.lang).toBe('id')
  })
})

describe('halaman kesalahan', () => {
  it('404 menyebut kodenya dan menyediakan jalan pulang', () => {
    render(<NotFoundPage />)

    expect(screen.getByText('Error 404')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Back to home' })).toHaveAttribute('href', '/')
  })

  it('500 berbeda dari 404', () => {
    render(<ServerErrorPage />)

    expect(screen.getByText('Error 500')).toBeInTheDocument()
    expect(screen.getByRole('heading', { level: 1, name: /broke on our side/ })).toBeInTheDocument()
  })
})
