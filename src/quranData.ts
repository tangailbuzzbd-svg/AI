export interface SurahHeader {
  id: number;
  name: string;
  english: string;
  meaning: string;
  verses: number;
  type: "Meccan" | "Medinan";
}

export interface Ayah {
  numberInSurah: number;
  arabic: string;
  english: string;
  bangla: string;
  pronunciation?: string;
}

export const ALL_SURAHS: SurahHeader[] = [
  { id: 1, name: "الفاتحة", english: "Al-Fatihah", meaning: "আল-ফাতিহা (ভূমিকা)", verses: 7, type: "Meccan" },
  { id: 2, name: "البقرة", english: "Al-Baqarah", meaning: "আল-বাক্বারাহ (গাভী)", verses: 286, type: "Medinan" },
  { id: 3, name: "آل عمران", english: "Ali 'Imran", meaning: "আলে ইমরান (ইমরানের পরিবার)", verses: 200, type: "Medinan" },
  { id: 4, name: "النساء", english: "An-Nisa", meaning: "আন-নিসা (নারী)", verses: 176, type: "Medinan" },
  { id: 5, name: "المائدة", english: "Al-Ma'idah", meaning: "আল-মায়েদাহ (খাদ্য পরিবেশিত টেবিল)", verses: 120, type: "Medinan" },
  { id: 6, name: "الأنعام", english: "Al-An'am", meaning: "আল-আনআম (গৃহপালিত পশু)", verses: 165, type: "Meccan" },
  { id: 7, name: "الأعراف", english: "Al-A'raf", meaning: "আল-আরাফ (উঁচু স্থানসমূহ)", verses: 206, type: "Meccan" },
  { id: 8, name: "الأنفال", english: "Al-Anfal", meaning: "আল-আনফাল (যুদ্ধ-লব্ধ ধনসম্পদ)", verses: 75, type: "Medinan" },
  { id: 9, name: "التوبة", english: "At-Tawbah", meaning: "আত-তাওবাহ (অনুতাপ)", verses: 129, type: "Medinan" },
  { id: 10, name: "يونس", english: "Yunus", meaning: "ইউনূস (নবী ইউনুস)", verses: 109, type: "Meccan" },
  { id: 11, name: "هود", english: "Hud", meaning: "হূদ (নবী হূদ)", verses: 123, type: "Meccan" },
  { id: 12, name: "يوسف", english: "Yusuf", meaning: "ইউসুফ (নবী ইউসুফ)", verses: 111, type: "Meccan" },
  { id: 13, name: "الرعد", english: "Ar-Ra'd", meaning: "আর-রাদ (বজ্রপাত)", verses: 43, type: "Medinan" },
  { id: 14, name: "إبراهيم", english: "Ibrahim", meaning: "ইব্রাহীম (নবী ইব্রাহীম)", verses: 52, type: "Meccan" },
  { id: 15, name: "الحجر", english: "Al-Hijr", meaning: "আল-হিজর (পাথুরে পাহাড়)", verses: 99, type: "Meccan" },
  { id: 16, name: "النحل", english: "An-Nahl", meaning: "An-Nahl (مৌমাছি)", verses: 128, type: "Meccan" },
  { id: 17, name: "الإسراء", english: "Al-Isra", meaning: "আল-ইসরা (নৈশ ভ্রমণ)", verses: 111, type: "Meccan" },
  { id: 18, name: "الكهف", english: "Al-Kahf", meaning: "আল-কাহফ (গুহা)", verses: 110, type: "Meccan" },
  { id: 19, name: "مريم", english: "Maryam", meaning: "মারিয়াম (ঈসা নবীর মা মারিয়াম)", verses: 98, type: "Meccan" },
  { id: 20, name: "طه", english: "Ta-Ha", meaning: "ত্ব-হা (রহস্যময় হরফ)", verses: 135, type: "Meccan" },
  { id: 21, name: "الأنبياء", english: "Al-Anbiya", meaning: "আল-আম্বিয়া (নবীগণ)", verses: 112, type: "Meccan" },
  { id: 22, name: "الحج", english: "Al-Hajj", meaning: "আল-হাজ্জ (হজ্জ)", verses: 78, type: "Medinan" },
  { id: 23, name: "المؤمنون", english: "Al-Mu'minun", meaning: "আল-মুমিনূন (বিশ্বাসীগণ)", verses: 118, type: "Meccan" },
  { id: 24, name: "النور", english: "An-Nur", meaning: "আন-নূর (আলো)", verses: 64, type: "Medinan" },
  { id: 25, name: "الفرقان", english: "Al-Furqan", meaning: "আল-ফুরক্বান (সত্য-মিথ্যার পার্থক্যকারী)", verses: 77, type: "Meccan" },
  { id: 26, name: "الشعراء", english: "Ash-Shu'ara", meaning: "আশ-শুআরা (কবিগণ)", verses: 227, type: "Meccan" },
  { id: 27, name: "النمل", english: "An-Naml", meaning: "An-Naml (পিপীলিকা)", verses: 93, type: "Meccan" },
  { id: 28, name: "القصص", english: "Al-Qasas", meaning: "আল-ক্বসাস (কাহিনীসমূহ)", verses: 88, type: "Meccan" },
  { id: 29, name: "العنكبوت", english: "Al-Ankabut", meaning: "আল-আনকাবূত (মাকড়সা)", verses: 69, type: "Meccan" },
  { id: 30, name: "الروم", english: "Ar-Rum", meaning: "আর-রূম (রোম সাম্রাজ্য)", verses: 60, type: "Meccan" },
  { id: 31, name: "لقمان", english: "Luqman", meaning: "লুকমান (জ্ঞানী লোক লুকমান)", verses: 34, type: "Meccan" },
  { id: 32, name: "السجدة", english: "As-Sajdah", meaning: "আস-সাজদাহ (সিজদা)", verses: 30, type: "Meccan" },
  { id: 33, name: "الأحزاب", english: "Al-Ahzab", meaning: "আল-আহযাব (মিত্র বাহিনী)", verses: 73, type: "Medinan" },
  { id: 34, name: "سبإ", english: "Saba", meaning: "সাবা (সাবা নগরী)", verses: 54, type: "Meccan" },
  { id: 35, name: "فاطر", english: "Fatir", meaning: "ফাতির (সৃষ্টিকর্তা)", verses: 45, type: "Meccan" },
  { id: 36, name: "يس", english: "Ya-Sin", meaning: "ইয়াসিন (রহস্যময় হরফ)", verses: 83, type: "Meccan" },
  { id: 37, name: "الصافات", english: "As-Saffat", meaning: "আস-সাফফাত (সারিবদ্ধভাবে দাঁড়ানো ফেরেশতা)", verses: 182, type: "Meccan" },
  { id: 38, name: "ص", english: "Sad", meaning: "সোয়াদ (রহস্যময় হরফ)", verses: 88, type: "Meccan" },
  { id: 39, name: "الزمر", english: "Az-Zumar", meaning: "আয-যুমার (দলসমূহ)", verses: 75, type: "Meccan" },
  { id: 40, name: "غافر", english: "Ghafir", meaning: "গাফির (ক্ষমাশীল আল্লাহ)", verses: 85, type: "Meccan" },
  { id: 41, name: "فصلت", english: "Fussilat", meaning: "ফুসসিলাত (বিস্তারিত বিবরণ)", verses: 54, type: "Meccan" },
  { id: 42, name: "الشورى", english: "Ash-Shura", meaning: "আশ-শূরা (পরামর্শ)", verses: 53, type: "Meccan" },
  { id: 43, name: "الزخرف", english: "Az-Zukhruf", meaning: "আয-যুখরুফ (সোনার অলংকার)", verses: 89, type: "Meccan" },
  { id: 44, name: "الدخان", english: "Ad-Dukhan", meaning: "আদ-দুখান (ধোঁয়া)", verses: 59, type: "Meccan" },
  { id: 45, name: "الجاثية", english: "Al-Jathiyah", meaning: "আল-জাছিয়াহ (নতজানু)", verses: 37, type: "Meccan" },
  { id: 46, name: "الأحقاف", english: "Al-Ahqaf", meaning: "আল-আহক্বাফ (বালিময় পাহাড়)", verses: 35, type: "Meccan" },
  { id: 47, name: "محمد", english: "Muhammad", meaning: "মুহাম্মদ (নবী মুহাম্মদ)", verses: 38, type: "Medinan" },
  { id: 48, name: "الفتح", english: "Al-Fath", meaning: "আল-ফাতহ (বিজয়)", verses: 29, type: "Medinan" },
  { id: 49, name: "الحجرات", english: "Al-Hujurat", meaning: "আল-হুজুরাত (বাসকক্ষসমূহ)", verses: 18, type: "Medinan" },
  { id: 50, name: "ق", english: "Qaf", meaning: "ক্বাফ (রহস্যময় হরফ)", verses: 45, type: "Meccan" },
  { id: 51, name: "الذاريات", english: "Adh-Dhariyat", meaning: "আজ-জারিয়াত (বিক্ষিপ্তকারী বাতাস)", verses: 60, type: "Meccan" },
  { id: 52, name: "الطور", english: "At-Tur", meaning: "আত-তূর (তূর পাহাড়)", verses: 49, type: "Meccan" },
  { id: 53, name: "النجم", english: "An-Najm", meaning: "আন-নাজম (তারা)", verses: 62, type: "Meccan" },
  { id: 54, name: "القمر", english: "Al-Qamar", meaning: "আল-ক্বামার (চাঁদ)", verses: 55, type: "Meccan" },
  { id: 55, name: "الرحمن", english: "Ar-Rahman", meaning: "আর-রাহমান (পরম দয়ালু আল্লাহ)", verses: 78, type: "Medinan" },
  { id: 56, name: "الواقعة", english: "Al-Waqi'ah", meaning: "আল-ওয়াক্বিআহ (কেয়ামতের মহাসংঘটন)", verses: 96, type: "Meccan" },
  { id: 57, name: "الحديد", english: "Al-Hadid", meaning: "আল-হাদীদ (লোহা)", verses: 29, type: "Medinan" },
  { id: 58, name: "المجادلة", english: "Al-Mujadilah", meaning: "আল-মুজাদালাহ (অভিযোগকারিণী রমণী)", verses: 22, type: "Medinan" },
  { id: 59, name: "الحشر", english: "Al-Hashr", meaning: "আল-হাশর (সমাবেশ/তাাড়ন)", verses: 24, type: "Medinan" },
  { id: 60, name: "الممتحنة", english: "Al-Mumtahanah", meaning: "আল-মুমতাহানাহ (পরীক্ষার্থিনী নারী)", verses: 13, type: "Medinan" },
  { id: 61, name: "الصف", english: "As-Saff", meaning: "আস-সাফ (যুদ্ধ সারি)", verses: 14, type: "Medinan" },
  { id: 62, name: "الجمعة", english: "Al-Jumu'ah", meaning: "আল-জুমুআহ (শুক্রবার)", verses: 11, type: "Medinan" },
  { id: 63, name: "المنافقون", english: "Al-Munafiqun", meaning: "আল-মুনাফিকূন (কপটি দল)", verses: 11, type: "Medinan" },
  { id: 64, name: "التغابن", english: "At-Taghabun", meaning: "আত-তাগাবুন (ক্ষতি/হার-জিত)", verses: 18, type: "Medinan" },
  { id: 65, name: "الطلاق", english: "At-Talaq", meaning: "আত-তালাক্ব (বিবাহ বিচ্ছেদ)", verses: 12, type: "Medinan" },
  { id: 66, name: "التحريم", english: "At-Tahrim", meaning: "আত-তাহরীম (নিষিদ্ধকরণ)", verses: 12, type: "Medinan" },
  { id: 67, name: "الملك", english: "Al-Mulk", meaning: "আল-মূলক (সার্বভৌম কর্তৃত্ব)", verses: 30, type: "Meccan" },
  { id: 68, name: "القلم", english: "Al-Qalam", meaning: "আল-ক্বলম (কলম)", verses: 52, type: "Meccan" },
  { id: 70, name: "المعارج", english: "Al-Ma'arij", meaning: "আল-মাআরিজ (উত্থানের পথসমূহ)", verses: 44, type: "Meccan" },
  { id: 71, name: "نوح", english: "Nuh", meaning: "নূহ (নবী নূহ)", verses: 28, type: "Meccan" },
  { id: 72, name: "الجن", english: "Al-Jinn", meaning: "আল-জ্বিন (জিন জাতি)", verses: 28, type: "Meccan" },
  { id: 73, name: "المزمل", english: "Al-Muzzammil", meaning: "আল-মুযযামমিল (বস্ত্রাবৃত)", verses: 20, type: "Meccan" },
  { id: 74, name: "المدثر", english: "Al-Muddaththir", meaning: "আল-মুদদাছছির (কম্বল পরিহিত)", verses: 56, type: "Meccan" },
  { id: 75, name: "القيامة", english: "Al-Qiyamah", meaning: "আল-ক্বিয়ামাহ (পুনরুত্থান দিবস)", verses: 40, type: "Meccan" },
  { id: 76, name: "الإنسان", english: "Al-Insan", meaning: "আল-ইনসান (মানব জাতি)", verses: 31, type: "Medinan" },
  { id: 77, name: "المرسلات", english: "Al-Mursalat", meaning: "আল-মুরসালাত (প্রেরিত বায়ু)", verses: 50, type: "Meccan" },
  { id: 78, name: "النبإ", english: "An-Naba", meaning: "An-Naba (মহাবার্তা)", verses: 40, type: "Meccan" },
  { id: 79, name: "النازعات", english: "An-Nazi'at", meaning: "আন-নাযিআত (উৎপাটনকারী)", verses: 46, type: "Meccan" },
  { id: 80, name: "عبس", english: "Abasa", meaning: "আবাসা (ভ্রুকুটি করলেন)", verses: 42, type: "Meccan" },
  { id: 81, name: "التكوير", english: "At-Takwir", meaning: "আত-তাকবীর (অন্ধকারাচ্ছন্ন)", verses: 29, type: "Meccan" },
  { id: 82, name: "الانفطار", english: "Al-Infitar", meaning: "আল-ইনফিতার (বিদীর্ণ হওয়া)", verses: 19, type: "Meccan" },
  { id: 83, name: "المطففين", english: "Al-Mutaffifin", meaning: "আল-মুতাফফিফীন (পরিমাপে কমদানকারী)", verses: 36, type: "Meccan" },
  { id: 84, name: "الانشقاق", english: "Al-Inshiqaq", meaning: "আল-ইনশিক্বাক্ব (খন্ড-বিখন্ড হওয়া)", verses: 25, type: "Meccan" },
  { id: 85, name: "البروج", english: "Al-Buruj", meaning: "আল-বুরূজ (নক্ষত্রপুঞ্জ)", verses: 22, type: "Meccan" },
  { id: 86, name: "الطارق", english: "At-Tariq", meaning: "আত-তারিক্ব (রাতের আগমনকারী)", verses: 17, type: "Meccan" },
  { id: 87, name: "الأعلى", english: "Al-A'la", meaning: "আল-আলা (সর্বোচ্চ)", verses: 19, type: "Meccan" },
  { id: 88, name: "الغاشية", english: "Al-Ghashiyah", meaning: "আল-গাশিয়াহ (অভিভূতকারী বিপর্যয়)", verses: 26, type: "Meccan" },
  { id: 89, name: "الفجر", english: "Al-Fajr", meaning: "আল-ফজর (ভোরবেলা)", verses: 30, type: "Meccan" },
  { id: 90, name: "البلد", english: "Al-Balad", meaning: "আল-বালাদ (নগরী)", verses: 20, type: "Meccan" },
  { id: 91, name: "الشمس", english: "Ash-Shams", meaning: "আশ-শামস (সূর্য)", verses: 15, type: "Meccan" },
  { id: 92, name: "الليل", english: "Al-Layl", meaning: "আল-লাইল (রাত)", verses: 21, type: "Meccan" },
  { id: 93, name: "الضحى", english: "Ad-Duha", meaning: "আদ-দুহা (পূর্বাহ্নের রোদ)", verses: 11, type: "Meccan" },
  { id: 94, name: "الشرح", english: "Ash-Sharh", meaning: "আশ-শারহ (বক্ষ উন্মোচন)", verses: 8, type: "Meccan" },
  { id: 95, name: "التين", english: "At-Tin", meaning: "আত-তীন (ডুমুর ফল)", verses: 8, type: "Meccan" },
  { id: 96, name: "العلق", english: "Al-Alaq", meaning: "আল-আলাক্ব (রক্তপিন্ড)", verses: 19, type: "Meccan" },
  { id: 97, name: "القدر", english: "Al-Qadr", meaning: "আল-ক্বদর (মহিমান্বিত রজনী)", verses: 5, type: "Meccan" },
  { id: 98, name: "البينة", english: "Al-Bayyinah", meaning: "আল-বাইয়্যিনাহ (স্পষ্ট প্রমাণ)", verses: 8, type: "Medinan" },
  { id: 99, name: "الزلزلة", english: "Az-Zalzalah", meaning: "আয-যালযalah (ভূমিকম্প)", verses: 8, type: "Medinan" },
  { id: 100, name: "العاديات", english: "Al-Adiyat", meaning: "আল-আদিয়াত (অভিযানকারী তেজী ঘোড়া)", verses: 11, type: "Meccan" },
  { id: 101, name: "القارعة", english: "Al-Qari'ah", meaning: "আল-ক্বারিআহ (মহাসংকটময় আঘাত)", verses: 11, type: "Meccan" },
  { id: 102, name: "التكاثر", english: "At-Takathur", meaning: "আত-তাকাসুর (প্রাচুর্যের প্রতিযোগিতা)", verses: 8, type: "Meccan" },
  { id: 103, name: "العصر", english: "Al-Asr", meaning: "আল-আসর (সময় বা অপরাহ্ন)", verses: 3, type: "Meccan" },
  { id: 104, name: "الهمزة", english: "Al-Humazah", meaning: "আল-হুমাযাহ (পরনিন্দাকারী)", verses: 9, type: "Meccan" },
  { id: 105, name: "الفيل", english: "Al-Fil", meaning: "আল-ফীল (হাতি)", verses: 5, type: "Meccan" },
  { id: 106, name: "قريش", english: "Quraysh", meaning: "কুরাইশ (কুরাইশ গোত্র)", verses: 4, type: "Meccan" },
  { id: 107, name: "الماعون", english: "Al-Ma'un", meaning: "আল-মাউন (সাধারণ প্রয়োজনীয় জিনিসপত্র)", verses: 7, type: "Meccan" },
  { id: 108, name: "الكوثر", english: "Al-Kauthar", meaning: "আল-কাওসার (জান্নাতের ঝর্ণা কাওসার)", verses: 3, type: "Meccan" },
  { id: 109, name: "الكافرون", english: "Al-Kafirun", meaning: "আল-কাফিরুন (অবিশ্বাসীগণ)", verses: 6, type: "Meccan" },
  { id: 110, name: "النصر", english: "An-Nasr", meaning: "আন-নসর (ঐশ্বরিক সাহায্য ও বিজয়)", verses: 3, type: "Medinan" },
  { id: 111, name: "المسد", english: "Al-Masad", meaning: "আল-মাসাদ (খেজুরের পাকানো রশি)", verses: 5, type: "Meccan" },
  { id: 112, name: "الإخلاص", english: "Al-Ikhlas", meaning: "আল-ইখলাস (একত্ববাদ)", verses: 4, type: "Meccan" },
  { id: 113, name: "الفلق", english: "Al-Falaq", meaning: "আল-ফালাক্ব (ঊষালগ্ন বা প্রভাত)", verses: 5, type: "Meccan" },
  { id: 114, name: "الناس", english: "An-Nas", meaning: "আন-নাস (মানবজাতি)", verses: 6, type: "Meccan" }
];

