# 📚 Elektron Kutubxona — React App

## O'rnatish va ishga tushirish

### Talablar
- Node.js 18+
- npm yoki yarn

### O'rnatish

```bash
# Loyihani oching
cd library-app

# Paketlarni o'rnating
npm install

# Ishga tushiring
npm run dev
```

Brauzerda `http://localhost:5173` manzilini oching.

---

## Test kirish ma'lumotlari

| Rol | Email | Parol |
|-----|-------|-------|
| Admin (Kutubxonachi) | `admin@kitob.uz` | `12345678` |
| Foydalanuvchi (Kitobxon) | `user@kitob.uz` | `12345678` |

---

## Loyiha tuzilmasi

```
src/
├── App.jsx              # Asosiy komponent, routing
├── main.jsx             # Entry point
├── index.css            # Global uslublar
├── context/
│   └── AppContext.jsx   # Global holat (state)
├── components/
│   ├── Sidebar.jsx      # Yon menyu
│   ├── Toast.jsx        # Xabarlar
│   └── UI.jsx           # Umumiy komponentlar
├── pages/
│   ├── AuthPage.jsx         # Login / Ro'yxatdan o'tish
│   ├── CatalogPage.jsx      # Kitoblar katalogi
│   ├── BookDetailPage.jsx   # Kitob sahifasi
│   ├── ProfilePage.jsx      # Shaxsiy kabinet
│   ├── DashboardPage.jsx    # Admin dashboard
│   ├── BooksManagePage.jsx  # Admin: kitoblar boshqaruvi
│   ├── UsersManagePage.jsx  # Admin: foydalanuvchilar
│   └── CirculationPage.jsx  # Admin: ijara bo'limi
└── data/
    └── data.js          # Kitoblar, foydalanuvchilar, ijaralar ma'lumotlari
```

## Imkoniyatlar

### Foydalanuvchi uchun
- Kitob katalogini ko'rish, qidirish va filtrlash
- Kitob detali sahifasi
- Kitobni ijaraga olish
- Shaxsiy kabinet: faol ijaralar, tarix, sozlamalar

### Admin uchun
- Dashboard: statistika, eng ko'p o'qiladigan kitoblar
- Kitoblar boshqaruvi: qo'shish, tahrirlash, o'chirish
- Foydalanuvchilar boshqaruvi: blok/faollashtirish
- Ijara bo'limi: kitob berish, qaytarish, barcha ijaralar

## Texnologiyalar
- **React 18** — UI
- **Vite** — build tool
- **Context API** — state management
- **CSS Variables** — dizayn tizimi
