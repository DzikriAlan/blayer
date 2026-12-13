const { createHash } = require('crypto')
const { THEME_SCRIPT } = require('./src/shared/lib/themeScript')

// Skrip tema di <head> harus jalan sebelum halaman tampil; hash-nya mengizinkan hanya skrip itu
const themeScriptHash = `'sha256-${createHash('sha256').update(THEME_SCRIPT).digest('base64')}'`

const getContentSecurityPolicy = () => {
  const supabase = (
    process.env.SUPABASE_URL ||
    process.env.SUPABASE_PROJECT_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    ''
  ).trim()

  return [
    "default-src 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "frame-src 'none'",
    "object-src 'none'",
    `script-src 'self' ${themeScriptHash}`,
    "style-src 'self' 'unsafe-inline'",
    `img-src 'self' data: blob: ${supabase}`.trim(),
    "font-src 'self' data:",
    `connect-src 'self' https://api.github.com ${supabase}`.trim(),
    // Di development aplikasi berjalan di http://localhost; aturan ini akan menaikkannya ke https dan gagal
    ...(process.env.NODE_ENV === 'production' ? ['upgrade-insecure-requests'] : []),
  ].join('; ')
}

const securityHeaders = [
  { key: 'Content-Security-Policy', value: getContentSecurityPolicy() },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'X-DNS-Prefetch-Control', value: 'on' },
  {
    key: 'Permissions-Policy',
    value: 'camera=(), microphone=(), geolocation=(), payment=()',
  },
  {
    key: 'Strict-Transport-Security',
    value: 'max-age=63072000; includeSubDomains; preload',
  },
]

const nextConfig = {
  // Image Docker memakai keluaran standalone supaya runtime-nya tidak perlu
  // seluruh node_modules. Platform lain tetap memakai keluaran biasa.
  ...(process.env.BLAYER_STANDALONE ? { output: 'standalone' } : {}),
  distDir: process.env.NEXT_DIST_DIR || '.next',
  poweredByHeader: false,
  // Gambar hasil optimasi disimpan lama di cache browser/CDN supaya tampil langsung saat halaman dibuka ulang
  images: { minimumCacheTTL: 2678400 },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }]
  },
}

module.exports = nextConfig