export const OFFLINE_SURAHS: Record<number, Ayah[]> = {
  1: [
    {
      numberInSurah: 1,
      arabic: "بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ",
      english: "In the name of Allah, the Entirely Merciful, the Especially Merciful.",
      bangla: "পরম করুণাময় অসীম দয়ালু আল্লাহর নামে (শুরু করছি)।",
      pronunciation: "বিসমিল্লাহির রাহমানির রাহিম"
    },
    {
      numberInSurah: 2,
      arabic: "الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ",
      english: "All praise is [due] to Allah, Lord of the worlds -",
      bangla: "যাবতীয় প্রশংসা জগৎসমূহের প্রতিপালক আল্লাহরই জন্য,",
      pronunciation: "আলহামদু লিল্লাহি রাব্বিল আলামীন"
    },
    {
      numberInSurah: 3,
      arabic: "الرَّحْمَٰنِ الرَّحِيمِ",
      english: "The Entirely Merciful, the Especially Merciful,",
      bangla: "যিনি পরম করুণাময় ও অতি দয়ালু,",
      pronunciation: "আর-রাহমানির রাহীম"
    },
    {
      numberInSurah: 4,
      arabic: "مَالِكِ يَوْمِ الدِّينِ",
      english: "Sovereign of the Day of Recompense.",
      bangla: "যিনি বিচার দিনের মালিক।",
      pronunciation: "মালিকি ইয়াওমিদ্দীন"
    },
    {
      numberInSurah: 5,
      arabic: "إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ",
      english: "It is You we worship and You we ask for help.",
      bangla: "আমরা কেবল আপনারই ইবাদত করি এবং কেবল আপনারই সাহায্য প্রার্থনা করি।",
      pronunciation: "ইয়্যাকা নাবুদু ওয়া ইয়্যাকা নাস্তায়ীন"
    },
    {
      numberInSurah: 6,
      arabic: "اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ",
      english: "Guide us to the straight path -",
      bangla: "আমাদেরকে সরল-সঠিক পথ প্রদর্শন করুন,",
      pronunciation: "ইহদিনাস সিরাতাল মুস্তাকীম"
    },
    {
      numberInSurah: 7,
      arabic: "صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ",
      english: "The path of those upon whom You have bestowed favor, not of those who have evoked [Your] anger or of those who are astray.",
      bangla: "তাদের পথ যাদেরকে আপনি নিয়ামত দান করেছেন, তাদের পথ নয় যারা অভিশপ্ত হয়েছে এবং যারা পথভ্রষ্ট হয়েছে।",
      pronunciation: "সীরাতাল্লাযীনা আনআমতা আলাইহিম গায়রিল মাগদূবি আলাইহিম ওয়ালাদ্দাল্লীন"
    }
  ],
  112: [
    {
      numberInSurah: 1,
      arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ",
      english: "Say, \"He is Allah, [who is] One,",
      bangla: "বলুন, তিনিই আল্লাহ, একক-অদ্বিতীয়।",
      pronunciation: "কুল হুওয়াল্লাহু আহাদ"
    },
    {
      numberInSurah: 2,
      arabic: "اللَّهُ الصَّمَدُ",
      english: "Allah, the Eternal Refuge.",
      bangla: "আল্লাহ কারো মুখাপেক্ষী নন, সকলেই তাঁর মুখাপেক্ষী।",
      pronunciation: "আল্লাহুচ্ছামাদ"
    },
    {
      numberInSurah: 3,
      arabic: "لَمْ يَلِدْ وَلَمْ يُولَدْ",
      english: "He neither begets nor is born,",
      bangla: "তিনি কাউকে জন্ম দেননি এবং তাঁকেও কেউ জন্ম দেয়নি,",
      pronunciation: "লাম ইয়ালিদ ওয়া লাম ইউলাদ"
    },
    {
      numberInSurah: 4,
      arabic: "وَلَمْ يَكُن لَّهُ كُفُوًا أَحَدٌ",
      english: "Nor is there to Him any equivalent.\"",
      bangla: "এবং তাঁর সমকক্ষ আর কেউ নেই।",
      pronunciation: "ওয়া লাম ইয়াকুল্লাহু কুফুওয়ান আহাদ"
    }
  ],
  113: [
    {
      numberInSurah: 1,
      arabic: "قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ",
      english: "Say, \"I seek refuge in the Lord of daybreak",
      bangla: "বলুন, আমি আশ্রয় প্রার্থনা করছি প্রভাতের পালনকর্তার,",
      pronunciation: "কুল আউযু বিরাব্বিল ফালাক্ব"
    },
    {
      numberInSurah: 2,
      arabic: "مِن شَرِّ مَا خَلَقَ",
      english: "From the evil of that which He created",
      bangla: "তিনি যা সৃষ্টি করেছেন তার অনিষ্ট হতে,",
      pronunciation: "মিন শাররি মা খালাক্ব"
    },
    {
      numberInSurah: 3,
      arabic: "وَمِن شَرِّ غَاسِقٍ إِذَا وَقَبَ",
      english: "And from the evil of darkness when it settles",
      bangla: "এবং অন্ধকার রাত্রির অনিষ্ট হতে যখন তা গভীর অন্ধকারাচ্ছন্ন হয়,",
      pronunciation: "ওয়া মিন শাররি গাসিক্বিন ইযা ওয়াক্বাব"
    },
    {
      numberInSurah: 4,
      arabic: "وَمِن شَرِّ النَّفَّاثَاتِ فِي الْعُقَدِ",
      english: "And from the evil of the blowers in knots",
      bangla: "এবং গিরায় ফুঁৎকারদানকারী জাদুকরিণীদের অনিষ্ট হতে,",
      pronunciation: "ওয়া মিন শাররিন নাফফাসাতি ফিল উক্বাদ"
    },
    {
      numberInSurah: 5,
      arabic: "وَمِن شَرِّ حَسِدٍ إِذَا حَسَدَ",
      english: "And from the evil of an envier when he envies.\"",
      bangla: "এবং হিংসুকের অনিষ্ট হতে যখন সে হিংসা করে।",
      pronunciation: "ওয়া মিন শাররি হাসিদিন ইযা হাসাদ"
    }
  ],
  114: [
    {
      numberInSurah: 1,
      arabic: "قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
      english: "Say, \"I seek refuge in the Lord of mankind,",
      bangla: "বলুন, আমি আশ্রয় প্রার্থনা করছি মানুষের পালনকর্তার,",
      pronunciation: "কুল আউযু বিরাব্বিন নাস"
    },
    {
      numberInSurah: 2,
      arabic: "مَلِكِ النَّاسِ",
      english: "The Sovereign of mankind.",
      bangla: "মানুষের অধিপতির,",
      pronunciation: "মালিকিন নাস"
    },
    {
      numberInSurah: 3,
      arabic: "إِلَٰهِ النَّاسِ",
      english: "The God of mankind,",
      bangla: "মানুষের মা’বুদের,",
      pronunciation: "ইলাহিন নাস"
    },
    {
      numberInSurah: 4,
      arabic: "مِن شَرِّ الْوَسْوَاسِ الْخَنَّاسِ",
      english: "From the evil of the retreating whisperer -",
      bangla: "আত্মগোপনকারী কুমন্ত্রণাদাতার অনিষ্ট হতে,",
      pronunciation: "মিন শাররিল ওয়াসওয়াসিল খান্নাস"
    },
    {
      numberInSurah: 5,
      arabic: "الَّذِي يُوَسْوِسُ فِي صُدورِ النَّاسِ",
      english: "Who whispers [evil] into the breasts of mankind -",
      bangla: "যে মানুষের অন্তরে কুমন্ত্রণা দেয়,",
      pronunciation: "আল্লাযী ইউওয়াসউইসু ফী ছু দূরিন নাস"
    },
    {
      numberInSurah: 6,
      arabic: "مِنَ الْجِنَّةِ وَالنَّاسِ",
      english: "From among the jinn and mankind.\"",
      bangla: "জ্বিনদের মধ্য থেকে অথবা মানুষের মধ্য থেকে।",
      pronunciation: "মিনাল জিন্নাতি ওয়ান নাস"
    }
  ],
  255: [ // Ayatul Kursi (represented as id 255 for direct search convenience!)
    {
      numberInSurah: 255,
      arabic: "اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ ۚ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ ۚ لَّهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ ۚ مَن ذَا الَّذِي يَشْفَعُ عِندَهُ إِلَّا بِإِذْنِهِ ۚ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ ۚ وَلَا يُحِيطُونَ بِشَيْءٍ مِّنْ عِلْمِهِ إِلَّا بِمَا شَاءَ ۚ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ ۚ وَلَا يَئُودُهُ حِفْظُهُمَا ۚ وَهُوَ الْعَلِيُّ الْعَظِيمُ",
      english: "Allah - there is no deity except Him, the Ever-Living, the Sustainer of [all] existence. Neither drowsiness overtakes Him nor sleep. To Him belongs whatever is in the heavens and whatever is on the earth. Who is it that can intercede with Him except by His permission? He knows what is [presently] before them and what will be after them, and they encompass not a thing of His knowledge except for what He wills. His Kursi extends over the heavens and the earth, and their preservation tires Him not. And He is the Most High, the Most Great.",
      bangla: "আল্লাহ ছাড়া আর কোনো সত্য মাবুদ নেই, তিনি চিরঞ্জীব ও সবকিছুর ধারক। তন্দ্রা বা নিদ্রা তাঁকে স্পর্শ করতে পারে না। মহাকাশ ও পৃথিবীতে যা কিছু আছে সবই তাঁর। কে আছে এমন যে তাঁর অনুমতি ছাড়া তাঁর কাছে সুপারিশ করবে? তাদের সামনে ও পিছনে যা কিছু আছে তা সবই তিনি জানেন। তাঁর জ্ঞানের কিছুই তারা আয়ত্ত করতে পারে না, তবে তিনি যতটুকু ইচ্ছে করেন তা ছাড়া। তাঁর কুরসী সমস্ত আকাশ ও পৃথিবী জুড়ে পরিব্যাপ্ত এবং এ দুটোর রক্ষণাবেক্ষণ তাঁকে ক্লান্ত করে না। তিনি পরম উন্নত ও মহীয়ান।",
      pronunciation: "আল্লাহু লা ইলাহা ইল্লা হুয়াল হাইয়্যুল কাইয়্যুম, লা তা’খুযুহু সিনাতুওঁ ওয়া লা নাওম, লাহু মা ফিস্ সামাওয়াতি ওয়া মা ফিল আরয, মান যাল্লাযী ইয়াশফাউ ইন্দাহু ইল্লা বিইযনিহ, ইয়ালামু মা বাইনা আইদীহিম ওয়া মা খালফাহুম, ওয়া লা ইউহীতুনা বিশাইইম মিন ইলমিহী ইল্লা বিমা শাআ, ওয়াসীআ কুরসিয়্যুহুস সামাওয়াতি ওয়াল আরয, ওয়া লা ইয়াউদুহু হিফযুহুমা ওয়া হুয়াল আলিয়্যুল আযীম।"
    }
  ]
};

