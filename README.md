# Python, HTML va English Quiz

O‘zbek tilidagi interaktiv dasturlash testlari sayti. Bosh sahifa (`index.html`) Python OOP bo‘yicha 120 ta savolli testni ochadi; HTML testida 50 ta, English testida 35 ta MC savol va Writing topshirig‘i bor.

## Dasturlash testlari

HTML testini boshlang‘ich (20), o‘rta (17) va yuqori (13) darajalarga ajratish yoki barcha savollarni birgalikda yechish mumkin. Yakuniy tahlilda to‘g‘ri javoblar va tushuntirishlar ko‘rsatiladi. Foydalanuvchi yorug‘ va qora fonni almashtirishi mumkin.

Test yaratuvchida DOCX, TXT yoki matnli PDF dan savollar va A–D javob variantlarini import qilish mumkin. PDF.js parseri PDF importi boshlanganda cdnjs’dan yuklanadi; PDF fayli brauzerda qoladi. PDF xabari sahifalar soni va matn ajratilganini ko‘rsatadi; parser/CDN tarmoq yoki CORS xatosini buzilgan fayldan ajratadi. Matnsiz, rasmlari aniqlangan sahifalar skanerlangan PDF bo‘lishi mumkin va buzilgan deb belgilanmaydi; OCR yoqilgan PDFni yoki sahifalar rasmini tanlang. Javob kaliti bo‘lmasa ham test ishlaydi; bunday savollar tanlangan javobni saqlaydi, ammo avtomatik baholanmaydi. Import oldingi qo‘lda tuzilgan/import testini almashtiradi, darhol boshlaydi va shu brauzerning localStorage xotirasida saqlanadi; asosiy OOP testi o‘zgarmaydi. PNG/JPG/JPEG/WEBP rasmlarda OCR mavjud emas: rasm oldindan ko‘riladi, savolga biriktiriladi, matn va javoblarni esa foydalanuvchi kiritadi. Savollar faqat ayni qurilmada ko‘rinadi. Boshqa foydalanuvchilar testini umumiy ko‘rishi yoki xavfsiz admin kirishini ulash uchun server tomondagi autentifikatsiya va backend kerak; repoda hozircha bunday sozlama yo‘q.

Fayldan avtomatik test yaratishda mavzuni kiritib, 30, 50, 100 yoki 120 savol tanlash mumkin. Mahalliy generator mazmunli a/an/the mashqlaridan va aniq ta’rifli jumlalardan savol tuzadi; u tasodifiy so‘zlarni javob varianti qilmaydi. Boshqa mavzulardagi matnni semantik savollarga aylantirish uchun AI backend kerak; mos savollar yetarli bo‘lmasa generator takrorlamasdan xato ko‘rsatadi. AI bilan yaratish uchun serverdagi same-origin API kerak: `quiz-generator.js` yuklanishidan oldin `window.QUIZ_GENERATION_ENDPOINT = "/api/quiz/generate"` qiymatini sozlang. Endpoint `POST` orqali `{ text, topic, count }` qabul qilib, `{ "questions": [{ "text": "...", "section": "...", "options": [{"key":"A","text":"..."}, ...], "answer": "A", "explanation": "..." }] }` qaytarishi kerak; javobda aynan so‘ralgan miqdordagi savol bo‘lishi shart. API kalitini brauzerga joylamang. Endpoint sozlanmasa, fayl faqat brauzerda qayta ishlanadi.

## Ishga tushirish

Lokal server uchun qo‘shimcha paket talab qilinmaydi. PDF parseri PDF birinchi marta tanlanganda cdnjs’dan yuklanadi; PDF fayli brauzerda qayta ishlanadi va serverga yuborilmaydi.

```powershell
python -m http.server 8080
```

Brauzerda `http://localhost:8080` ni oching.
