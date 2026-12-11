# Python, HTML va English Quiz

O‘zbek tilidagi interaktiv dasturlash testlari sayti. Bosh sahifa (`index.html`) Python OOP bo‘yicha 100 ta savolli testni ochadi; HTML testida 50 ta, English testida 35 ta MC savol va Writing topshirig‘i bor.

## Dasturlash testlari

HTML testini boshlang‘ich (20), o‘rta (17) va yuqori (13) darajalarga ajratish yoki barcha savollarni birgalikda yechish mumkin. Yakuniy tahlilda to‘g‘ri javoblar va tushuntirishlar ko‘rsatiladi. Foydalanuvchi yorug‘ va qora fonni almashtirishi mumkin.

Test yaratuvchida DOCX, TXT yoki matnli PDF dan savollar va A–D javob variantlarini import qilish mumkin. PDF.js parseri PDF importi boshlanganda cdnjs’dan yuklanadi; PDF fayli brauzerda qoladi. PDF xabari sahifalar soni va matn ajratilganini ko‘rsatadi; parser/CDN tarmoq yoki CORS xatosini buzilgan fayldan ajratadi. Matnsiz, rasmlari aniqlangan sahifalar skanerlangan PDF bo‘lishi mumkin va buzilgan deb belgilanmaydi; OCR yoqilgan PDFni yoki sahifalar rasmini tanlang. Javob kaliti bo‘lmasa ham test ishlaydi; bunday savollar tanlangan javobni saqlaydi, ammo avtomatik baholanmaydi. Import oldingi qo‘lda tuzilgan/import testini almashtiradi, darhol boshlaydi va shu brauzerning localStorage xotirasida saqlanadi; asosiy OOP testi o‘zgarmaydi. PNG/JPG/JPEG/WEBP rasmlarda OCR mavjud emas: rasm oldindan ko‘riladi, savolga biriktiriladi, matn va javoblarni esa foydalanuvchi kiritadi. Savollar faqat ayni qurilmada ko‘rinadi. Boshqa foydalanuvchilar testini umumiy ko‘rishi yoki xavfsiz admin kirishini ulash uchun server tomondagi autentifikatsiya va backend kerak; repoda hozircha bunday sozlama yo‘q.

## Ishga tushirish

Lokal server uchun qo‘shimcha paket talab qilinmaydi. PDF parseri PDF birinchi marta tanlanganda cdnjs’dan yuklanadi; PDF fayli brauzerda qayta ishlanadi va serverga yuborilmaydi.

```powershell
python -m http.server 8080
```

Brauzerda `http://localhost:8080` ni oching.
