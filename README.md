# LifeBridge — Yoshlar uchun imkoniyatlar platformasi

**LifeBridge** — yoshlarga bepul ta’lim kurslarini topish, mahalliy va xalqaro grant hamda stipendiyalar haqida ma’lumot olish, tanlov va olimpiadalarni kuzatib borish hamda shaxsiy maqsad va rejalarini boshqarish imkonini beruvchi veb-platforma.

## Asosiy imkoniyatlar

- **Bepul kurslar katalogi:** IT va dasturlash, tillar (IELTS), matematika/SAT, UI/UX dizayn bo‘yicha bepul kurslar, yo‘nalish va til filtrlari bilan.
- **Grant va stipendiyalar:** “El-Yurt Umidi”, DAAD, FLEX, Türkiye Bursları, TechGirls kabi dasturlar, talablar, imtiyozlar va muddatlar.
- **Tanlov va olimpiadalar:** “Al-Xorazmiy vorislari”, President Tech Award, NASA Space Apps, ICPC, Respublika fan olimpiadalari.
- **Maqsadlar va rejalar (Planner):**
  - Shaxsiy maqsadlar qo‘shish, tahrirlash va o‘chirish;
  - Kichik vazifalar (checklist) bo‘yicha bajarilish foizini avtomatik hisoblash;
  - Katalogdagi istalgan kurs, grant yoki olimpiadani 1 klik bilan maqsadga aylantirish;
  - Yoqqan imkoniyatlarni saqlab qo‘yish (Bookmark);
  - Ma’lumotlarni JSON ko‘rinishida **Eksport / Import** qilish (`localStorage` bilan ishlaydi).
- **Yorug‘ va Qorong‘u rejim (Light / Dark mode)** hamda barcha ekranlarga mos (responsive) dizayn.

## Loyiha tuzilmasi

```text
lifebridge/
├── index.html        # Asosiy sahifa
├── css/
│   └── styles.css    # Zamonaviy responsive va Dark/Light uslublar
├── js/
│   ├── data.js       # Kurslar, grantlar va olimpiadalar bazasi
│   └── app.js        # Qidiruv, filtrlash, modal va maqsadlar tizimi
├── .nojekyll          # GitHub Pages uchun sozlama
└── README.md         # Loyiha hujjati
```

## Qanday ishga tushiriladi?

Loyiha hech qanday qo‘shimcha kutubxona, Node.js yoki backend server talab qilmaydi:

1. Papkani yuklab oling yoki klonlang.
2. `index.html` faylini istalgan brauzerda (Chrome, Edge, Safari, Firefox) oching — barcha funksiyalar darhol ishlaydi.

## GitHub va GitHub Pages’ga yuklash

1. GitHub’da yangi repository yarating (masalan, `lifebridge`).
2. Ushbu papkadagi barcha fayllarni (`index.html`, `css/`, `js/`, `.nojekyll`, `README.md`) repository ildiziga yuklang:
   ```bash
   git init
   git add .
   git commit -m "LifeBridge platformasi"
   git branch -M main
   git remote add origin https://github.com/<USERNAME>/lifebridge.git
   git push -u origin main
   ```
3. Repository’da **Settings → Pages** bo‘limiga kiring:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` va `/ (root)` ni tanlab **Save** bosing.
4. Bir necha daqiqada saytingiz `https://<USERNAME>.github.io/lifebridge/` manzilida ishga tushadi.

## “Al-Xorazmiy vorislari” platformasiga yuklash

- Agar zip arxiv yoki fayllar sifatida yuklansa, `lifebridge` papkasining ichidagi fayllarni (ichida `index.html` eng yuqori darajada bo‘ladigan qilib) arxivlang va yuklang.
- Agar GitHub havolasi so‘ralsa, GitHub repository havolangizni va GitHub Pages’dagi jonli (Live Demo) havolani birga taqdim eting — boshqa foydalanuvchi ochib ko‘rganda ham to‘liq ishlaydi.
