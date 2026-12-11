# Python, HTML va English Quiz

O‘zbek tilidagi interaktiv dasturlash testlari sayti. Bosh sahifa (`index.html`) quizni ochadi; Python testida 120 ta, HTML testida 50 ta, English testida 35 ta MC savol va Writing topshirig‘i bor.

## Dasturlash testlari

HTML testini boshlang‘ich (20), o‘rta (17) va yuqori (13) darajalarga ajratish yoki barcha savollarni birgalikda yechish mumkin. Yakuniy tahlilda to‘g‘ri javoblar va tushuntirishlar ko‘rsatiladi. Foydalanuvchi yorug‘ va qora fonni almashtirishi mumkin.

Test yaratuvchida qo‘lda savol qo‘shish yoki DOCX/TXT hujjatidan savollar, A–D javob variantlari va “Javoblar kaliti”ni import qilish mumkin. Import yangi testni almashtiradi, darhol boshlaydi va shu brauzerning localStorage xotirasida saqlanadi. PDF fayllarini tanlash mumkin, lekin PDF matnini o‘qish uchun qo‘shimcha parser kerak bo‘lgani uchun import qilinmaydi. Savollar faqat ayni qurilmada ko‘rinadi. Boshqa foydalanuvchilar testini umumiy ko‘rishi yoki xavfsiz admin kirishini ulash uchun server tomondagi autentifikatsiya va backend kerak; repoda hozircha bunday sozlama yo‘q.

## Ishga tushirish

Loyiha qo‘shimcha paket talab qilmaydi:

```powershell
python -m http.server 8080
```

Brauzerda `http://localhost:8080` ni oching.
