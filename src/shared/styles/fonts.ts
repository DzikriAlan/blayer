import { Inter } from 'next/font/google'
import localFont from 'next/font/local'

// Judul memakai General Sans (Fontshare, lisensi ITF Free Font) yang disimpan di repositori;
// teks lain memakai Inter. Keduanya dilayani dari origin sendiri sehingga lolos CSP.
export const fontDisplay = localFont({
  src: [
    { path: '../fonts/GeneralSans-500.woff2', weight: '500', style: 'normal' },
    { path: '../fonts/GeneralSans-600.woff2', weight: '600', style: 'normal' },
  ],
  variable: '--font-display',
  display: 'swap',
})

export const fontSans = Inter({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
})

export const fontClassName = `${fontSans.variable} ${fontDisplay.variable}`