// Word level overrides for very common words to guarantee high accuracy
const WORD_MAP: Record<string, string> = {
  "bismillāhir": "বিসমিল্লাহির",
  "bismillahir": "বিসমিল্লাহির",
  "raḥmānir": "রাহমানির",
  "rahmanir": "রাহমানির",
  "raḥīm": "রাহীম",
  "rahim": "রাহীম",
  "al-ḥamdu": "আল-হামদু",
  "alhamdu": "আল-হামদু",
  "lillāhi": "লিল্লাহি",
  "lillahi": "লিল্লাহি",
  "rabbi": "রাব্বি",
  "rabbil": "রাব্বিল",
  "ālamīn": "আলামীন",
  "alamin": "আলামীন",
  "ar-raḥmānir-raḥīm": "আর-রহমানির-রহীম",
  "ar-raḥmān": "আর-রাহমান",
  "ar-raḥīm": "আর-রাহীম",
  "māliki": "মালিকি",
  "maliki": "মালিকি",
  "yawmi": "ইয়াওমি",
  "yawmid-dīn": "ইয়াওমিদ্দীন",
  "yawmiddin": "ইয়াওমিদ্দীন",
  "dīn": "দ্বীন",
  "din": "দ্বীন",
  "iyyāka": "ইয়্যাকা",
  "iyyaka": "ইয়্যাকা",
  "naʿbudu": "নাবুদু",
  "nabudu": "নাবুদু",
  "wa-iyyāka": "ওয়া ইয়্যাকা",
  "waiyyaka": "ওয়া ইয়্যাকা",
  "nastaʿīn": "নাস্তায়ীন",
  "nastain": "নাস্তায়ীন",
  "ihdinā": "ইহদিনা",
  "ihdina": "ইহদিনা",
  "aṣ-ṣirāṭal-mustaqīm": "আছ-ছীরাতাল মুস্তাকীম",
  "ṣirāṭal-mustaqīm": "সীরাতাল মুস্তাকীম",
  "siratal-mustaqim": "সীরাতাল মুস্তাকীম",
  "ṣirāṭal": "সীরাতাল",
  "siratal": "সীরাতাল",
  "mustaqīm": "মুস্তাকীম",
  "mustaqim": "মুস্তাকীম",
  "ṣirāṭalladhīna": "সীরাতাল্লাযীনা",
  "siratalladhina": "সীরাতাল্লাযীনা",
  "anʿamta": "আনআমতা",
  "anamta": "আনআমতা",
  "ʿalayhim": "আলাইহিম",
  "alayhim": "আলাইহিম",
  "ghayril-maghḍūbi": "গায়রিল মাগদূবি",
  "ghayril-maghdubi": "গায়রিল মাগদূবি",
  "maghḍūbi": "মাগদূবি",
  "maghdubi": "মাগদূবি",
  "ghayril": "গায়রিল",
  "walāḍ-ḍāllīn": "ওয়ালাদ্দাল্লীন",
  "walad-dallin": "ওয়ালাদ্দাল্লীন",
  "qul": "কুল",
  "huwa": "হুয়া",
  "allāhu": "আল্লাহু",
  "allahu": "আল্লাহু",
  "aḥad": "আহাদ",
  "ahad": "আহাদ",
  "allāhuṣ-ṣamad": "আল্লাহুচ্ছামাদ",
  "allahus-samad": "আল্লাহুচ্ছামাদ",
  "ṣamad": "ছামাদ",
  "samad": "ছামাদ",
  "lam": "লাম",
  "yalid": "ইয়ালিদ",
  "walam": "ওয়া লাম",
  "yūlad": "ইউলাদ",
  "yulad": "ইউলাদ",
  "yakul-lahū": "ইয়াকুল্লাহু",
  "yakullahu": "ইয়াকুল্লাহু",
  "kufuwan": "কুফুওয়ান",
  "aʿūdhu": "আউযু",
  "audhu": "আউযু",
  "bi-rabbi": "বিরাব্বি",
  "birabbi": "বিরাব্বি",
  "al-falaq": "আল-ফালাক্ব",
  "alfalaq": "আল-ফালাক্ব",
  "falaq": "ফালাক্ব",
  "min": "মিন",
  "sharri": "শাররি",
  "mā": "মা",
  "ma": "মা",
  "khalaq": "খালাক্ব",
  "ghāsiqin": "গাসিক্বিন",
  "ghasiqin": "গাসিক্বিন",
  "idhā": "ইযা",
  "idha": "ইযা",
  "waqab": "ওয়াক্বাব",
  "an-naffāthāti": "আন-নাফফাসাতি",
  "annaffathati": "আন-নাফফাসাতি",
  "fil-ʿuqad": "ফিল উক্বাদ",
  "fil-uqad": "ফিল উক্বাদ",
  "ḥāsidin": "হাসিদিন",
  "hasidin": "হাসিদিন",
  "ḥasad": "হাসাদ",
  "hasad": "হাসাদ",
  "an-nās": "আন-নাস",
  "annas": "আন-নাস",
  "nās": "নাস",
  "nas": "নাস",
  "malikin-nās": "মালিকিন-নাস",
  "malikinnas": "মালিকিন-নাস",
  "ilāhin-nās": "ইলাহিন-নাস",
  "ilahinnas": "ইলাহিন-নাস",
  "al-waswāsil-khannās": "আল-ওয়াসওয়াসিল খান্নাস",
  "alwaswasilkhannas": "আল-ওয়াসওয়াসিল খান্নাস",
  "waswāsil": "ওয়াসওয়াসিল",
  "waswasil": "ওয়াসওয়াসিল",
  "khannās": "খান্নাস",
  "khannas": "খান্নাস",
  "alladhī": "আল্লাযী",
  "alladhi": "আল্লাযী",
  "yuwaswisu": "ইউওয়াসউইসু",
  "fī": "ফী",
  "fi": "ফী",
  "ṣudūrin-nās": "ছুদূরিন-নাস",
  "sudurinnas": "ছুদূরিন-নাস",
  "minal-jinnati": "মিনাল জিন্নাতি",
  "minaljinnati": "মিনাল জিন্নাতি",
  "jinnati": "জিন্নাতি",
  "wan-nās": "ওয়ান-নাস",
  "wannas": "ওয়ান-নাস"
};

