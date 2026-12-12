window.OOP_QUESTIONS.push(...[
  {
    "id": 101,
    "section": "33-dars: Magic metodlar va dataclass",
    "text": "str(obj) chaqirilganda qaysi maxsus metod ishlatiladi?",
    "options": [
      {"key": "A", "text": "__repr__"},
      {"key": "B", "text": "__str__"},
      {"key": "C", "text": "__init__"},
      {"key": "D", "text": "__call__"}
    ],
    "answer": "B",
    "explanation": "__str__ obyektning foydalanuvchiga qulay matnli ko‘rinishini qaytaradi."
  },
  {
    "id": 102,
    "section": "33-dars: Magic metodlar va dataclass",
    "text": "Classda a == b taqqoslash xatti-harakatini qaysi metod belgilaydi?",
    "options": [
      {"key": "A", "text": "__eq__"},
      {"key": "B", "text": "__lt__"},
      {"key": "C", "text": "__hash__"},
      {"key": "D", "text": "__bool__"}
    ],
    "answer": "A",
    "explanation": "__eq__ tenglik operatori uchun ishlatiladi."
  },
  {
    "id": 103,
    "section": "33-dars: Magic metodlar va dataclass",
    "text": "Oddiy @dataclass dekoratori odatda qaysi metodlarni avtomatik yaratadi?",
    "options": [
      {"key": "A", "text": "Faqat __del__"},
      {"key": "B", "text": "__init__, __repr__ va __eq__"},
      {"key": "C", "text": "__iter__ va __next__"},
      {"key": "D", "text": "Barcha metodlarni"}
    ],
    "answer": "B",
    "explanation": "dataclass sukut bo‘yicha konstruktor, ko‘rinish va tenglik metodlarini yaratadi."
  },
  {
    "id": 104,
    "section": "33-dars: Magic metodlar va dataclass",
    "text": "Obyektni funksiya kabi obj() deb chaqirish uchun qaysi metod kerak?",
    "options": [
      {"key": "A", "text": "__getitem__"},
      {"key": "B", "text": "__call__"},
      {"key": "C", "text": "__iter__"},
      {"key": "D", "text": "__format__"}
    ],
    "answer": "B",
    "explanation": "Class __call__ metodini belgilasa, uning obyektlari chaqiriladigan bo‘ladi."
  },
  {
    "id": 105,
    "section": "33-dars: Iterator va kontekst menejeri",
    "text": "for siklida ishlatiladigan obyektning __iter__ metodi nima qaytarishi kerak?",
    "options": [
      {"key": "A", "text": "Iterator"},
      {"key": "B", "text": "Faqat ro‘yxat"},
      {"key": "C", "text": "Faqat satr"},
      {"key": "D", "text": "Exception"}
    ],
    "answer": "A",
    "explanation": "__iter__ iterator qaytaradi; iterator keyingi qiymatlarni __next__ orqali beradi."
  },
  {
    "id": 106,
    "section": "33-dars: Iterator va kontekst menejeri",
    "text": "Iteratorda keyingi qiymat qolmaganda __next__ nima ko‘taradi?",
    "options": [
      {"key": "A", "text": "IndexError"},
      {"key": "B", "text": "StopIteration"},
      {"key": "C", "text": "KeyError"},
      {"key": "D", "text": "ValueError"}
    ],
    "answer": "B",
    "explanation": "StopIteration iterator tugaganini bildiradi va for sikli shu orqali to‘xtaydi."
  },
  {
    "id": 107,
    "section": "33-dars: Iterator va kontekst menejeri",
    "text": "with blokini qo‘llaydigan kontekst menejer qaysi metodlarni ta’riflaydi?",
    "options": [
      {"key": "A", "text": "__enter__ va __exit__"},
      {"key": "B", "text": "__init__ va __del__"},
      {"key": "C", "text": "__iter__ va __next__"},
      {"key": "D", "text": "__get__ va __set__"}
    ],
    "answer": "A",
    "explanation": "__enter__ blok boshida, __exit__ esa blok tugaganda chaqiriladi."
  },
  {
    "id": 108,
    "section": "33-dars: Iterator va kontekst menejeri",
    "text": "Kontekst menejerning __exit__ metodi xatoni yutishi uchun nima qaytarishi kerak?",
    "options": [
      {"key": "A", "text": "False"},
      {"key": "B", "text": "True"},
      {"key": "C", "text": "Faqat None"},
      {"key": "D", "text": "StopIteration"}
    ],
    "answer": "B",
    "explanation": "__exit__ rost qiymat qaytarsa, with ichida yuz bergan exception bostiriladi."
  },
  {
    "id": 109,
    "section": "33-dars: Class metodlari va meros",
    "text": "@classmethod metodining birinchi argumenti nimani bildiradi?",
    "options": [
      {"key": "A", "text": "Joriy obyektni"},
      {"key": "B", "text": "Metod chaqirilgan classni"},
      {"key": "C", "text": "Modulni"},
      {"key": "D", "text": "Global scope'ni"}
    ],
    "answer": "B",
    "explanation": "Class metodida cls argumenti classni, jumladan voris classni ham oladi."
  },
  {
    "id": 110,
    "section": "33-dars: Class metodlari va meros",
    "text": "Ko‘p martalik merosda super() keyingi metodni qanday aniqlaydi?",
    "options": [
      {"key": "A", "text": "Faqat bevosita ota classdan"},
      {"key": "B", "text": "MRO — metod qidirish tartibidan"},
      {"key": "C", "text": "Alifbo tartibidan"},
      {"key": "D", "text": "Tasodifiy tanlaydi"}
    ],
    "answer": "B",
    "explanation": "super() joriy classdan keyin MRO bo‘yicha keladigan implementatsiyani chaqiradi."
  },
  {
    "id": 111,
    "section": "33-dars: Class metodlari va meros",
    "text": "Classning metod qidirish tartibini qanday ko‘rish mumkin?",
    "options": [
      {"key": "A", "text": "Class.mro() yoki Class.__mro__"},
      {"key": "B", "text": "Class.__dict__.keys() faqat"},
      {"key": "C", "text": "type(Class)"},
      {"key": "D", "text": "Class.__name__"}
    ],
    "answer": "A",
    "explanation": "mro() metodi yoki __mro__ atributi classlar qidiriladigan tartibni ko‘rsatadi."
  },
  {
    "id": 112,
    "section": "33-dars: Abstract class va meros",
    "text": "Abstract metodi hali amalga oshirilmagan classdan nima qilish mumkin?",
    "options": [
      {"key": "A", "text": "Obyekt yaratib bo‘lmaydi"},
      {"key": "B", "text": "Faqat bitta obyekt yaratiladi"},
      {"key": "C", "text": "Abstract metod avtomatik o‘chadi"},
      {"key": "D", "text": "Faqat static metod chaqiriladi"}
    ],
    "answer": "A",
    "explanation": "Abstract metodlari qolgan classni bevosita instansiya qilib bo‘lmaydi."
  },
  {
    "id": 113,
    "section": "33-dars: Abstract class va meros",
    "text": "Child Base classdan meros olsa, isinstance(Child(), Base) nima qaytaradi?",
    "options": [
      {"key": "A", "text": "False"},
      {"key": "B", "text": "True"},
      {"key": "C", "text": "None"},
      {"key": "D", "text": "TypeError"}
    ],
    "answer": "B",
    "explanation": "isinstance voris obyektni uning ota classi turiga ham mos deb hisoblaydi."
  },
  {
    "id": 114,
    "section": "33-dars: Obyekt hayot sikli",
    "text": "Obyektni yaratish bosqichida __new__ qachon ishlaydi?",
    "options": [
      {"key": "A", "text": "__init__ dan oldin"},
      {"key": "B", "text": "__init__ dan keyin"},
      {"key": "C", "text": "Faqat obyekt o‘chirilganda"},
      {"key": "D", "text": "Har bir metod chaqirig‘ida"}
    ],
    "answer": "A",
    "explanation": "__new__ obyekt nusxasini yaratadi; keyin __init__ uni boshlang‘ich holatga keltiradi."
  },
  {
    "id": 115,
    "section": "33-dars: Obyekt hayot sikli",
    "text": "__init__ metodining vazifasi nima?",
    "options": [
      {"key": "A", "text": "Obyekt atributlarini boshlang‘ich qiymat bilan sozlash"},
      {"key": "B", "text": "Classni import qilish"},
      {"key": "C", "text": "Har doim yangi class yaratish"},
      {"key": "D", "text": "Obyektni iteratorga aylantirish"}
    ],
    "answer": "A",
    "explanation": "__init__ yaratilgan obyekt holatini boshlang‘ich qiymatlar bilan sozlaydi."
  },
  {
    "id": 116,
    "section": "33-dars: Property va encapsulation",
    "text": "Property setter odatda qaysi vazifa uchun ishlatiladi?",
    "options": [
      {"key": "A", "text": "Qiymatni o‘rnatishdan oldin tekshirish"},
      {"key": "B", "text": "Classni merosdan olib tashlash"},
      {"key": "C", "text": "Obyektni chop etish"},
      {"key": "D", "text": "Modulni qayta yuklash"}
    ],
    "answer": "A",
    "explanation": "Setter qiymatni tekshirib, noto‘g‘ri qiymatni qabul qilmaslikka yordam beradi."
  },
  {
    "id": 117,
    "section": "33-dars: OOP munosabatlari",
    "text": "Kompozitsiya odatda qaysi munosabatni ifodalaydi?",
    "options": [
      {"key": "A", "text": "is-a"},
      {"key": "B", "text": "has-a"},
      {"key": "C", "text": "same-as"},
      {"key": "D", "text": "calls-a"}
    ],
    "answer": "B",
    "explanation": "Kompozitsiyada bir obyekt boshqa obyektni tarkibiy qism sifatida saqlaydi."
  },
  {
    "id": 118,
    "section": "33-dars: OOP munosabatlari",
    "text": "__slots__ ishlatilganda odatda qaysi xususiyat o‘zgaradi?",
    "options": [
      {"key": "A", "text": "Ruxsat etilgan instance atributlari cheklanadi"},
      {"key": "B", "text": "Barcha metodlar static bo‘ladi"},
      {"key": "C", "text": "Class meros ola olmaydi"},
      {"key": "D", "text": "Obyektlar avtomatik JSON bo‘ladi"}
    ],
    "answer": "A",
    "explanation": "__slots__ ko‘rsatilgan atributlarni cheklaydi; __dict__ alohida qo‘shilmagan bo‘lsa dinamik atributlar bo‘lmasligi mumkin."
  },
  {
    "id": 119,
    "section": "33-dars: Dataclass",
    "text": "@dataclass(frozen=True) odatda qanday xatti-harakat beradi?",
    "options": [
      {"key": "A", "text": "Oddiy tayinlash orqali field qiymatini o‘zgartirishni taqiqlaydi"},
      {"key": "B", "text": "Obyektni avtomatik o‘chiradi"},
      {"key": "C", "text": "Barcha metodlarni abstract qiladi"},
      {"key": "D", "text": "Faqat bitta obyekt yaratishga ruxsat beradi"}
    ],
    "answer": "A",
    "explanation": "frozen dataclass fieldlarini oddiy tayinlash orqali qayta o‘rnatishga yo‘l qo‘ymaydi."
  },
  {
    "id": 120,
    "section": "33-dars: Dataclass",
    "text": "Dataclass ichida har obyekt uchun alohida bo‘sh ro‘yxat kerak. Qaysi yechim to‘g‘ri?",
    "options": [
      {"key": "A", "text": "items: list = []"},
      {"key": "B", "text": "items: list = field(default_factory=list)"},
      {"key": "C", "text": "items: list = list"},
      {"key": "D", "text": "items: list = None; hamma obyektga bitta ro‘yxat"}
    ],
    "answer": "B",
    "explanation": "default_factory=list har bir obyekt yaratilganda yangi ro‘yxat yaratadi."
  }
]);
