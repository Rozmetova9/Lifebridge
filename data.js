// LifeBridge — Imkoniyatlar bazasi va boshlang‘ich ma’lumotlar
// Izoh: Ushbu fayl ES modul sifatida emas, oddiy global o‘zgaruvchi sifatida yuklanadi,
// shuning uchun index.html faylini to‘g‘ridan-to‘g‘ri brauzerda (file://) ochganda ham xatosiz ishlaydi.

window.LIFEBRIDGE_DATA = {
  opportunities: [
    // ===================== BEPUL KURSLAR =====================
    {
      id: "course-cs50",
      category: "course",
      title: "CS50x: Kompyuter fanlari va dasturlashga kirish",
      organizer: "Harvard University (edX)",
      field: "IT va Dasturlash",
      language: "Inglizcha",
      format: "Onlayn (o‘z sur’atida)",
      level: "Boshlang‘ich",
      deadline: "Doimiy ochiq",
      deadlineDate: null,
      featured: true,
      tags: ["C", "Python", "SQL", "Web", "Algoritmlar"],
      description:
        "Dunyodagi eng mashhur kompyuter fanlari kursi. Algoritmik fikrlash, C, Python, SQL, HTML/CSS va JavaScript asoslarini real amaliy loyihalar orqali bepul o‘rgatadi.",
      benefits: [
        "100% bepul video ma’ruzalar va amaliy topshiriqlar",
        "Harvard o‘qituvchilari tomonidan tayyorlangan laboratoriya ishlari",
        "Barcha topshiriqlarni bajarganda CS50 bepul sertifikati"
      ],
      requirements: [
        "Dasturlash bo‘yicha oldindan tajriba talab etilmaydi",
        "Ingliz tilini boshlang‘ich/o‘rta darajada tushunish",
        "Kompyuter va barqaror internet"
      ],
      suggestedSteps: [
        "edX yoki CS50 rasmiy saytida ro‘yxatdan o‘tish",
        "0-hafta (Scratch) va 1-hafta (C) darslarini ko‘rish",
        "Har hafta kamida 1 ta Problem Set topshirig‘ini yechish",
        "Yakuniy loyihani (Final Project) topshirish"
      ],
      url: "https://cs50.harvard.edu/x/"
    },
    {
      id: "course-freecodecamp",
      category: "course",
      title: "Responsive Web Design & JavaScript Algorithms",
      organizer: "freeCodeCamp",
      field: "IT va Dasturlash",
      language: "Inglizcha",
      format: "Interaktiv amaliyot",
      level: "Boshlang‘ich – O‘rta",
      deadline: "Doimiy ochiq",
      deadlineDate: null,
      featured: true,
      tags: ["HTML", "CSS", "JavaScript", "Frontend", "Sertifikat"],
      description:
        "Brauzerning o‘zida kod yozib o‘rganishga asoslangan to‘liq bepul platforma. HTML5, zamonaviy CSS Flexbox/Grid va JavaScript algoritmlarini bosqichma-bosqich o‘rgatadi.",
      benefits: [
        "Mutlaqo bepul va reklamasiz interaktiv darslar",
        "Har bir bo‘lim yakunida 5 ta amaliy loyiha",
        "Tekshiriladigan bepul xalqaro sertifikat"
      ],
      requirements: [
        "Shaxsiy kompyuter yoki noutbuk",
        "Kuniga 1–2 soat muntazam amaliyot"
      ],
      suggestedSteps: [
        "freeCodeCamp platformasida profil yaratish",
        "Responsive Web Design bo‘limidagi 5 ta loyihani bajarish",
        "JavaScript Algorithms bo‘limini boshlash"
      ],
      url: "https://www.freecodecamp.org/"
    },
    {
      id: "course-uzbekcoders",
      category: "course",
      title: "O‘zbek tilidagi IT va raqamli ko‘nikmalar kurslari",
      organizer: "UzbekCoders / Coursera hamkorligi",
      field: "IT va Dasturlash",
      language: "O‘zbekcha",
      format: "Onlayn video + test",
      level: "Boshlang‘ich",
      deadline: "2027-06-30",
      deadlineDate: "2027-06-30",
      featured: true,
      tags: ["Python", "Data Analysis", "Frontend", "O‘zbek tilida"],
      description:
        "O‘zbekistonlik yoshlar uchun davlat ko‘magida taqdim etilgan bepul IT ta’lim dasturi. Dasturlash, ma’lumotlar tahlili va sun’iy intellekt asoslarini o‘rganish imkoniyati.",
      benefits: [
        "O‘zbek tilidagi tushunarli darslar va hamjamiyat",
        "Xalqaro Coursera platformasiga bepul kirish imkoniyatlari",
        "Bitiruvchilar uchun sertifikat va tanlovlar"
      ],
      requirements: [
        "O‘zbekiston fuqarosi bo‘lish (yoshlar toifasi)",
        "OneID yoki platforma orqali ro‘yxatdan o‘tish"
      ],
      suggestedSteps: [
        "UzbekCoders portalida ro‘yxatdan o‘tish",
        "O‘zingizga mos yo‘nalishni (Frontend, Python yoki Data) tanlash",
        "Birinchi modulni tugatib sertifikat olish"
      ],
      url: "https://uzbekcoders.uz/"
    },
    {
      id: "course-british-council-ielts",
      category: "course",
      title: "IELTS va Akademik Ingliz tili tayyorlov kursi",
      organizer: "British Council / FutureLearn",
      field: "Tillar",
      language: "Inglizcha",
      format: "Onlayn modul",
      level: "O‘rta (B1+)",
      deadline: "Doimiy ochiq",
      deadlineDate: null,
      featured: false,
      tags: ["IELTS", "Listening", "Writing", "Ingliz tili"],
      description:
        "IELTS imtihonining barcha 4 ta bo‘limi (Listening, Reading, Writing, Speaking) bo‘yicha rasmiy strategiyalar, namuna savollar va baholash mezonlarini tushuntiruvchi bepul kurs.",
      benefits: [
        "Imtihon tuzuvchilaridan ishonchli strategiyalar",
        "Writing Task 1 va Task 2 tahlillari",
        "O‘zingizga qulay vaqtda o‘rganish"
      ],
      requirements: [
        "Ingliz tilidan kamida B1 (Intermediate) baza",
        "Muntazam lug‘at va amaliyot mashqlari"
      ],
      suggestedSteps: [
        "British Council bepul tayyorlov sahifasiga kirish",
        "Diagnostic test topshirib darajani aniqlash",
        "Writing va Speaking bo‘yicha kunlik mashq rejasi tuzish"
      ],
      url: "https://takeielts.britishcouncil.org/take-ielts/prepare/free-ielts-practice-tests"
    },
    {
      id: "course-khan-math",
      category: "course",
      title: "Matematika, Fizika va SAT tayyorlov darslari",
      organizer: "Khan Academy",
      field: "Fan va Matematika",
      language: "Ruscha / Inglizcha",
      format: "Interaktiv video + mashqlar",
      level: "Maktab / Abituriyent",
      deadline: "Doimiy ochiq",
      deadlineDate: null,
      featured: false,
      tags: ["Matematika", "SAT", "Fizika", "Abituriyent"],
      description:
        "Maktab o‘quvchilari va xalqaro universitetlarga SAT orqali hujjat topshirmoqchi bo‘lgan yoshlar uchun algebra, geometriya, ehtimollar nazariyasi va fizika bo‘yicha bepul kurslar.",
      benefits: [
        "Rasmiy College Board hamkorligidagi SAT Math tayyorlovi",
        "Har bir mavzu bo‘yicha darhol tekshiriladigan testlar",
        "Shaxsiy progress grafigi"
      ],
      requirements: [
        "Bepul akkaunt ochish",
        "Kuniga 45 daqiqa mashq yechish"
      ],
      suggestedSteps: [
        "Khan Academy saytida sinf yoki SAT bo‘limini tanlash",
        "Algebra asoslari testini topshirish",
        "Zaif mavzular bo‘yicha video darslarni ko‘rish"
      ],
      url: "https://www.khanacademy.org/"
    },
    {
      id: "course-figma-uiux",
      category: "course",
      title: "Figma va UI/UX Dizayn asoslari",
      organizer: "Figma Learn & Google UX (Audit)",
      field: "Dizayn",
      language: "Inglizcha",
      format: "Onlayn darsliklar",
      level: "Boshlang‘ich",
      deadline: "Doimiy ochiq",
      deadlineDate: null,
      featured: false,
      tags: ["UI/UX", "Figma", "Prototyping", "Dizayn"],
      description:
        "Mobil ilovalar va veb-saytlar interfeysini yaratish, Auto Layout, komponentlar tizimi va foydalanuvchi tajribasini (UX) loyihalashni noldan o‘rgatadi.",
      benefits: [
        "Figma rasmiy qo‘llanmalari va bepul shablonlar",
        "Portfolio uchun ilk 2 ta loyiha yaratish imkoniyati",
        "Talabalar uchun Figma Pro bepul tarifi"
      ],
      requirements: [
        "Bepul Figma akkaunti",
        "Dizaynga qiziqish va kuzatuvchanlik"
      ],
      suggestedSteps: [
        "Figma’da bepul akkaunt ochish",
        "Figma Learn bo‘limidagi boshlang‘ich darslarni o‘tish",
        "Sevimli ilovangizning 3 ta ekranini qayta chizib ko‘rish"
      ],
      url: "https://help.figma.com/hc/en-us/categories/360002051613"
    },

    // ===================== GRANT VA STIPENDIYALAR =====================
    {
      id: "grant-el-yurt-umidi",
      category: "grant",
      title: "“El-Yurt Umidi” jamg‘armasi xorijda ta’lim stipendiyasi",
      organizer: "“El-Yurt Umidi” jamg‘armasi (O‘zbekiston)",
      field: "Ta'lim va Grant",
      language: "O‘zbekcha",
      format: "To‘liq grant (Bakalavr / Magistr / PhD)",
      level: "Bitiruvchilar va talabalar",
      deadline: "2027-03-20",
      deadlineDate: "2027-03-20",
      featured: true,
      tags: ["100% grant", "Xorijda ta’lim", "Bakalavr", "Magistratura"],
      description:
        "Iqtidorli o‘zbekistonlik yoshlarning dunyodagi Top-300 universitetlarda bakalavriat, magistratura va doktorantura bosqichlarida o‘qishini to‘liq moliyalashtiruvchi davlat stipendiyasi.",
      benefits: [
        "O‘qish kontrakt to‘lovi 100% qoplanadi",
        "Oylik yashash, turar joy va ovqatlanish stipendiyasi",
        "Aviachipta va tibbiy sug‘urta xarajatlari"
      ],
      requirements: [
        "O‘zbekiston Respublikasi fuqaroligi",
        "Xorijiy universitetdan taklifnoma (Conditional/Unconditional Offer)",
        "Til sertifikati (IELTS/TOEFL) va tanlov bosqichlaridan o‘tish"
      ],
      suggestedSteps: [
        "Top-300 ro‘yxatidan maqsadli 3 ta universitet tanlash",
        "IELTS 6.5–7.5+ sertifikatini olish",
        "Motivatsion insho va tavsiyanomalarni tayyorlash",
        "Jamg‘arma portaliga hujjatlarni topshirish"
      ],
      url: "https://eyuf.uz/"
    },
    {
      id: "grant-daad",
      category: "grant",
      title: "DAAD Germaniya Magistratura va Tadqiqot Grantlari",
      organizer: "DAAD (Germaniya akademik almashinuv xizmati)",
      field: "Ta'lim va Grant",
      language: "Inglizcha",
      format: "100% to‘liq stipendiya",
      level: "Bakalavr bitiruvchilari",
      deadline: "2027-02-15",
      deadlineDate: "2027-02-15",
      featured: true,
      tags: ["100% grant", "Germaniya", "Magistratura", "Stipendiya"],
      description:
        "Germaniyaning yetakchi universitetlarida magistratura va tadqiqot dasturlarida o‘qish uchun mo‘ljallangan nufuzli stipendiya dasturi.",
      benefits: [
        "Oylik 934 yevro (magistratura) stipendiya",
        "Tibbiy sug‘urta va yo‘l xarajatlari qoplamasi",
        "Germaniya davlat universitetlarida bepul ta’lim"
      ],
      requirements: [
        "Yuqori GPA ko‘rsatkichiga ega bakalavr diplomi",
        "Ingliz (IELTS 6.5+) yoki nemis tili sertifikati",
        "Aniq yozilgan Motivatsion xat va CV"
      ],
      suggestedSteps: [
        "DAAD ma’lumotlar bazasidan ingliz tilidagi 2 ta dastur topish",
        "Professorlardan 2 ta tavsiyanoma olish",
        "Europass CV va Motivatsion xatni tayyorlash"
      ],
      url: "https://www.daad.de/en/"
    },
    {
      id: "grant-flex",
      category: "grant",
      title: "FLEX — Maktab o‘quvchilari uchun AQSh almashinuv dasturi",
      organizer: "American Councils / AQSh Davlat departamenti",
      field: "Ta'lim va Grant",
      language: "Inglizcha",
      format: "1 yillik to‘liq grant",
      level: "9–11-sinf o‘quvchilari",
      deadline: "2027-01-25",
      deadlineDate: "2027-01-25",
      featured: true,
      tags: ["100% grant", "AQSh", "Maktab o‘quvchilari", "Almashinuv"],
      description:
        "O‘zbekistonlik yuqori sinf o‘quvchilariga AQSh maktablarida 1 o‘quv yili davomida bepul o‘qish va amerikalik oilada yashash imkonini beruvchi dastur.",
      benefits: [
        "Borish-kelish aviachiptalari va viza xarajatlari",
        "Amerikalik mezbon oilada yashash va ovqatlanish",
        "Oylik shaxsiy xarajatlar uchun stipendiya"
      ],
      requirements: [
        "Belgilangan yosh va sinf talablariga mos kelish",
        "Ingliz tilini yaxshi bilish va maktab baholari yaxshi bo‘lishi",
        "3 bosqichli onlayn test va suhbatdan o‘tish"
      ],
      suggestedSteps: [
        "FLEX rasmiy saytida ariza sanasi va yosh mezonini tekshirish",
        "1-bosqich ingliz tili testi va insholarga tayyorlanish",
        "Suhbat va guruh o‘yinlari bosqichini mashq qilish"
      ],
      url: "https://discoverflex.org/"
    },
    {
      id: "grant-turkiye-burslari",
      category: "grant",
      title: "Türkiye Bursları — Turkiya hukumati stipendiyasi",
      organizer: "YTB (Turkiya)",
      field: "Ta'lim va Grant",
      language: "Inglizcha",
      format: "100% to‘liq grant",
      level: "Bakalavr / Magistr / PhD",
      deadline: "2027-02-20",
      deadlineDate: "2027-02-20",
      featured: false,
      tags: ["100% grant", "Turkiya", "Yotoqxona", "Stipendiya"],
      description:
        "Turkiyaning eng nufuzli universitetlarida bakalavr, magistratura va doktorantura bosqichlarida bepul ta’lim olish uchun yagona ariza tizimi.",
      benefits: [
        "Universitet to‘lovi va bepul davlat yotoqxonasi",
        "1 yillik bepul turk tili kursi",
        "Oylik stipendiya, tibbiy sug‘urta va ikki tomonlama aviachipta"
      ],
      requirements: [
        "Bakalavr uchun kamida 70% (tibbiyot uchun 90%) o‘zlashtirish",
        "Yosh chegarasiga moslik (bakalavr < 21, magistr < 30)",
        "Ijtimoiy faollik va akademik yutuqlar"
      ],
      suggestedSteps: [
        "Attestat/diplom va baholar varaqasini tarjima qildirish",
        "TBBS tizimida shaxsiy profilni to‘ldirish",
        "Maqsad bayonoti (Letter of Intent) yozish"
      ],
      url: "https://www.turkiyeburslari.gov.tr/"
    },
    {
      id: "grant-techgirls",
      category: "grant",
      title: "TechGirls — Qizlar uchun AQSh STEM va Texnologiya dasturi",
      organizer: "Legacy International / AQSh Davlat departamenti",
      field: "IT va Dasturlash",
      language: "Inglizcha",
      format: "Yozgi xalqaro grant",
      level: "15–17 yoshli qizlar",
      deadline: "2027-01-18",
      deadlineDate: "2027-01-18",
      featured: true,
      tags: ["100% grant", "STEM", "Qizlar uchun", "AQSh"],
      description:
        "Texnologiya, muhandislik va matematika (STEM) sohasiga qiziquvchi 15–17 yoshli qizlar uchun AQShda o‘tadigan intensiv yozgi ta’lim va mentorlik dasturi.",
      benefits: [
        "Barcha safar, yashash va ta’lim xarajatlari qoplanadi",
        "Virginia Tech universitetida amaliy kodlash lageri",
        "O‘zbekistonga qaytgach ijtimoiy loyiha uchun mentorlik"
      ],
      requirements: [
        "15–17 yosh oralig‘ida bo‘lish",
        "STEM sohasida qiziqish va boshlang‘ich loyihalar",
        "Ingliz tilida erkin muloqot qila olish"
      ],
      suggestedSteps: [
        "Ariza savollariga kuchli va samimiy javoblar tayyorlash",
        "O‘qituvchi yoki mentordan tavsiyanoma olish",
        "Jamiyat uchun qilmoqchi bo‘lgan texnologik loyiha g‘oyasini yozish"
      ],
      url: "https://techgirlsglobal.org/"
    },

    // ===================== TANLOV VA OLIMPIADALAR =====================
    {
      id: "olympiad-al-xorazmiy-vorislari",
      category: "olympiad",
      title: "“Al-Xorazmiy vorislari” Respublika IT va loyihalar tanlovi",
      organizer: "Raqamli texnologiyalar vazirligi & hamkorlar",
      field: "IT va Dasturlash",
      language: "O‘zbekcha",
      format: "Loyihalar tanlovi (Ofis/Onlayn)",
      level: "Maktab va yosh dasturchilar",
      deadline: "2027-04-10",
      deadlineDate: "2027-04-10",
      featured: true,
      tags: ["Al-Xorazmiy", "Veb-loyiha", "IT tanlov", "O‘zbekiston"],
      description:
        "Yoshlarning dasturlash, sun’iy intellekt, algoritmlar va ijtimoiy foydali veb-ilovalarni yaratish bo‘yicha salohiyatini namoyon etuvchi respublika miqyosidagi nufuzli tanlov.",
      benefits: [
        "G‘oliblar uchun qimmatbaho texnika, grantlar va sertifikatlar",
        "Real loyihani GitHub va portfolioda namoyish etish",
        "Respublika IT hamjamiyati va mentorlari bilan tanishuv"
      ],
      requirements: [
        "Ishlaydigan prototip yoki tayyor veb/mobil loyiha",
        "GitHub ombori (repository) va aniq taqdimot (README)",
        "Jamoaviy yoki yakka tartibda ishtirok etish"
      ],
      suggestedSteps: [
        "Muammoni aniqlash va loyiha konsepsiyasini tuzish",
        "MVP (ishlaydigan ilk talqin) ni yaratish",
        "Loyihani GitHub’ga yuklab, jonli havolasini tekshirish",
        "Taqdimot va demo video tayyorlash"
      ],
      url: "https://digital.uz/"
    },
    {
      id: "olympiad-president-tech-award",
      category: "olympiad",
      title: "President Tech Award — Startap va Hakaton tanlovi",
      organizer: "IT Park Uzbekistan",
      field: "Biznes va Startap",
      language: "O‘zbekcha",
      format: "Startap tanlovi + Hakaton",
      level: "Yoshlar va jamoalar",
      deadline: "2027-05-01",
      deadlineDate: "2027-05-01",
      featured: true,
      tags: ["Startap", "Hakaton", "1 mln $ fond", "IT Park"],
      description:
        "Sun’iy intellekt, ijtimoiy texnologiyalar, MicroSaaS, FinTech va GameDev yo‘nalishlaridagi eng yaxshi yoshlar startaplarini qo‘llab-quvvatlovchi yirik mukofot jamg‘armasiga ega tanlov.",
      benefits: [
        "Umumiy mukofot jamg‘armasi yirik pul grantlaridan iborat",
        "IT Park ekspertlaridan akseleratsiya va mentorlik",
        "Investorlar oldida Demo Day chiqishi"
      ],
      requirements: [
        "O‘zbekistonlik yoshlardan iborat jamoa",
        "Ishlaydigan MVP va biznes modeli",
        "Belgilangan muddatda ariza topshirish"
      ],
      suggestedSteps: [
        "3–5 kishilik jamoa (dasturchi, dizayner, biznes) yig‘ish",
        "Yo‘nalishni tanlab MVP ishlab chiqish",
        "Pitch deck (10 slaydli taqdimot) tayyorlash"
      ],
      url: "https://awards.gov.uz/"
    },
    {
      id: "olympiad-nasa-space-apps",
      category: "olympiad",
      title: "NASA International Space Apps Challenge",
      organizer: "NASA & Mahalliy Toshkent/Viloyat jamoalari",
      field: "IT va Dasturlash",
      language: "Inglizcha",
      format: "48 soatlik xalqaro hakaton",
      level: "Barcha darajalar",
      deadline: "2027-09-25",
      deadlineDate: "2027-09-25",
      featured: false,
      tags: ["Hakaton", "NASA", "Kosmos", "Xalqaro"],
      description:
        "Dunyodagi eng yirik global hakaton. Jamoalar NASA’ning ochiq ma’lumotlaridan foydalanib Yer va koinot muammolariga IT, dizayn yoki ilmiy yechimlar taklif qilishadi.",
      benefits: [
        "Global NASA sertifikati va xalqaro e’tirof",
        "Mahalliy va global bosqich sovrinlari",
        "48 soatda kuchli jamoaviy tajriba"
      ],
      requirements: [
        "1–6 kishilik jamoa",
        "Muammo yechimi bo‘yicha prototip va 30 soniyalik demo"
      ],
      suggestedSteps: [
        "Space Apps saytida Toshkent yoki onlayn lokatsiyani tanlash",
        "O‘zingizga mos chaqiriqni (Challenge) o‘rganish",
        "Jamoa rollarini taqsimlash"
      ],
      url: "https://www.spaceappschallenge.org/"
    },
    {
      id: "olympiad-icpc",
      category: "olympiad",
      title: "ICPC — Xalqaro talabalar dasturlash olimpiadasi",
      organizer: "ICPC Foundation & O‘zbekiston OTMlari",
      field: "IT va Dasturlash",
      language: "Inglizcha",
      format: "Jamoaviy algoritmik musobaqa",
      level: "OTM talabalari",
      deadline: "2027-10-10",
      deadlineDate: "2027-10-10",
      featured: false,
      tags: ["Algoritmlar", "C++", "Python", "Olimpiada"],
      description:
        "Dunyodagi eng nufuzli jamoaviy algoritmik dasturlash musobaqasi. 3 nafar talabadan iborat jamoa 5 soat ichida murakkab algoritmik masalalarni yechadi.",
      benefits: [
        "Big Tech kompaniyalari (Google, Meta, JetBrains) e’tibori",
        "Algoritm va ma’lumotlar tuzilmalari bo‘yicha eng kuchli amaliyot",
        "Xalqaro finalga yo‘llanma"
      ],
      requirements: [
        "Universitetda rasmiy ro‘yxatdan o‘tgan talaba bo‘lish",
        "3 kishilik jamoa va murabbiy"
      ],
      suggestedSteps: [
        "Codeforces va Robocontest’da har kuni 2 tadan masala yechish",
        "Jamoa bilan haftalik 5 soatlik virtual mashg‘ulot o‘tkazish",
        "OTM ichki saralash bosqichiga yozilish"
      ],
      url: "https://icpc.global/"
    },
    {
      id: "olympiad-fan-olimpiadasi",
      category: "olympiad",
      title: "Asosiy fanlar bo‘yicha Respublika Olimpiadasi",
      organizer: "Fan olimpiadalari markazi (Maktabgacha va maktab ta’limi vazirligi)",
      field: "Fan va Matematika",
      language: "O‘zbekcha",
      format: "Tuman → Viloyat → Respublika",
      level: "9–11-sinf o‘quvchilari",
      deadline: "2027-01-30",
      deadlineDate: "2027-01-30",
      featured: false,
      tags: ["Olimpiada", "Matematika", "Fizika", "Informatika"],
      description:
        "Matematika, fizika, kimyo, biologiya, informatika va ingliz tili fanlaridan o‘quvchilar o‘rtasida o‘tkaziladigan rasmiy respublika olimpiadasi.",
      benefits: [
        "Respublika g‘oliblariga OTMga imtiyozli kirish huquqi",
        "Pul mukofotlari va xalqaro olimpiadalar (IMO, IOI) saralashi",
        "Ustozlar va o‘quvchilar uchun e’tirof"
      ],
      requirements: [
        "Umumta’lim maktabi, akademik litsey yoki ixtisoslashtirilgan maktab o‘quvchisi bo‘lish",
        "Maktab/tuman bosqichidan muvaffaqiyatli o‘tish"
      ],
      suggestedSteps: [
        "O‘tgan yilgi tuman va viloyat bosqich masalalarini yuklab yechish",
        "Fan o‘qituvchisi bilan haftalik qo‘shimcha tayyorlov rejasi tuzish",
        "Maktab bosqichi sanasini aniqlashtirish"
      ],
      url: "https://olympiad.uzedu.uz/"
    }
  ],

  defaultGoals: [
    {
      id: "goal-demo-1",
      title: "Frontend va JavaScript asoslarini o‘rganish",
      category: "Kurs",
      priority: "high",
      deadline: "2027-03-01",
      status: "in-progress",
      notes: "freeCodeCamp va CS50x darslari orqali portfolioga 3 ta tayyor loyiha joylash.",
      steps: [
        { text: "HTML5 va CSS Flexbox/Grid bo‘limini tugatish", done: true },
        { text: "JavaScript DOM bilan ishlashni o‘rganish", done: true },
        { text: "GitHub sahifasini ochib loyihalarni yuklash", done: false }
      ]
    },
    {
      id: "goal-demo-2",
      title: "“Al-Xorazmiy vorislari” tanloviga loyiha tayyorlash",
      category: "Olimpiada",
      priority: "high",
      deadline: "2027-04-05",
      status: "planned",
      notes: "LifeBridge kabi ijtimoiy foydali veb-platforma ishlab chiqish va taqdimotga tayyorlash.",
      steps: [
        { text: "Loyiha funksiyalarini rejalashtirish", done: true },
        { text: "Asosiy interfeys va funksionalni yozish", done: false },
        { text: "GitHub Pages’da joylashtirib tekshirish", done: false }
      ]
    }
  ]
};
