// Seluruh teks dan data landing page di satu tempat (Inggris + Indonesia) supaya mudah diganti tanpa menyentuh tata letak.

import type { StaticImageData } from 'next/image'

import arunamiAnalytics from '@/assets/templates/arunami-analytics.webp'
import arunamiCompliance from '@/assets/templates/arunami-compliance.webp'
import arunamiContracts from '@/assets/templates/arunami-contracts.webp'
import arunamiReporting from '@/assets/templates/arunami-reporting.webp'
import finalyticsAssistant from '@/assets/templates/finalytics-assistant.webp'
import finalyticsInvoices from '@/assets/templates/finalytics-invoices.webp'
import finalyticsOverview from '@/assets/templates/finalytics-overview.webp'
import finalyticsReports from '@/assets/templates/finalytics-reports.webp'

export type Locale = 'en' | 'id'

export const LOCALES: Locale[] = ['en', 'id']

// Gambar diimpor langsung: nama file diberi hash (cache browser permanen) dan pratinjau blur tersedia otomatis
export interface Screen {
  image: StaticImageData
  label: string
}

export interface Product {
  id: string
  name: string
  category: string
  description: string
  price: string
  screens: Screen[]
}

const SCREENS = {
  ledger: [finalyticsOverview, finalyticsReports, finalyticsInvoices, finalyticsAssistant],
  holdings: [arunamiAnalytics, arunamiCompliance, arunamiContracts, arunamiReporting],
}

const withImages = (images: StaticImageData[], labels: string[]): Screen[] => images.map((image, index) => ({ image, label: labels[index] }))

// Harga masih contoh, ganti sebelum dijual
const PRICE = { single: '$49', bundle: '$149' }

