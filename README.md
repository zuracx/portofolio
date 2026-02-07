# 📱 Portfolio Website

Selamat datang di template portfolio responsif yang dibuat dengan HTML, CSS (Tailwind), dan JavaScript!

## ✨ Fitur Utama

- ✅ **Responsive Design** - Sempurna di semua ukuran layar (mobile, tablet, desktop)
- ✅ **Dark Mode** - Toggle dark/light mode dengan penyimpanan preferensi
- ✅ **Smooth Scrolling** - Navigasi smooth ke setiap section
- ✅ **Animasi Menarik** - Fade in animations dan hover effects
- ✅ **Mobile Menu** - Navigation menu yang responsif untuk mobile
- ✅ **Contact Form** - Form kontak terintegrasi dengan validasi
- ✅ **Modern UI** - Design modern dengan Tailwind CSS
- ✅ **Accessible** - Fokus pada aksesibilitas (keyboard navigation, ARIA labels)
- ✅ **Performance** - Optimized untuk performa tinggi

## 🏗️ Struktur File

```
porto/
├── index.html           # File HTML utama
├── style.css           # Custom CSS styles
├── script.js           # JavaScript functionality
└── README.md           # Dokumentasi ini
```

## 🎨 Sections

### 1. **Navbar** 
- Logo/Brand
- Navigation links
- Dark mode toggle
- Mobile menu

### 2. **Hero Section**
- Greeting message
- Profile image
- CTA buttons (Lihat Proyek, Hubungi Saya)

### 3. **About Section**
- Tentang developer
- Statistik (experience, projects, clients)
- About image

### 4. **Skills Section**
- 3 kategori keahlian (Frontend, Backend, UI/UX)
- Progress bars dengan persentase
- Teknologi yang digunakan

### 5. **Projects Section**
- 3 project showcase cards
- Project description
- Technologies used
- Links to project details

### 6. **Contact Section**
- Contact information (email, phone, location)
- Contact form dengan validasi
- Notification system

### 7. **Footer**
- Company info
- Links
- Social media
- Copyright

## 🚀 Cara Menggunakan

### 1. Buka di Browser
```bash
# Langsung buka file index.html di browser Anda
# Atau gunakan Live Server di VS Code
```

### 2. Customize Data
Edit `index.html` dan ganti:
- `Nama Anda` dengan nama Anda
- Email, phone, dan lokasi
- Deskripsi tentang diri Anda
- Keahlian dan skill
- Project information

### 3. Tambahkan Foto
Ganti placeholder images:
```html
<img src="https://via.placeholder.com/150" alt="Foto Profil">
```

Dengan URL foto asli Anda atau upload lokal:
```html
<img src="path/to/your/image.jpg" alt="Foto Profil">
```

## 📝 Kustomisasi

### Ubah Warna Brand
Di `script.js`, ubah warna gradient:
```html
<!-- Untuk mengubah dari blue-purple, gunakan -->
from-green-500 to-cyan-600
<!-- atau theme colors lain sesuai Tailwind Docs -->
```

### Tambah Section Baru
1. Tambahkan link di navbar
2. Buat section baru dengan ID
3. Add smooth scroll link

Contoh:
```html
<!-- Di Navbar -->
<a href="#portfolio" class="hover:text-blue-500">Portfolio</a>

<!-- Section Baru -->
<section id="portfolio" class="py-20 px-4">
  <!-- Content here -->
</section>
```

### Ubah Font
Tailwind menggunakan font default. Untuk custom font, tambahkan di `<head>`:
```html
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600;700&display=swap" rel="stylesheet">
```

Kemudian gunakan di style:
```html
<h1 style="font-family: 'Poppins'">Judul</h1>
```

## 🎯 JavaScript Features

### Dark Mode
- Automatic detection dari system preferences
- Manual toggle dengan penyimpanan di localStorage
- Smooth transition

### Mobile Menu
- Auto-open/close toggle
- Auto-close saat link diklik
- Smooth animation

### Form Validation
- Validasi nama, email, pesan
- Email format validation
- Success/error notifications

### Animations
- Fade-in on scroll
- Progress bar animations
- Hover effects
- Button ripple effects

### Scroll Behavior
- Smooth scrolling ke sections
- Active link highlighting
- Scroll to top button (muncul setelah scroll 300px)

## 🔧 Teknologi

- **HTML5** - Semantic markup
- **Tailwind CSS** - Utility-first CSS framework
- **JavaScript (Vanilla)** - Tanpa jQuery atau framework lain
- **Font Awesome Icons** - Icons library
- **LocalStorage** - Untuk menyimpan preferensi

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## ⚡ Performance Tips

1. **Optimize Images** - Gunakan images berukuran kecil
2. **Lazy Loading** - Images akan di-lazy load
3. **Minify CSS/JS** - Untuk production
4. **Compression** - Gzip compression di server

## 🔐 Security

- Form validation di client-side dan server-side (recommended)
- No sensitive data di client-side
- HTTPS recommended untuk production

## 📚 Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Font Awesome Icons](https://fontawesome.com/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [JavaScript Tips](https://javascript.info/)

## 🎓 Cara Hosting

### 1. **GitHub Pages** (Gratis)
```bash
git init
git add .
git commit -m "Initial portfolio"
git push origin main
# Set repository to public dan enable GitHub Pages
```

### 2. **Netlify** (Gratis)
- Drag-drop folder ke Netlify
- Auto-deploy dari GitHub

### 3. **Vercel** (Gratis)
- Import project dari GitHub
- Auto-deploy setiap push

### 4. **Shared Hosting** (Berbayar)
- Upload files via FTP
- Support untuk custom domain

## 💡 Tips & Tricks

1. **Add Google Analytics**
```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
```

2. **Add SEO Meta Tags**
```html
<meta name="description" content="Professional Portfolio">
<meta property="og:image" content="preview.jpg">
```

3. **Add Contact Form Backend**
```javascript
// Replace form handling dengan API call
fetch('/api/contact', { method: 'POST', body: formData })
```

4. **Add Blog Section**
```html
<section id="blog" class="py-20">
  <!-- Blog posts here -->
</section>
```

## 🐛 Troubleshooting

### Dark Mode tidak bekerja
- Clear localStorage: `localStorage.clear()`
- Refresh page

### Form tidak terkirim
- Check console untuk errors
- Pastikan fields sudah terisi

### Images tidak muncul
- Check image path correctness
- Pastikan file exists di folder

## 📞 Support

Untuk bantuan:
1. Check dokumentasi Tailwind CSS
2. Lihat Font Awesome docs untuk icons
3. Konsultasi MDN untuk JavaScript

## 📄 License

Free to use untuk personal dan commercial projects.

---

**Nikmati portfolio Anda! 🎉**

Jangan lupa untuk update content dengan info asli Anda sebelum di-share!
