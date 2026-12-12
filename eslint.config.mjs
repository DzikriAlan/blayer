import coreWebVitals from 'eslint-config-next/core-web-vitals'
import typescript from 'eslint-config-next/typescript'

const config = [
  {
    ignores: [
      '.next/**',
      '.next-verify/**',
      'node_modules/**',
      'next-env.d.ts',
    ],
  },
  ...coreWebVitals,
  ...typescript,
  {
    // next.config.js memang berkas CommonJS; Next membacanya sebelum ada
    // transpilasi, jadi require() di sana bukan pilihan gaya.
    files: ['next.config.js'],
    rules: { '@typescript-eslint/no-require-imports': 'off' },
  },
]

export default config