const en = {
  nav: {
    links: [
      { href: '#templates', label: 'Templates' },
      { href: '#system', label: 'Design system' },
      { href: '#included', label: "What's included" },
      { href: '#pricing', label: 'Pricing' },
    ],
    cta: 'Browse templates',
    language: 'Language',
    toDark: 'Switch to dark mode',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    toLight: 'Switch to light mode',
  },
  hero: {
    badge: 'New: Ledger finance dashboard',
    title: 'Skip months of UI work.\nStart from a finished dashboard.',
    lead: 'Finance and CRM templates from live products. Next.js code, from $49.',
    primary: 'Browse templates',
    secondary: 'See pricing',
  },
  stack: { label: 'Built with', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Responsive', 'Accessible'] },
  templates: {
    title: 'Templates taken from shipped products.',
    subtitle: 'Each one comes with its real screens, filters, tables and states, filled with sample data so you only change the details.',
    preview: 'Preview all templates',
  },
  products: [
    {
      id: 'ledger',
      name: 'Ledger',
      category: 'Finance dashboard',
      description: 'Bookkeeping for small businesses: cash overview, reports, invoices and an AI assistant chat.',
      price: PRICE.single,
      screens: withImages(SCREENS.ledger, ['Overview', 'Reports', 'Invoices', 'Assistant']),
    },
    {
      id: 'holdings',
      name: 'Holdings',
      category: 'Investor CRM',
      description: 'Portfolio management for investment teams: analytics, compliance, contracts and reporting.',
      price: PRICE.single,
      screens: withImages(SCREENS.holdings, ['Analytics', 'Compliance', 'Contracts', 'Reporting']),
    },
  ] as Product[],
  reasons: [
    { title: 'From real work', text: 'Every screen was designed for a live product, then cleaned up and made reusable.' },
    { title: 'Code, not just pictures', text: 'You get the pages as Next.js and Tailwind source, ready to run with one command.' },
    { title: 'Ready for your data', text: 'Sample data sits in one place. Swap it for your API and the layouts keep their shape.' },
  ],
  system: {
    title: 'One design system across every template.',
    subtitle: 'Colors, type, spacing and radius live in a single token file, so every screen you buy feels like the same product.',
    points: ['Change the brand color in one line', 'Tables, filters and forms that match', 'Spacing that never breaks', 'Copy that is easy to translate'],
    panelTitle: 'Theme',
    panelColor: 'Brand color',
    panelRadius: 'Corner radius',
    panelFont: 'Typeface',
  },
  features: {
    picker: { month: 'December 2026', mode: 'Monthly', weekdays: ['M', 'T', 'W', 'T', 'F', 'S', 'S'], cancel: 'Cancel', apply: 'Apply' },
    title: 'Every pattern a working dashboard needs. Already designed.',
    subtitle: 'The parts that take the longest to get right are included in every template.',
    items: [
      { title: 'Period pickers and filters', text: 'Month, range and custom periods with search and saved filters.' },
      { title: 'Tables with status', text: 'Readable rows, clear status badges and pagination.' },
      { title: 'Works on any screen', text: 'Sidebar, tables and cards adapt from desktop to phone.' },
      { title: 'KPI cards and charts', text: 'Headline numbers with trends and charts that are easy to read.' },
      { title: 'Loading, empty and error states', text: 'Every list has a skeleton, an empty message and an error view, so nothing looks broken.' },
    ],
  },
  included: {
    title: 'What you get in the download.',
    subtitle: 'Everything to start building the same day.',
    items: [
      { title: 'Source code', text: 'Next.js pages with TypeScript, ready for npm run dev.' },
      { title: 'Components', text: 'Buttons, tables, filters, drawers and dialogs, reusable across pages.' },
      { title: 'Design tokens', text: 'One file for colors, type, spacing and radius.' },
      { title: 'Sample data', text: 'Realistic dummy data so every screen looks finished.' },
      { title: 'Setup guide', text: 'A short README that takes you from download to running.' },
      { title: 'Free updates', text: 'New screens and fixes for the template you bought, at no cost.' },
    ],
    note: 'Use it in unlimited projects for yourself or your clients.',
    noteCta: 'See pricing',
  },
  pricing: {
    title: 'Pay once. Use it in every project.',
    subtitle: 'No subscription. Buy a single template or get all of them, including the ones still to come.',
    single: {
      name: 'Single template',
      price: PRICE.single,
      period: 'one-time',
      note: 'One template of your choice.',
      features: ['All screens of the template', 'Next.js + Tailwind source', 'Design tokens and components', 'Sample data and setup guide', 'Free updates for that template'],
      cta: 'Choose a template',
    },
    bundle: {
      name: 'All-access',
      price: PRICE.bundle,
      period: 'one-time',
      note: 'Everything in Single, and',
      features: ['Every current template', 'Every future template', 'Team licence for up to 5 people', 'Priority email support'],
      cta: 'Get all-access',
      extra: 'Larger teams: get in touch for a custom licence.',
    },
  },
  faq: {
    title: 'Questions',
    helpTitle: 'Still have a question?',
    helpText: 'A real person replies, usually within a few hours.',
    helpCta: 'Email us',
    items: [
      { question: 'What exactly do I get?', answer: 'The template as Next.js and Tailwind source code: pages, components, design tokens, sample data and a setup guide.' },
      { question: 'Can I use it for client projects?', answer: 'Yes. Use it in as many projects as you like, for yourself or for clients. You just cannot resell the template itself.' },
      { question: 'Is there a backend?', answer: 'The templates are frontend only and run on sample data. Connect them to your own API or database.' },
      { question: 'Do I need to know Tailwind?', answer: 'Basic Tailwind helps. Colors and spacing come from one token file, so most changes are a single line.' },
      { question: 'Do I get updates?', answer: 'Yes. New screens and fixes for templates you bought are free, forever.' },
      { question: 'Can I get a refund?', answer: 'If the template does not work as described, email us within 14 days and we will refund you.' },
    ],
  },
  closing: {
    title: 'Ship your next dashboard this week.',
    subtitle: 'Start from screens that already look finished.',
    primary: 'Browse templates',
    secondary: 'See pricing',
  },
  footer: {
    tagline: 'Dashboard and CRM templates from real product work.',
    groups: [
      { title: 'Templates', links: ['Ledger', 'Holdings', 'All-access'] },
      { title: 'Company', links: ['Support', 'Licence', 'Terms', 'Privacy'] },
      { title: 'Follow', links: ['X', 'Instagram', 'Dribbble'] },
    ],
  },
}

export type LandingCopy = typeof en

const id: LandingCopy = {
  nav: {
    links: [
      { href: '#templates', label: 'Template' },
      { href: '#system', label: 'Design system' },
      { href: '#included', label: 'Isi paket' },
      { href: '#pricing', label: 'Harga' },
    ],
    cta: 'Lihat template',
    language: 'Bahasa',
    toDark: 'Ganti ke mode gelap',
    openMenu: 'Buka menu',
    closeMenu: 'Tutup menu',
    toLight: 'Ganti ke mode terang',
  },
  hero: {
    badge: 'Baru: dashboard keuangan Ledger',
    title: 'Tak perlu desain dari nol.\nMulai dari dashboard siap pakai.',
    lead: 'Template keuangan dan CRM dari produk yang sudah dipakai. Kode Next.js, mulai $49.',
    primary: 'Lihat template',
    secondary: 'Lihat harga',
  },
  stack: { label: 'Dibuat dengan', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Responsif', 'Aksesibel'] },
  templates: {
    title: 'Template yang diambil dari produk yang sudah rilis.',
    subtitle: 'Setiap template berisi layar asli, filter, tabel dan statusnya, sudah terisi data contoh sehingga kamu tinggal mengganti detailnya.',
    preview: 'Lihat semua template',
  },
  products: [
    {
      id: 'ledger',
      name: 'Ledger',
      category: 'Dashboard keuangan',
      description: 'Pembukuan untuk usaha kecil: ringkasan kas, laporan, invoice dan chat asisten AI.',
      price: PRICE.single,
      screens: withImages(SCREENS.ledger, ['Ringkasan', 'Laporan', 'Invoice', 'Asisten']),
    },
    {
      id: 'holdings',
      name: 'Holdings',
      category: 'CRM investor',
      description: 'Manajemen portofolio untuk tim investasi: analitik, kepatuhan, kontrak dan pelaporan.',
      price: PRICE.single,
      screens: withImages(SCREENS.holdings, ['Analitik', 'Kepatuhan', 'Kontrak', 'Pelaporan']),
    },
  ],
  reasons: [
    { title: 'Dari proyek nyata', text: 'Setiap layar dirancang untuk produk yang berjalan, lalu dirapikan agar bisa dipakai ulang.' },
    { title: 'Kode, bukan sekadar gambar', text: 'Kamu mendapat halaman dalam bentuk kode Next.js dan Tailwind, siap jalan dengan satu perintah.' },
    { title: 'Siap untuk datamu', text: 'Data contoh ada di satu tempat. Ganti dengan API-mu dan tata letaknya tetap rapi.' },
  ],
  system: {
    title: 'Satu design system untuk semua template.',
    subtitle: 'Warna, huruf, jarak dan sudut ada di satu file token, sehingga setiap layar yang kamu beli terasa seperti satu produk.',
    points: ['Ganti warna brand dalam satu baris', 'Tabel, filter dan form yang seragam', 'Jarak yang tidak pernah berantakan', 'Teks yang mudah diterjemahkan'],
    panelTitle: 'Tema',
    panelColor: 'Warna brand',
    panelRadius: 'Sudut',
    panelFont: 'Huruf',
  },
  features: {
    picker: { month: 'Desember 2026', mode: 'Per bulan', weekdays: ['S', 'S', 'R', 'K', 'J', 'S', 'M'], cancel: 'Batal', apply: 'Terapkan' },
    title: 'Semua pola yang dibutuhkan dashboard. Sudah didesain.',
    subtitle: 'Bagian yang paling lama dikerjakan sudah ada di setiap template.',
    items: [
      { title: 'Pilih periode dan filter', text: 'Periode bulanan, rentang dan kustom, lengkap dengan pencarian dan filter.' },
      { title: 'Tabel dengan status', text: 'Baris yang mudah dibaca, label status yang jelas dan pagination.' },
      { title: 'Pas di semua layar', text: 'Sidebar, tabel dan kartu menyesuaikan dari desktop sampai ponsel.' },
      { title: 'Kartu KPI dan grafik', text: 'Angka utama dengan tren dan grafik yang mudah dipahami.' },
      { title: 'Status memuat, kosong dan error', text: 'Setiap daftar punya skeleton, pesan kosong dan tampilan error, jadi tidak ada yang terlihat rusak.' },
    ],
  },
  included: {
    title: 'Yang kamu dapat saat mengunduh.',
    subtitle: 'Semua yang dibutuhkan untuk mulai membangun di hari yang sama.',
    items: [
      { title: 'Kode sumber', text: 'Halaman Next.js dengan TypeScript, siap untuk npm run dev.' },
      { title: 'Komponen', text: 'Tombol, tabel, filter, drawer dan dialog yang bisa dipakai ulang.' },
      { title: 'Design token', text: 'Satu file untuk warna, huruf, jarak dan sudut.' },
      { title: 'Data contoh', text: 'Data dummy yang realistis sehingga setiap layar terlihat jadi.' },
      { title: 'Panduan setup', text: 'README singkat dari unduh sampai berjalan.' },
      { title: 'Update gratis', text: 'Layar baru dan perbaikan untuk template yang kamu beli, tanpa biaya.' },
    ],
    note: 'Pakai di proyek tanpa batas, untuk dirimu atau klienmu.',
    noteCta: 'Lihat harga',
  },
  pricing: {
    title: 'Bayar sekali. Pakai di semua proyek.',
    subtitle: 'Tanpa langganan. Beli satu template atau dapatkan semuanya, termasuk yang akan datang.',
    single: {
      name: 'Satu template',
      price: PRICE.single,
      period: 'sekali bayar',
      note: 'Satu template pilihanmu.',
      features: ['Semua layar template', 'Kode Next.js + Tailwind', 'Design token dan komponen', 'Data contoh dan panduan setup', 'Update gratis untuk template itu'],
      cta: 'Pilih template',
    },
    bundle: {
      name: 'Semua akses',
      price: PRICE.bundle,
      period: 'sekali bayar',
      note: 'Semua di Satu template, ditambah',
      features: ['Semua template saat ini', 'Semua template berikutnya', 'Lisensi tim sampai 5 orang', 'Dukungan email prioritas'],
      cta: 'Ambil semua akses',
      extra: 'Tim lebih besar: hubungi kami untuk lisensi khusus.',
    },
  },
  faq: {
    title: 'Pertanyaan',
    helpTitle: 'Masih ada pertanyaan?',
    helpText: 'Dibalas langsung oleh orang, biasanya dalam beberapa jam.',
    helpCta: 'Kirim email',
    items: [
      { question: 'Apa saja yang saya dapat?', answer: 'Template dalam bentuk kode Next.js dan Tailwind: halaman, komponen, design token, data contoh dan panduan setup.' },
      { question: 'Boleh dipakai untuk proyek klien?', answer: 'Boleh. Pakai di proyek sebanyak apa pun, untuk dirimu atau klien. Yang tidak boleh hanya menjual ulang templatenya.' },
      { question: 'Apakah ada backend?', answer: 'Template hanya frontend dan berjalan dengan data contoh. Sambungkan ke API atau database milikmu.' },
      { question: 'Perlu paham Tailwind?', answer: 'Dasar Tailwind membantu. Warna dan jarak diambil dari satu file token, jadi kebanyakan perubahan cukup satu baris.' },
      { question: 'Apakah dapat update?', answer: 'Ya. Layar baru dan perbaikan untuk template yang kamu beli gratis selamanya.' },
      { question: 'Bisa refund?', answer: 'Bila template tidak berjalan sesuai deskripsi, kirim email dalam 14 hari dan uangmu kami kembalikan.' },
    ],
  },
  closing: {
    title: 'Rilis dashboard berikutnya minggu ini.',
    subtitle: 'Mulai dari layar yang sudah terlihat jadi.',
    primary: 'Lihat template',
    secondary: 'Lihat harga',
  },
  footer: {
    tagline: 'Template dashboard dan CRM dari proyek produk nyata.',
    groups: [
      { title: 'Template', links: ['Ledger', 'Holdings', 'Semua akses'] },
      { title: 'Perusahaan', links: ['Bantuan', 'Lisensi', 'Ketentuan', 'Privasi'] },
      { title: 'Ikuti', links: ['X', 'Instagram', 'Dribbble'] },
    ],
  },
}

export const COPY: Record<Locale, LandingCopy> = { en, id }
