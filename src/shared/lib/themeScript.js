// Skrip tema dipakai di <head> (_document) dan hash-nya didaftarkan di CSP (next.config.js),
// jadi isinya cukup ditulis di satu tempat ini
const THEME_KEY = 'blayer-theme'
const LOCALE_KEY = 'blayer-locale'

// Dijalankan sebelum halaman tampil supaya tidak berkedip: tema pilihan tersimpan, kalau belum ada ikut sistem;
// bila bahasa tersimpan Indonesia, halaman disembunyikan sebentar sampai teksnya sudah Indonesia
const THEME_SCRIPT = `try{if(localStorage.getItem('${LOCALE_KEY}')==='id')document.documentElement.classList.add('locale-pending');var t=localStorage.getItem('${THEME_KEY}');if(t!=='light'&&t!=='dark')t=matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.classList.toggle('dark',t==='dark')}catch(e){}`

module.exports = { THEME_KEY, LOCALE_KEY, THEME_SCRIPT }