// Generates dynamic phonetic Bengali pronunciation from English transliteration
export function transliterateEnglishToBengali(text: string): string {
  if (!text) return "";

  // Normalize punctuation and hyphens
  let normalized = text.toLowerCase()
    .replace(/[.,?/()!"“”]/g, "")
    .replace(/-+/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  const words = normalized.split(" ");
  const mappedWords = words.map(word => {
    // 1. Direct word-by-word dictionary match for high precision
    if (WORD_MAP[word]) return WORD_MAP[word];
    
    // Remove apostrophes, ayin and hamza marks for sub-matching
    const cleanWord = word.replace(/['ʿ’`]/g, "");
    if (WORD_MAP[cleanWord]) return WORD_MAP[cleanWord];

    // 2. Fallback syllable mapping
    let result = "";
    let i = 0;

    const CONSONANTS: Record<string, string> = {
      "sh": "শ", "kh": "খ", "gh": "গ", "dh": "য", "th": "স", "zh": "ঝ", "ch": "চ",
      "b": "ব", "p": "প", "t": "ত", "ṭ": "ত", "j": "জ", "h": "হ", "ḥ": "হ",
      "d": "দ", "ḏ": "য", "ḍ": "দ", "r": "র", "z": "য", "s": "স", "ṣ": "স",
      "f": "ফ", "q": "ক্ব", "k": "ক", "l": "ল", "m": "ম", "n": "ন", "w": "ও",
      "y": "য়", "v": "ভ", "c": "ক"
    };

    const IND_VOWELS: Record<string, string> = {
      "ā": "আ", "ī": "ই", "ū": "উ", "a": "আ", "i": "ই", "u": "উ", "e": "এ", "o": "ও",
      "ay": "ায়", "aw": "াও"
    };

    const DEP_VOWELS: Record<string, string> = {
      "ā": "া", "ī": "ী", "ū": "ূ", "a": "", "i": "ি", "u": "ু", "e": "ে", "o": "ো",
      "ay": "ায়", "aw": "াও"
    };

    const isVowel = (c: string) => ["a", "e", "i", "o", "u", "ā", "ī", "ū"].includes(c);

    while (i < cleanWord.length) {
      let char = cleanWord[i];

      // Double-letter (gemination) handler
      if (i < cleanWord.length - 1 && cleanWord[i] === cleanWord[i + 1] && !isVowel(char)) {
        let bnCons = CONSONANTS[char] || "";
        result += bnCons;
        i += 2;
        continue;
      }

      // Check digraphs (e.g., sh, kh, dh, gh)
      let consKey = "";
      if (i < cleanWord.length - 1) {
        const two = cleanWord.substring(i, i + 2);
        if (CONSONANTS[two]) consKey = two;
      }

      if (consKey) {
        let bnCons = CONSONANTS[consKey];
        let nextIdx = i + consKey.length;
        let vowelKey = "";

        if (nextIdx < cleanWord.length) {
          if (nextIdx < cleanWord.length - 1) {
            const twoV = cleanWord.substring(nextIdx, nextIdx + 2);
            if (DEP_VOWELS[twoV] !== undefined) vowelKey = twoV;
          }
          if (!vowelKey) {
            const oneV = cleanWord[nextIdx];
            if (DEP_VOWELS[oneV] !== undefined) vowelKey = oneV;
          }
        }

        result += bnCons;
        if (vowelKey) {
          result += DEP_VOWELS[vowelKey];
          i += consKey.length + vowelKey.length;
        } else {
          i += consKey.length;
        }
      } else if (CONSONANTS[char]) {
        let bnCons = CONSONANTS[char];
        let nextIdx = i + 1;
        let vowelKey = "";

        if (nextIdx < cleanWord.length) {
          if (nextIdx < cleanWord.length - 1) {
            const twoV = cleanWord.substring(nextIdx, nextIdx + 2);
            if (DEP_VOWELS[twoV] !== undefined) vowelKey = twoV;
          }
          if (!vowelKey) {
            const oneV = cleanWord[nextIdx];
            if (DEP_VOWELS[oneV] !== undefined) vowelKey = oneV;
          }
        }

        result += bnCons;
        if (vowelKey) {
          if (vowelKey === "a") {
            if (nextIdx === cleanWord.length - 1) {
              result += "া";
            }
          } else {
            result += DEP_VOWELS[vowelKey];
          }
          i += 1 + vowelKey.length;
        } else {
          i += 1;
        }
      } else if (isVowel(char)) {
        let vowelKey = char;
        if (i < cleanWord.length - 1) {
          const twoV = cleanWord.substring(i, i + 2);
          if (IND_VOWELS[twoV]) vowelKey = twoV;
        }
        result += IND_VOWELS[vowelKey] || "";
        i += vowelKey.length;
      } else {
        result += char;
        i++;
      }
    }

    return result;
  });

  return mappedWords.join(" ");
}
