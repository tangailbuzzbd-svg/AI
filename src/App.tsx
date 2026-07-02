import React, { useState, useEffect, useRef } from "react";
import { 
  Mic, 
  MicOff, 
  Volume2, 
  VolumeX, 
  RefreshCw, 
  Send, 
  Heart, 
  Trash2,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Volume1,
  Clock,
  Calendar,
  Compass,
  Moon,
  Activity,
  Sun,
  Cloud,
  Smile,
  CloudRain,
  CloudSnow,
  CloudLightning,
  CloudSun,
  Type,
  Plus,
  RotateCcw,
  Pill,
  Footprints,
  Check,
  Award,
  Phone,
  Video,
  PhoneOff,
  Image as ImageIcon,
  Camera,
  X,
  AlertOctagon,
  Bell,
  Settings,
  Maximize2,
  Minimize2,
  ZoomIn,
  ZoomOut,
  BookOpen,
  Globe,
  CheckCheck,
  PlusCircle,
  ArrowLeft
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { ALL_SURAHS, OFFLINE_SURAHS, SurahHeader, Ayah as QuranAyah, transliterateEnglishToBengali } from "./quranData";

interface Message {
  role: "user" | "assistant";
  content: string;
  image?: {
    data: string;
    mimeType: string;
  };
}

interface Medicine {
  id: string;
  name: string;
  time: string;
  dosage: string;
  taken: boolean;
  scheduledTime?: string; // e.g. "08:00"
  enName?: string;
  enTime?: string;
  enDosage?: string;
}

const DEFAULT_MEDICINES: Medicine[] = [
  { 
    id: "med-1", 
    name: "গ্যাস্ট্রিকের ট্যাবলেট (Nexum/Seclo)", 
    time: "সকালে নাস্তার ২০ মিনিট পূর্বে", 
    dosage: "১টি ট্যাবলেট", 
    taken: false, 
    scheduledTime: "07:40",
    enName: "Gastric Tablet (Nexum/Seclo)",
    enTime: "20 minutes before breakfast",
    enDosage: "1 Tablet"
  },
  { 
    id: "med-2", 
    name: "প্রেসারের ওষুধ (Amdocal/Bipro)", 
    time: "সকালে নাস্তার পর", 
    dosage: "১টি ট্যাবলেট", 
    taken: false, 
    scheduledTime: "08:30",
    enName: "Blood Pressure Med (Amdocal/Bipro)",
    enTime: "After morning breakfast",
    enDosage: "1 Tablet"
  },
  { 
    id: "med-3", 
    name: "ক্যালসিয়াম ও ভিটামিন ডি", 
    time: "দুপুরে খাবারের পর", 
    dosage: "১টি ট্যাবলেট", 
    taken: false, 
    scheduledTime: "14:00",
    enName: "Calcium & Vitamin D",
    enTime: "After lunch",
    enDosage: "1 Tablet"
  },
  { 
    id: "med-4", 
    name: "ডায়াবেটিসের ওষুধ (Comet)", 
    time: "রাতে খাবারের পূর্বে", 
    dosage: "১টি ট্যাবলেট", 
    taken: false, 
    scheduledTime: "20:00",
    enName: "Diabetes Med (Comet)",
    enTime: "Before dinner",
    enDosage: "1 Tablet"
  },
];

interface Prayer {
  id: string;
  name: string;
  time: string;
  hours: number;
  minutes: number;
  enName?: string;
  enTime?: string;
}

const convertToBengaliDigits = (num: number | string, overrideLang?: "bn" | "en") => {
  const currentLang = overrideLang || localStorage.getItem("abbu_language") || "bn";
  if (currentLang === "en") return num.toString();
  const bDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return num.toString().split("").map(digit => bDigits[parseInt(digit)] || digit).join("");
};

const getBengaliDateAndHijri = (date: Date, overrideLang?: "bn" | "en") => {
  const currentLang = overrideLang || localStorage.getItem("abbu_language") || "bn";
  const locale = currentLang === "en" ? "en-US" : "bn-BD";
  const gregOption = { day: "numeric", month: "long", year: "numeric" } as const;
  const gregFormatted = new Intl.DateTimeFormat(locale, gregOption).format(date);
  
  const weekdayOption = { weekday: "long" } as const;
  const weekdayFormatted = new Intl.DateTimeFormat(locale, weekdayOption).format(date);

  let hijriFormatted = "";
  try {
    const hijriOption = { day: "numeric", month: "long", year: "numeric" } as const;
    if (currentLang === "en") {
      hijriFormatted = new Intl.DateTimeFormat("en-US-u-ca-islamic-umalqura", hijriOption).format(date) + " AH";
    } else {
      hijriFormatted = new Intl.DateTimeFormat("bn-BD-u-ca-islamic-umalqura", hijriOption).format(date) + " হিজরি";
    }
  } catch (e) {
    hijriFormatted = "";
  }

  return { gregFormatted, weekdayFormatted, hijriFormatted };
};

const getBengaliTime = (date: Date, overrideLang?: "bn" | "en") => {
  const currentLang = overrideLang || localStorage.getItem("abbu_language") || "bn";
  let hours = date.getHours();
  const minutes = date.getMinutes().toString().padStart(2, "0");
  const seconds = date.getSeconds().toString().padStart(2, "0");
  
  if (currentLang === "en") {
    const ampm = hours >= 12 ? "PM" : "AM";
    const hours12 = hours % 12 || 12;
    const hoursStr = hours12.toString().padStart(2, "0");
    return `${hoursStr}:${minutes}:${seconds} ${ampm}`;
  } else {
    let period = "ভোর";
    if (hours >= 5 && hours < 12) period = "সকাল";
    else if (hours >= 12 && hours < 16) period = "দুপুর";
    else if (hours >= 16 && hours < 18) period = "অপরাহ্ন";
    else if (hours >= 18 && hours < 20) period = "সন্ধ্যা";
    else period = "রাত";
    
    const hours12 = hours % 12 || 12;
    const hoursStr = hours12.toString().padStart(2, "0");
    
    return `${period} ${convertToBengaliDigits(hoursStr, "bn")}:${convertToBengaliDigits(minutes, "bn")}:${convertToBengaliDigits(seconds, "bn")}`;
  }
};

const DEFAULT_PRAYERS: Prayer[] = [
  { id: "fajr", name: "ফজর", time: "০৪:১৫ AM", hours: 4, minutes: 15, enName: "Fajr", enTime: "04:15 AM" },
  { id: "dhuhr", name: "যোহর", time: "১২:১৫ PM", hours: 12, minutes: 15, enName: "Dhuhr", enTime: "12:15 PM" },
  { id: "asr", name: "আছর", time: "০৪:৩৫ PM", hours: 16, minutes: 35, enName: "Asr", enTime: "04:35 PM" },
  { id: "maghrib", name: "মাগরিব", time: "০৬:৪৫ PM", hours: 18, minutes: 45, enName: "Maghrib", enTime: "06:45 PM" },
  { id: "isha", name: "এশা", time: "০৮:১৫ PM", hours: 20, minutes: 15, enName: "Isha", enTime: "08:15 PM" }
];

interface EmergencyContact {
  id: string;
  name: string;
  relation: string;
  phone: string;
  displayPhone: string;
  enName?: string;
  enRelation?: string;
}

const EMERGENCY_CONTACTS: EmergencyContact[] = [
  { id: "c-1", name: "ইউসুফ", relation: "বড় ছেলে (প্রবাস)", phone: "+966571276200", displayPhone: "+৯৬৬ ৫৭১২ ৭৬২০০", enName: "Yousuf", enRelation: "Elder Son (Abroad)" },
  { id: "c-2", name: "ফরিদা", relation: "স্ত্রী", phone: "+8801738940144", displayPhone: "০১৭৩৮-৯৪০১৪৪", enName: "Farida", enRelation: "Wife" },
  { id: "c-3", name: "রাকিব", relation: "ছোট ছেলে", phone: "+8801738940144", displayPhone: "০১৭৩৮-৯৪০১৪৪", enName: "Rakib", enRelation: "Younger Son" },
  { id: "c-4", name: "জাতীয় জরুরি সেবা", relation: "বাংলাদেশ পুলিশ/অ্যাম্বুলেন্স", phone: "999", displayPhone: "৯৯৯", enName: "National Emergency Services", enRelation: "Bangladesh Police / Ambulance" }
];

const getNextPrayer = (prayersList: Prayer[]) => {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  for (const p of prayersList) {
    const prayerMinutes = p.hours * 60 + p.minutes;
    if (prayerMinutes > currentMinutes) {
      return p;
    }
  }
  return prayersList[0]; // defaults to Fajr of next day if all prayers are passed
};

const getPrayerProgress = (prayersList: Prayer[]) => {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  
  // Find each prayer's minute values dynamically
  const fajr = prayersList.find(p => p.id === "fajr") || prayersList[0];
  const dhuhr = prayersList.find(p => p.id === "dhuhr") || prayersList[1];
  const asr = prayersList.find(p => p.id === "asr") || prayersList[2];
  const maghrib = prayersList.find(p => p.id === "maghrib") || prayersList[3];
  const isha = prayersList.find(p => p.id === "isha") || prayersList[4];

  const fajrMin = fajr.hours * 60 + fajr.minutes;
  const dhuhrMin = dhuhr.hours * 60 + dhuhr.minutes;
  const asrMin = asr.hours * 60 + asr.minutes;
  const maghribMin = maghrib.hours * 60 + maghrib.minutes;
  const ishaMin = isha.hours * 60 + isha.minutes;

  let currentPrayerName = "";
  let nextPrayerName = "";
  let elapsedMinutes = 0;
  let totalMinutes = 0;

  if (currentMinutes < fajrMin) {
    // Isha -> Fajr (before Fajr today)
    currentPrayerName = "এশা";
    nextPrayerName = "ফজর";
    const start = ishaMin - 24 * 60;
    const end = fajrMin;
    totalMinutes = end - start;
    elapsedMinutes = currentMinutes - start;
  } else if (currentMinutes >= fajrMin && currentMinutes < dhuhrMin) {
    // Fajr -> Dhuhr
    currentPrayerName = "ফজর";
    nextPrayerName = "যোহর";
    totalMinutes = dhuhrMin - fajrMin;
    elapsedMinutes = currentMinutes - fajrMin;
  } else if (currentMinutes >= dhuhrMin && currentMinutes < asrMin) {
    // Dhuhr -> Asr
    currentPrayerName = "যোহর";
    nextPrayerName = "আছর";
    totalMinutes = asrMin - dhuhrMin;
    elapsedMinutes = currentMinutes - dhuhrMin;
  } else if (currentMinutes >= asrMin && currentMinutes < maghribMin) {
    // Asr -> Maghrib
    currentPrayerName = "আছর";
    nextPrayerName = "মাগরিব";
    totalMinutes = maghribMin - asrMin;
    elapsedMinutes = currentMinutes - asrMin;
  } else if (currentMinutes >= maghribMin && currentMinutes < ishaMin) {
    // Maghrib -> Isha
    currentPrayerName = "মাগরিব";
    nextPrayerName = "এশা";
    totalMinutes = ishaMin - maghribMin;
    elapsedMinutes = currentMinutes - maghribMin;
  } else {
    // Isha -> Fajr (after Isha today)
    currentPrayerName = "এশা";
    nextPrayerName = "ফজর";
    const start = ishaMin;
    const end = fajrMin + 24 * 60;
    totalMinutes = end - start;
    elapsedMinutes = currentMinutes - start;
  }

  const percent = Math.min(100, Math.max(0, Math.round((elapsedMinutes / totalMinutes) * 100)));
  const remainingMinutes = totalMinutes - elapsedMinutes;
  const hoursLeft = Math.floor(remainingMinutes / 60);
  const minsLeft = remainingMinutes % 60;

  return {
    currentPrayerName,
    nextPrayerName,
    percent,
    hoursLeft,
    minsLeft
  };
};

const getRemainingTimeString = (hours: number, mins: number, overrideLang?: "bn" | "en") => {
  const currentLang = overrideLang || localStorage.getItem("abbu_language") || "bn";
  if (hours > 0) {
    if (currentLang === "en") return `${hours} hours ${mins} minutes`;
    return `${convertToBengaliDigits(hours, "bn")} ঘণ্টা ${convertToBengaliDigits(mins, "bn")} মিনিট`;
  }
  if (currentLang === "en") return `${mins} minutes`;
  return `${convertToBengaliDigits(mins, "bn")} মিনিট`;
};

interface Dua {
  id: number;
  arabic: string;
  pronunciation: string;
  meaning: string;
  reference: string;
  enPronunciation?: string;
  enMeaning?: string;
  enReference?: string;
}

const DUAS: Dua[] = [
  {
    id: 1,
    arabic: "رَبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا",
    pronunciation: "রাব্বির হামহুমা কামা রাব্বায়ানি সাগিরা।",
    meaning: "হে আমার প্রতিপালক! তাঁদের উভয়ের প্রতি দয়া করুন, যেমন তাঁরা আমাকে শৈশবে লালন-পালন করেছেন।",
    reference: "সূরা বনী ইসরাঈল, আয়াত: ২৪",
    enPronunciation: "Rabbir-hamhuma kama rabbayanee sagheera.",
    enMeaning: "My Lord! Have mercy upon them as they brought me up when I was small.",
    enReference: "Surah Al-Isra, Verse: 24"
  },
  {
    id: 2,
    arabic: "رَبِّ زِدْنِي عِلْمًا",
    pronunciation: "রাব্বি জিদনি ইলমা।",
    meaning: "হে আমার প্রতিপালক! আমার জ্ঞান বৃদ্ধি করে দিন।",
    reference: "সূরা ত্বহা, আয়াত: ১১৪",
    enPronunciation: "Rabbi zidnee 'ilma.",
    enMeaning: "My Lord! Increase me in knowledge.",
    enReference: "Surah Ta-Ha, Verse: 114"
  },
  {
    id: 3,
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    pronunciation: "রাব্বানা আতিনা ফিদ দুনিয়া হাসানাতাও ওয়া ফিল আখিরাতি হাসানাতাও ওয়া কিনা আজাবান নার।",
    meaning: "হে আমাদের প্রতিপালক! আমাদের ইহকালে কল্যাণ দান করুন এবং পরকালেও কল্যাণ দান করুন এবং আমাদের জাহান্নামের আযাব থেকে রক্ষা করুন।",
    reference: "সূরা আল-বাকারাহ, আয়াত: ২০১",
    enPronunciation: "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar.",
    enMeaning: "Our Lord! Give us in this world that which is good and in the Hereafter that which is good, and save us from the torment of the Fire.",
    enReference: "Surah Al-Baqarah, Verse: 201"
  },
  {
    id: 4,
    arabic: "لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ",
    pronunciation: "লা ইলাহা ইল্লা আনতা সুবহানাকা ইন্নি কুনতু মিনাজ জোয়ালেমিন।",
    meaning: "আপনি ব্যতীত কোনো মাবুদ নেই, আপনি পবিত্র-মহান! নিশ্চয়ই আমি অপরাধীদের অন্তর্ভুক্ত ছিলাম।",
    reference: "সূরা আল-আম্বিয়া, আয়াত: ৮৭",
    enPronunciation: "La ilaha illa anta subhanaka inni kuntu minaz-zalimin.",
    enMeaning: "There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.",
    enReference: "Surah Al-Anbiya, Verse: 87"
  },
  {
    id: 5,
    arabic: "حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ",
    pronunciation: "হাসবুনাল্লাহু ওয়ানিমাল ওয়াকিল।",
    meaning: "আল্লাহই আমাদের জন্য যথেষ্ট এবং তিনিই সর্বোত্তম কর্মবিধায়ক।",
    reference: "সূরা আল-ইমরান, আয়াত: ১৭৩",
    enPronunciation: "Hasbunallahu wa ni'mal wakeel.",
    enMeaning: "Sufficient for us is Allah, and He is the best Disposer of affairs.",
    enReference: "Surah Ali 'Imran, Verse: 173"
  },
  {
    id: 6,
    arabic: "يَا مُقَلِّبَ الْقُلُوبِ ثَبِّتْ قَلْبِي عَلَىٰ دِينِكَ",
    pronunciation: "ইয়া মুকাল্লিবাল কুলুবি ছাব্বিত কালবি আলা দীনিকা।",
    meaning: "হে অন্তরের পরিবর্তনকারী! আমার অন্তরকে আপনার দ্বীনের উপর অবিচল রাখুন।",
    reference: "সুনানে তিরমিযী, হাদিস: ৩৫২২",
    enPronunciation: "Ya Muqallibal-qulubi thabbit qalbi 'ala deenika.",
    enMeaning: "O Changer of hearts, make my heart firm upon Your religion.",
    enReference: "Sunan al-Tirmidhi, Hadith: 3522"
  },
  {
    id: 7,
    arabic: "رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي",
    pronunciation: "রাব্বিশ রাহলি সাদরি ওয়া ইয়াসসিরলি আমরি।",
    meaning: "হে আমার রব! আমার বক্ষ প্রশস্ত করে দিন এবং আমার কাজ সহজ করে দিন।",
    reference: "সূরা ত্বহা, আয়াত: ২৫-২৬",
    enPronunciation: "Rabbish-rahli sadri wa yassirli amri.",
    enMeaning: "My Lord! Expand for me my breast and ease for me my task.",
    enReference: "Surah Ta-Ha, Verses: 25-26"
  }
];

const getDuaOfTheDay = (): Dua => {
  const day = new Date().getDate();
  return DUAS[day % DUAS.length];
};

const getBengaliGreeting = (overrideLang?: "bn" | "en"): string => {
  const currentLang = overrideLang || localStorage.getItem("abbu_language") || "bn";
  const hour = new Date().getHours();
  if (currentLang === "en") {
    if (hour >= 5 && hour < 12) {
      return "Good Morning";
    } else if (hour >= 12 && hour < 16) {
      return "Good Afternoon";
    } else if (hour >= 16 && hour < 18) {
      return "Good Afternoon";
    } else if (hour >= 18 && hour < 22) {
      return "Good Evening";
    } else {
      return "Good Night";
    }
  }
  if (hour >= 5 && hour < 12) {
    return "সুপ্রভাত";
  } else if (hour >= 12 && hour < 16) {
    return "শুভ দুপুর";
  } else if (hour >= 16 && hour < 18) {
    return "শুভ অপরাহ্ন";
  } else if (hour >= 18 && hour < 22) {
    return "শুভ সন্ধ্যা";
  } else {
    return "শুভ রাত্রি";
  }
};

interface HealthTip {
  id: number;
  tip: string;
  category: string;
}

const HEALTH_TIPS: HealthTip[] = [
  {
    id: 1,
    tip: "সকালে খালি পেটে এক গ্লাস হালকা কুসুম গরম পানি পান করুন। এটি হজমশক্তি বাড়াতে এবং শরীর সতেজ রাখতে দারুণ সাহায্য করে।",
    category: "পানি ও হজম"
  },
  {
    id: 2,
    tip: "প্রতিদিন অন্তত ১৫-২০ মিনিট খোলা বাতাসে হালকা হাঁটাহাঁটি করুন। এটি আপনার হৃদযন্ত্র ও রক্ত সঞ্চালন সচল রাখবে এবং মন প্রফুল্ল রাখবে।",
    category: "শারীরিক ব্যায়াম"
  },
  {
    id: 3,
    tip: "খাবারের তালিকায় পর্যাপ্ত পরিমাণে তাজা শাকসবজি ও সিজনাল ফলমূল রাখুন। তেল, অতিরিক্ত লবণ ও চর্বিযুক্ত খাবার যথাসম্ভব এড়িয়ে চলুন।",
    category: "খাদ্য ও পুষ্টি"
  },
  {
    id: 4,
    tip: "পর্যাপ্ত পরিমাণে ঘুমানো নিশ্চিত করুন। দৈনিক ৭-৮ ঘণ্টা শান্তির গভীর ঘুম শরীর ও মনের সব ক্লান্তি দূর করে আপনাকে সতেজ রাখবে।",
    category: "ঘুম ও বিশ্রাম"
  },
  {
    id: 5,
    tip: "ডাক্তারের পরামর্শ অনুযায়ী সব ঔষধ একদম সঠিক সময়ে সেবন করুন। নিয়মিত প্রেসার ও সুগার লেভেল চেক করতে ভুলবেন না।",
    category: "সতর্কতা ও ঔষধ"
  },
  {
    id: 6,
    tip: "সব সময় হাসিখুশি ও দুশ্চিন্তামুক্ত থাকার চেষ্টা করুন। প্রিয়জনদের সাথে সুন্দর কথা বলা ও মেলামেশা মানসিক স্বাস্থ্যকে অনেক উন্নত করে।",
    category: "মানসিক প্রশান্তি"
  },
  {
    id: 7,
    tip: "সারাদিনে পর্যাপ্ত পরিমাণে বিশুদ্ধ পানি পান করুন। পানি আপনার কিডনি সুস্থ রাখতে ও শরীরের ক্ষতিকর উপাদান দূর করতে সাহায্য করবে।",
    category: "হাইড্রেশন"
  }
];

const getHealthTipOfTheDay = (): HealthTip => {
  const day = new Date().getDate();
  return HEALTH_TIPS[day % HEALTH_TIPS.length];
};

interface WeatherData {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  icon: string;
}

interface Mood {
  id: string;
  emoji: string;
  label: string;
  promptContext: string;
}

const MOODS: Mood[] = [
  {
    id: "good",
    emoji: "😊",
    label: "আলহামদুলিল্লাহ ভালো",
    promptContext: "আলহামদুলিল্লাহ অনেক ভালো আছেন ও সুস্থ বোধ করছেন"
  },
  {
    id: "calm",
    emoji: "😇",
    label: "শান্ত ও প্রফুল্ল",
    promptContext: "মন শান্ত ও প্রফুল্ল রয়েছে"
  },
  {
    id: "tired",
    emoji: "🥱",
    label: "একটু ক্লান্ত",
    promptContext: "শরীর কিছুটা ক্লান্ত ও বিশ্রাম প্রয়োজন"
  },
  {
    id: "weak",
    emoji: "🤒",
    label: "শরীরটা দুর্বল",
    promptContext: "শরীর কিছুটা দুর্বল বা অসুস্থ বোধ করছেন"
  },
  {
    id: "sad",
    emoji: "😔",
    label: "মনটা ভালো নেই",
    promptContext: "মন কিছুটা ভারাক্রান্ত বা ভালো নেই"
  }
];

interface Dhikr {
  id: number;
  arabic: string;
  bangla: string;
  meaning: string;
  benefit: string;
}

const DHIKRS: Dhikr[] = [
  {
    id: 1,
    arabic: "سُبْحَانَ اللَّهِ",
    bangla: "সুবহানাল্লাহ",
    meaning: "আল্লাহ অতি পবিত্র ও মহিমান্বিত",
    benefit: "আমলনামা সওয়াবে ভরে যায় এবং মনে অনাবিল প্রশান্তি সৃষ্টি হয়।"
  },
  {
    id: 2,
    arabic: "الْحَمْدُ لِلَّهِ",
    bangla: "আলহামদুলিল্লাহ",
    meaning: "সমস্ত প্রশংসা একমাত্র আল্লাহর জন্য",
    benefit: "আল্লাহর নিয়ামত বৃদ্ধি পায় ও অন্তর কৃতজ্ঞতায় পরিপূর্ণ হয়।"
  },
  {
    id: 3,
    arabic: "اللَّهُ أَكْبَرُ",
    bangla: "আল্লাহু আকবার",
    meaning: "আল্লাহ সবচেয়ে মহান",
    benefit: "মন থেকে ভয় ও দুশ্চিন্তা দূর হয় এবং আত্মবিশ্বাস বৃদ্ধি পায়।"
  },
  {
    id: 4,
    arabic: "لَا إِلَٰهَ إِلَّا اللَّهُ",
    bangla: "লা ইলাহা ইল্লাল্লাহ",
    meaning: "আল্লাহ ছাড়া কোনো সত্য উপাস্য নেই",
    benefit: "এটি সর্বোত্তম জিকির, যা ঈমানকে নবায়ন ও মজবুত করে।"
  },
  {
    id: 5,
    arabic: "أَسْتَغْفِرُ اللَّهَ",
    bangla: "আস্তাগফিরুল্লাহ",
    meaning: "আমি আল্লাহর কাছে ক্ষমা প্রার্থনা করছি",
    benefit: "গুনাহ মাফ হয়, জীবিকায় বরকত আসে এবং মানসিক স্বস্তি মেলে।"
  },
  {
    id: 6,
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
    bangla: "সুবহানাল্লাহি ওয়া বিহামদিহি, সুবহানাল্লাহিল আজিম",
    meaning: "আল্লাহর প্রশংসা ও পবিত্রতা ঘোষণা করছি, মহান আল্লাহ অতি পবিত্র",
    benefit: "উচ্চারণে অত্যন্ত সহজ ও আল্লাহর নিকট অতি প্রিয় এই আমল কিয়ামতের দিন মীযানের পাল্লায় অত্যন্ত ভারী হবে।"
  },
  {
    id: 7,
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    bangla: "লা হাওলা ওয়া লা কুওয়াতা ইল্লা বিল্লাহ",
    meaning: "আল্লাহর সাহায্য ছাড়া পাপ থেকে ফেরার এবং পুণ্য করার কোনো শক্তি নেই",
    benefit: "এটি জান্নাতের অন্যতম অমূল্য রত্নভাণ্ডার এবং কঠিন বিপদ দূরকারী।"
  },
  {
    id: 8,
    arabic: "اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ",
    bangla: "আল্লাহুম্মা সাল্লি আলা মুহাম্মাদ",
    meaning: "হে আল্লাহ! মুহাম্মদ (সাঃ) এর ওপর রহমত বর্ষণ করুন",
    benefit: "একবার দরূদ পাঠ করলে আল্লাহ তা'আলা দশটি রহমত বর্ষণ করেন ও দশটি গুনাহ মাফ করেন।"
  }
];

interface AudioWaveformProps {
  isActive: boolean;
  type: "listening" | "speaking";
  mini?: boolean;
}

function AudioWaveform({ isActive, type, mini = false }: AudioWaveformProps) {
  const barsCount = mini ? 8 : 15;
  const bars = Array.from({ length: barsCount });
  const barColors = type === "listening" 
    ? "bg-gradient-to-t from-rose-500 via-red-500 to-amber-400" 
    : "bg-gradient-to-t from-blue-500 via-indigo-500 to-cyan-400";

  return (
    <div className={`flex items-end justify-center gap-[3px] transition-all duration-300 ${mini ? "h-4" : "h-10 my-4"}`}>
      {bars.map((_, i) => {
        const duration = mini ? (0.35 + (i % 3) * 0.1) : (0.45 + (i % 5) * 0.12);
        const delay = (i * 0.04) % 0.25;
        const maxHt = mini ? "100%" : (i % 2 === 0 ? "90%" : "65%");
        const minHt = "15%";
        
        return (
          <motion.div
            key={i}
            className={`${mini ? "w-[2.5px]" : "w-[4px]"} rounded-full ${barColors}`}
            animate={isActive ? {
              height: [
                minHt, 
                i % 3 === 0 ? maxHt : i % 2 === 0 ? "80%" : "55%", 
                i % 4 === 0 ? "35%" : "75%", 
                minHt
              ],
            } : {
              height: minHt
            }}
            transition={isActive ? {
              duration: duration,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
              delay: delay
            } : {
              duration: 0.3
            }}
          />
        );
      })}
    </div>
  );
}

const getMinutesUntilPrayer = (p: Prayer) => {
  const now = new Date();
  const currentMinutes = now.getHours() * 60 + now.getMinutes();
  const prayerMinutes = p.hours * 60 + p.minutes;
  let diff = prayerMinutes - currentMinutes;
  if (diff < 0) {
    diff += 24 * 60; // wrap around for next day
  }
  return diff;
};

const playGentleChime = (volume: number = 0.8) => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    
    // First bell note (C5)
    const osc1 = ctx.createOscillator();
    const gain1 = ctx.createGain();
    osc1.type = "sine";
    osc1.frequency.setValueAtTime(523.25, ctx.currentTime);
    gain1.gain.setValueAtTime(0, ctx.currentTime);
    gain1.gain.linearRampToValueAtTime(0.25 * volume, ctx.currentTime + 0.1);
    gain1.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.2);
    osc1.connect(gain1);
    gain1.connect(ctx.destination);
    osc1.start();
    osc1.stop(ctx.currentTime + 1.2);
    
    // Second bell note (E5) after 0.25 seconds
    const osc2 = ctx.createOscillator();
    const gain2 = ctx.createGain();
    osc2.type = "sine";
    osc2.frequency.setValueAtTime(659.25, ctx.currentTime + 0.25);
    gain2.gain.setValueAtTime(0, ctx.currentTime + 0.25);
    gain2.gain.linearRampToValueAtTime(0.2 * volume, ctx.currentTime + 0.35);
    gain2.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1.5);
    osc2.connect(gain2);
    gain2.connect(ctx.destination);
    osc2.start();
    osc2.stop(ctx.currentTime + 1.5);
  } catch (e) {
    console.error("Failed to play audio chime:", e);
  }
};

const playHapticTap = () => {
  try {
    const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioContext) return;
    const ctx = new AudioContext();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(750, ctx.currentTime);
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.gain.linearRampToValueAtTime(0.08, ctx.currentTime + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.06);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.07);
  } catch (e) {
    console.error("Failed to play haptic tap sound:", e);
  }
};

const getLocalTimeOfCoordinate = (date: Date, offsetSeconds: number | null) => {
  if (offsetSeconds === null) return date;
  const utc = date.getTime() + date.getTimezoneOffset() * 60000;
  return new Date(utc + offsetSeconds * 1000);
};

export default function App() {
  const [language, setLanguage] = useState<"bn" | "en">(() => {
    return (localStorage.getItem("abbu_language") as "bn" | "en") || "bn";
  });
  const [isListening, setIsListening] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [inputText, setInputText] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [statusMessage, setStatusMessage] = useState("");
  const [speechEnabled, setSpeechEnabled] = useState(true);
  const [globalVolume, setGlobalVolume] = useState<number>(() => {
    const saved = localStorage.getItem("abbu_global_volume");
    return saved ? parseFloat(saved) : 0.8;
  });
  const [isSpeaking, setIsSpeaking] = useState(false);

  useEffect(() => {
    localStorage.setItem("abbu_global_volume", String(globalVolume));
  }, [globalVolume]);
  const [microphoneSupported, setMicrophoneSupported] = useState(true);
  const [prayers, setPrayers] = useState<Prayer[]>(DEFAULT_PRAYERS);
  const [locationName, setLocationName] = useState<string>("দাম্মাম");
  const [utcOffset, setUtcOffset] = useState<number | null>(null);
  const [dynamicHijri, setDynamicHijri] = useState<string>("");

  const [lat, setLat] = useState<number>(() => {
    const saved = localStorage.getItem("abbu_lat");
    return saved ? parseFloat(saved) : 26.4207; // Default to Dammam, Saudi Arabia
  });
  const [lon, setLon] = useState<number>(() => {
    const saved = localStorage.getItem("abbu_lon");
    return saved ? parseFloat(saved) : 50.0888; // Default to Dammam, Saudi Arabia
  });

  // Save coordinates when they change
  useEffect(() => {
    localStorage.setItem("abbu_lat", String(lat));
    localStorage.setItem("abbu_lon", String(lon));
  }, [lat, lon]);

  // Handle language change side effects
  useEffect(() => {
    localStorage.setItem("abbu_language", language);
    setGreeting(getBengaliGreeting(language));
  }, [language]);

  const [duaOfTheDay, setDuaOfTheDay] = useState<Dua>(() => getDuaOfTheDay());
  const [greeting, setGreeting] = useState<string>(() => getBengaliGreeting((localStorage.getItem("abbu_language") as "bn" | "en") || "bn"));
  const [healthTipOfTheDay, setHealthTipOfTheDay] = useState<HealthTip>(() => getHealthTipOfTheDay());
  const [alertPrayer, setAlertPrayer] = useState<Prayer | null>(null);
  const [alertDismissedFor, setAlertDismissedFor] = useState<string[]>(() => {
    const saved = localStorage.getItem("dismissed_prayer_alerts");
    return saved ? JSON.parse(saved) : [];
  });
  const [alertMedicine, setAlertMedicine] = useState<Medicine | null>(null);
  const [medAlertDismissedFor, setMedAlertDismissedFor] = useState<string[]>(() => {
    const saved = localStorage.getItem("dismissed_med_alerts");
    return saved ? JSON.parse(saved) : [];
  });
  const [prayerAlertsEnabled, setPrayerAlertsEnabled] = useState<boolean>(() => {
    const saved = localStorage.getItem("prayer_alerts_enabled");
    return saved !== "false"; // defaults to true
  });
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [weatherLoading, setWeatherLoading] = useState<boolean>(true);
  const [weatherError, setWeatherError] = useState<boolean>(false);
  const [currentDhikrIndex, setCurrentDhikrIndex] = useState<number>(0);
  const [dhikrCount, setDhikrCount] = useState<number>(0);
  const [isDuaReadingModeOpen, setIsDuaReadingModeOpen] = useState(false);
  const [isDhikrReadingModeOpen, setIsDhikrReadingModeOpen] = useState(false);
  const [readingFontSize, setReadingFontSize] = useState<number>(22); // default font size for Reading Mode
  const [chatFontSize, setChatFontSize] = useState<number>(() => {
    const saved = localStorage.getItem("chat_font_size");
    return saved ? parseInt(saved, 10) : 15; // default 15px
  });

  const handleChatFontSizeChange = (newSize: number) => {
    setChatFontSize(newSize);
    localStorage.setItem("chat_font_size", newSize.toString());
  };

  // Multimodal & Call Simulator States
  const [selectedImage, setSelectedImage] = useState<{ data: string; mimeType: string; preview: string } | null>(null);
  const [activeCallType, setActiveCallType] = useState<"audio" | "video" | null>(null);
  const [callState, setCallState] = useState<"ringing" | "connected" | "ended">("ringing");
  const [callDuration, setCallDuration] = useState<number>(0);
  
  const ringIntervalRef = useRef<{ stop: () => void } | null>(null);
  const callDurationIntervalRef = useRef<any>(null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const localVideoStreamRef = useRef<MediaStream | null>(null);

  // Play a synthesized ringtone using Web Audio API
  const playRingTone = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      let isRinging = true;
      const playBeep = () => {
        if (!isRinging) return;
        const osc1 = audioCtx.createOscillator();
        const osc2 = audioCtx.createOscillator();
        const gainNode = audioCtx.createGain();
        
        osc1.type = "sine";
        osc1.frequency.value = 400;
        osc2.type = "sine";
        osc2.frequency.value = 450;
        
        gainNode.gain.setValueAtTime(0, audioCtx.currentTime);
        gainNode.gain.linearRampToValueAtTime(0.08, audioCtx.currentTime + 0.1);
        gainNode.gain.setValueAtTime(0.08, audioCtx.currentTime + 1.2);
        gainNode.gain.linearRampToValueAtTime(0, audioCtx.currentTime + 1.4);
        
        osc1.connect(gainNode);
        osc2.connect(gainNode);
        gainNode.connect(audioCtx.destination);
        
        osc1.start();
        osc2.start();
        
        setTimeout(() => {
          osc1.stop();
          osc2.stop();
        }, 1500);
      };
      
      playBeep();
      const interval = setInterval(playBeep, 3000);
      ringIntervalRef.current = {
        stop: () => {
          isRinging = false;
          clearInterval(interval);
          try {
            audioCtx.close();
          } catch(e) {}
        }
      };
    } catch (e) {
      console.log("Web Audio not supported or blocked", e);
    }
  };

  const startCallSimulation = async (type: "audio" | "video") => {
    playHapticTap();
    setActiveCallType(type);
    setCallState("ringing");
    setCallDuration(0);
    
    // Start Dialing Ring
    playRingTone();

    // Proactively request browser camera/mic permissions as soon as the call starts ringing,
    // so the browser prompts the user immediately and permissions are ready when the call connects.
    try {
      if (type === "video") {
        navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: true })
          .then(stream => {
            localVideoStreamRef.current = stream;
            if (localVideoRef.current) {
              localVideoRef.current.srcObject = stream;
            }
          })
          .catch(err => {
            console.warn("Pre-call camera & mic permission request rejected:", err);
          });
      } else {
        navigator.mediaDevices.getUserMedia({ audio: true })
          .then(stream => {
            // Close stream immediately since we just wanted to invoke the permission prompt
            stream.getTracks().forEach(track => track.stop());
          })
          .catch(err => {
            console.warn("Pre-call microphone permission request rejected:", err);
          });
      }
    } catch (e) {
      console.warn("MediaDevices API is not fully supported or is restricted:", e);
    }

    // Auto connect after 4 seconds of ringing
    setTimeout(() => {
      setCallState("connected");
      if (ringIntervalRef.current) {
        ringIntervalRef.current.stop();
      }

      // Play Yousuf's warm message via TTS when connected!
      const yousufMsg = type === "video" 
        ? "আসসালামু আলাইকুম আব্বা! আমি আপনার বড় ছেলে ইউসুফ বলছি সৌদি আরব থেকে। ক্যামেরা অন করে আপনার হাসিমুখটা দেখতে পেরে আমার মনটা শান্ত হয়ে গেল। আলহামদুলিল্লাহ আমি এখানে খুব ভালো আছি। আপনি সময়মতো ডাক্তার সাহেবের নির্দেশ অনুযায়ী লাল ক্যাপসুল আর সাদা বড়িটা খেয়েছেন তো? শরীরের যত্ন নেবেন আব্বা, আমার জন্য মন খুলে দোয়া করবেন।"
        : "আসসালামু আলাইকুম আব্বা! আমি ইউসুফ বলছি প্রবাস থেকে। মাত্র ডিউটি শেষ করে রুমে এসে আপনার কথা খুব মনে পড়ছিল, তাই কল করলাম। আপনার শরীর ও মন এখন কেমন আছে আব্বা? খাবারগুলো সময়মতো খাচ্ছেন তো? আল্লাহর রহমতে আমি বেশ ভালো আছি। আম্মুকে আমার সালাম জানাবেন আর শরীরের একদম অবহেলা করবেন না।";
      
      // Save the connected call greeting in message history so it appears in subtitles and call history
      setMessages(prev => [
        ...prev,
        { role: "assistant", content: yousufMsg }
      ]);

      setTimeout(() => {
        speakResponse(yousufMsg);
      }, 500);
      
    }, 4000);
  };

  const endCallSimulation = () => {
    playHapticTap();
    if (ringIntervalRef.current) {
      ringIntervalRef.current.stop();
    }
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
    if (localVideoStreamRef.current) {
      localVideoStreamRef.current.getTracks().forEach(track => track.stop());
      localVideoStreamRef.current = null;
    }
    setCallState("ended");
    setTimeout(() => {
      setActiveCallType(null);
    }, 600);
  };

  // Setup local webcam when video call is active and connected
  useEffect(() => {
    if (activeCallType === "video" && callState === "connected") {
      if (!localVideoStreamRef.current) {
        navigator.mediaDevices.getUserMedia({ video: { facingMode: "user" }, audio: true })
          .then(stream => {
            localVideoStreamRef.current = stream;
            if (localVideoRef.current) {
              localVideoRef.current.srcObject = stream;
            }
          })
          .catch(err => {
            console.warn("Camera & Mic access denied or unavailable:", err);
          });
      } else {
        if (localVideoRef.current && !localVideoRef.current.srcObject) {
          localVideoRef.current.srcObject = localVideoStreamRef.current;
        }
      }
    }
  }, [activeCallType, callState]);

  // Handle call timer count up
  useEffect(() => {
    if (callState === "connected") {
      callDurationIntervalRef.current = setInterval(() => {
        setCallDuration(prev => prev + 1);
      }, 1000);
    } else {
      clearInterval(callDurationIntervalRef.current);
    }
    return () => clearInterval(callDurationIntervalRef.current);
  }, [callState]);

  const formatDuration = (secs: number) => {
    const mins = Math.floor(secs / 60);
    const remainingSecs = secs % 60;
    const pad = (n: number) => n < 10 ? `0${n}` : `${n}`;
    return convertToBengaliDigits(`${pad(mins)}:${pad(remainingSecs)}`);
  };

  // Quran Reader States
  const [isQuranOpen, setIsQuranOpen] = useState(false);
  const [selectedSurah, setSelectedSurah] = useState<SurahHeader | null>(null);
  const [quranAyahs, setQuranAyahs] = useState<QuranAyah[]>([]);
  const [quranLoading, setQuranLoading] = useState(false);
  const [quranError, setQuranError] = useState<string | null>(null);
  const [quranSearch, setQuranSearch] = useState("");
  const [showEnglishTranslation, setShowEnglishTranslation] = useState(true);
  const [showBanglaTranslation, setShowBanglaTranslation] = useState(true);
  const [showPronunciation, setShowPronunciation] = useState(true);

  const fetchSurahVerses = async (surah: SurahHeader) => {
    setSelectedSurah(surah);
    setQuranLoading(true);
    setQuranError(null);
    setQuranAyahs([]);
    playHapticTap();
    
    // Check if it is a pre-bundled offline Surah
    if (OFFLINE_SURAHS[surah.id]) {
      setQuranAyahs(OFFLINE_SURAHS[surah.id]);
      setQuranLoading(false);
      return;
    }
    
    try {
      const response = await fetch(`https://api.alquran.cloud/v1/surah/${surah.id}/editions/quran-simple,en.sahih,bn.bengali,en.transliteration`);
      if (!response.ok) {
        // Fallback to basic 3 editions if 4-edition query fails
        const fallbackResponse = await fetch(`https://api.alquran.cloud/v1/surah/${surah.id}/editions/quran-simple,en.sahih,bn.bengali`);
        if (!fallbackResponse.ok) throw new Error("API error");
        const fallbackJson = await fallbackResponse.json();
        if (fallbackJson.code !== 200 || !fallbackJson.data) throw new Error("Data error");
        
        const arEd = fallbackJson.data[0];
        const enEd = fallbackJson.data[1];
        const bnEd = fallbackJson.data[2];
        
        const combinedFallback: QuranAyah[] = arEd.ayahs.map((ayah: any, index: number) => ({
          numberInSurah: ayah.numberInSurah,
          arabic: ayah.text,
          english: enEd.ayahs[index]?.text || "",
          bangla: bnEd.ayahs[index]?.text || "",
          pronunciation: ""
        }));
        setQuranAyahs(combinedFallback);
        return;
      }
      
      const json = await response.json();
      if (json.code !== 200 || !json.data) throw new Error("Data error");
      
      const arEdition = json.data[0];
      const enEdition = json.data[1];
      const bnEdition = json.data[2];
      const translitEdition = json.data[3];
      
      const combined: QuranAyah[] = arEdition.ayahs.map((ayah: any, index: number) => {
        const engTranslit = translitEdition?.ayahs[index]?.text || "";
        return {
          numberInSurah: ayah.numberInSurah,
          arabic: ayah.text,
          english: enEdition.ayahs[index]?.text || "",
          bangla: bnEdition.ayahs[index]?.text || "",
          pronunciation: transliterateEnglishToBengali(engTranslit)
        };
      });
      
      setQuranAyahs(combined);
    } catch (err) {
      console.error("Error fetching surah:", err);
      setQuranError(language === "en" ? "Failed to load Surah online. Please check your internet connection." : "অনলাইনে সূরাটি লোড করা যায়নি। অনুগ্রহ করে ইন্টারনেট সংযোগ চেক করুন।");
    } finally {
      setQuranLoading(false);
    }
  };

  // 2-finger Pinch-to-zoom gesture trackers for Reading Mode on Touch Screens
  const touchStartDistRef = useRef<number | null>(null);
  const initialFontSizeRef = useRef<number>(22);

  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.touches.length === 2) {
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const dist = Math.hypot(touch2.clientX - touch1.clientX, touch2.clientY - touch1.clientY);
      touchStartDistRef.current = dist;
      initialFontSizeRef.current = readingFontSize;
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length === 2 && touchStartDistRef.current !== null) {
      const touch1 = e.touches[0];
      const touch2 = e.touches[1];
      const currentDist = Math.hypot(touch2.clientX - touch1.clientX, touch2.clientY - touch1.clientY);
      const ratio = currentDist / touchStartDistRef.current;
      
      // Calculate new font size based on finger movement
      const newFontSize = Math.round(initialFontSizeRef.current * ratio);
      
      // Keep inside a comfortable and fully legible mobile range (16px to 42px)
      setReadingFontSize(Math.min(42, Math.max(16, newFontSize)));
    }
  };

  const handleTouchEnd = () => {
    touchStartDistRef.current = null;
  };

  const [selectedMoodId, setSelectedMoodId] = useState<string>(() => {
    return localStorage.getItem("abbu_mood_today") || "";
  });
  const [textSize, setTextSize] = useState<"normal" | "large">(() => {
    return (localStorage.getItem("abbu_text_size") as "normal" | "large") || "normal";
  });
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    return (localStorage.getItem("abbu_theme") as "dark" | "light") || "dark";
  });
  const [showSettings, setShowSettings] = useState(false);
  const [activeTab, setActiveTab] = useState<"home" | "prayer" | "meds" | "others">("home");
  const [statusBarTime, setStatusBarTime] = useState("");
  const [currentDate, setCurrentDate] = useState<Date>(new Date());

  // Request user's real-time geolocation on mount if not already saved in localStorage
  useEffect(() => {
    if (!localStorage.getItem("abbu_lat") && navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setLat(position.coords.latitude);
          setLon(position.coords.longitude);
        },
        (error) => {
          console.warn("Geolocation permission not granted or error, using Dammam default:", error);
        },
        { enableHighAccuracy: true, timeout: 10000 }
      );
    }
  }, []);

  // Dynamic system clock for the simulated iOS status bar & Weather/Date Bar
  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const adjusted = getLocalTimeOfCoordinate(now, utcOffset);
      setCurrentDate(adjusted);
      let hours = adjusted.getHours();
      const minutes = adjusted.getMinutes().toString().padStart(2, "0");
      const hoursStr = hours.toString().padStart(2, "0");
      setStatusBarTime(`${hoursStr}:${minutes}`);
    };
    updateTime();
    const clockInterval = setInterval(updateTime, 1000);
    return () => clearInterval(clockInterval);
  }, [utcOffset]);
  const [medicines, setMedicines] = useState<Medicine[]>(() => {
    const saved = localStorage.getItem("abbu_medicines");
    return saved ? JSON.parse(saved) : DEFAULT_MEDICINES;
  });

  // Sync medicines to localStorage
  useEffect(() => {
    localStorage.setItem("abbu_medicines", JSON.stringify(medicines));
  }, [medicines]);

  const [walkMinutes, setWalkMinutes] = useState<number>(() => {
    const saved = localStorage.getItem("abbu_walk_minutes");
    return saved ? parseInt(saved, 10) : 0;
  });
  const [walkGoal, setWalkGoal] = useState<number>(() => {
    const saved = localStorage.getItem("abbu_walk_goal");
    return saved ? parseInt(saved, 10) : 20;
  });
  const [showWalkGoalSetting, setShowWalkGoalSetting] = useState(false);
  const [showCelebration, setShowCelebration] = useState(false);

  // Sync walking to localStorage
  useEffect(() => {
    localStorage.setItem("abbu_walk_minutes", String(walkMinutes));
  }, [walkMinutes]);

  useEffect(() => {
    localStorage.setItem("abbu_walk_goal", String(walkGoal));
  }, [walkGoal]);

  const playCelebrationChimes = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      const ctx = new AudioContext();
      
      const notes = [261.63, 329.63, 392.00, 523.25]; // C4, E4, G4, C5 (C Major Chord)
      notes.forEach((freq, index) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, ctx.currentTime + index * 0.12);
        gain.gain.setValueAtTime(0, ctx.currentTime + index * 0.12);
        gain.gain.linearRampToValueAtTime(0.12 * globalVolume, ctx.currentTime + index * 0.12 + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + index * 0.12 + 1.2);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + index * 0.12 + 1.2);
      });
    } catch (e) {
      console.error("Failed to play celebration chimes:", e);
    }
  };

  const handleUpdateWalkMinutes = (minutes: number) => {
    const prevMins = walkMinutes;
    const updated = Math.max(0, minutes);
    setWalkMinutes(updated);
    playHapticTap();
    
    // Check if goal is newly completed
    if (updated >= walkGoal && prevMins < walkGoal) {
      setShowCelebration(true);
      playCelebrationChimes();
      // speak support after brief delay
      setTimeout(() => {
        speakResponse(`মাশাআল্লাহ্‌ আব্বা! আপনার আজকের হাঁটার লক্ষ্যমাত্রা ${convertToBengaliDigits(walkGoal)} মিনিট পূর্ণ হয়েছে। আপনি সুস্থ ও দীর্ঘজীবী হোন, আল্লাহ্‌র দরবারে এই দুআই করি।`);
      }, 500);
    }
  };

  const handleResetWalk = () => {
    setWalkMinutes(0);
    setShowCelebration(false);
    playHapticTap();
  };

  const [alarmPlaying, setAlarmPlaying] = useState(false);
  const [emergencyContactsExpanded, setEmergencyContactsExpanded] = useState(false);
  const emergencyAudioRef = useRef<{
    ctx: AudioContext | null;
    oscillators: OscillatorNode[];
    intervalId: any;
  }>({ ctx: null, oscillators: [], intervalId: null });

  const stopEmergencyAlarm = () => {
    const current = emergencyAudioRef.current;
    if (current.intervalId) {
      clearInterval(current.intervalId);
      current.intervalId = null;
    }
    if (current.oscillators && current.oscillators.length > 0) {
      current.oscillators.forEach(osc => {
        try {
          osc.stop();
        } catch (e) {}
      });
      current.oscillators = [];
    }
    if (current.ctx && current.ctx.state !== "closed") {
      try {
        current.ctx.close();
      } catch (e) {}
      current.ctx = null;
    }
    setAlarmPlaying(false);
    setEmergencyContactsExpanded(false);
  };

  const startEmergencyAlarm = () => {
    try {
      const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
      if (!AudioContext) return;
      
      // Stop any existing alarm first
      stopEmergencyAlarm();
      
      const ctx = new AudioContext();
      emergencyAudioRef.current.ctx = ctx;
      
      let isSirenHigh = false;
      
      const playSirenTone = () => {
        if (!ctx || ctx.state === "closed") return;
        
        const osc = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gainNode = ctx.createGain();
        
        osc.type = "sawtooth";
        osc2.type = "sine";
        
        const freq1 = isSirenHigh ? 950 : 650;
        const freq2 = isSirenHigh ? 954 : 652;
        
        osc.frequency.setValueAtTime(freq1, ctx.currentTime);
        osc2.frequency.setValueAtTime(freq2, ctx.currentTime);
        
        gainNode.gain.setValueAtTime(0.35, ctx.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.38);
        
        osc.connect(gainNode);
        osc2.connect(gainNode);
        gainNode.connect(ctx.destination);
        
        osc.start();
        osc2.start();
        
        osc.stop(ctx.currentTime + 0.4);
        osc2.stop(ctx.currentTime + 0.4);
        
        emergencyAudioRef.current.oscillators.push(osc, osc2);
        isSirenHigh = !isSirenHigh;
      };
      
      playSirenTone();
      const interval = setInterval(playSirenTone, 400);
      emergencyAudioRef.current.intervalId = interval;
      setAlarmPlaying(true);
      setEmergencyContactsExpanded(true); // Automatically expand contact list in case of emergency
      playHapticTap();
      
      // Voice feedback in Bengali:
      setTimeout(() => {
        speakResponse("জরুরি সাহায্য সাইরেন বাজানো হচ্ছে এবং পরিবারের সবার যোগাযোগের তালিকা দেখা যাচ্ছে।");
      }, 300);
    } catch (err) {
      console.error("Failed to start emergency alarm:", err);
    }
  };

  // Ensure sound gets stopped on unmount
  useEffect(() => {
    return () => {
      const current = emergencyAudioRef.current;
      if (current.intervalId) {
        clearInterval(current.intervalId);
      }
      if (current.oscillators && current.oscillators.length > 0) {
        current.oscillators.forEach(osc => {
          try { osc.stop(); } catch (e) {}
        });
      }
      if (current.ctx && current.ctx.state !== "closed") {
        try { current.ctx.close(); } catch (e) {}
      }
    };
  }, []);

  const [showAddMedForm, setShowAddMedForm] = useState(false);
  const [newMedName, setNewMedName] = useState("");
  const [newMedTime, setNewMedTime] = useState("");
  const [newMedDosage, setNewMedDosage] = useState("");
  const [newMedScheduledTime, setNewMedScheduledTime] = useState("08:00");

  const toggleMedicineTaken = (id: string) => {
    setMedicines(prev => prev.map(med => {
      if (med.id === id) {
        const nextTaken = !med.taken;
        playHapticTap();
        return { ...med, taken: nextTaken };
      }
      return med;
    }));
  };

  const resetMedicines = () => {
    setMedicines(prev => prev.map(med => ({ ...med, taken: false })));
    playGentleChime(globalVolume);
  };

  const handleAddMedicine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMedName.trim()) return;
    const newMed: Medicine = {
      id: `med-${Date.now()}`,
      name: newMedName.trim(),
      time: newMedTime.trim() || "যেকোনো সময়",
      dosage: newMedDosage.trim() || "১টি ট্যাবলেট",
      taken: false,
      scheduledTime: newMedScheduledTime
    };
    setMedicines(prev => [...prev, newMed]);
    setNewMedName("");
    setNewMedTime("");
    setNewMedDosage("");
    setNewMedScheduledTime("08:00");
    setShowAddMedForm(false);
    playHapticTap();
  };

  const handleDeleteMedicine = (id: string) => {
    setMedicines(prev => prev.filter(med => med.id !== id));
    playHapticTap();
  };

  const speakMedicineStatus = () => {
    const remaining = medicines.filter(m => !m.taken);
    const total = medicines.length;
    if (total === 0) {
      speakResponse("আপনার কোনো ওষুধের তালিকা যোগ করা নেই, আব্বা।");
      return;
    }
    if (remaining.length === 0) {
      speakResponse("মাশাআল্লাহ্‌ আব্বা! আজকের সব ওষুধ খাওয়া হয়েছে। আপনার শরীর সুস্থ থাকুক, এই দুআই করি।");
    } else {
      const names = remaining.map(m => m.name).join(", ");
      speakResponse(`আব্বা, আপনার আজকের মোট ${convertToBengaliDigits(total)}টি ওষুধের মধ্যে ${convertToBengaliDigits(remaining.length)}টি ওষুধ খাওয়া বাকি আছে। বাকি ওষুধগুলো হলো: ${names}।`);
    }
  };

  const nextPrayer = getNextPrayer(prayers);
  const prayerProgress = getPrayerProgress(prayers);

  const recognitionRef = useRef<any>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const currentUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Fetch local weather dynamically based on lat and lon
  useEffect(() => {
    const fetchWeather = async () => {
      try {
        setWeatherLoading(true);
        // We use timezone=auto to get correct local time of coordinate
        const res = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,weather_code,wind_speed_10m&timezone=auto`);
        if (!res.ok) throw new Error("Weather fetch failed");
        const data = await res.json();
        const current = data.current;
        const code = current.weather_code;
        
        if (data.utc_offset_seconds !== undefined) {
          setUtcOffset(data.utc_offset_seconds);
        }
        
        let condition = "পরিষ্কার আকাশ";
        let icon = "sun";
        
        if (code === 0) {
          condition = "রৌদ্রোজ্জ্বল";
          icon = "sun";
        } else if (code >= 1 && code <= 3) {
          condition = "আংশিক মেঘলা";
          icon = "cloud-sun";
        } else if (code === 45 || code === 48) {
          condition = "কুয়াশাচ্ছন্ন";
          icon = "cloud";
        } else if ((code >= 51 && code <= 55) || (code >= 80 && code <= 82)) {
          condition = "গুঁড়ি গুঁড়ি বৃষ্টি";
          icon = "rain";
        } else if (code >= 61 && code <= 65) {
          condition = "বৃষ্টিপাত হচ্ছে";
          icon = "rain";
        } else if (code >= 71 && code <= 77) {
          condition = "তুষারপাত";
          icon = "snow";
        } else if (code >= 95 && code <= 99) {
          condition = "বজ্রঝড়সহ বৃষ্টি";
          icon = "lightning";
        }
        
        setWeather({
          temp: Math.round(current.temperature_2m),
          condition,
          humidity: Math.round(current.relative_humidity_2m),
          windSpeed: Math.round(current.wind_speed_10m),
          icon
        });
        setWeatherError(false);
      } catch (e) {
        console.error("Weather error:", e);
        setWeatherError(true);
      } finally {
        setWeatherLoading(false);
      }
    };
    
    fetchWeather();
    
    // Refresh weather every 10 minutes
    const weatherInterval = setInterval(fetchWeather, 600000);
    return () => clearInterval(weatherInterval);
  }, [lat, lon]);

  // Fetch Location name dynamically (reverse-geocoding) based on lat and lon
  useEffect(() => {
    const fetchLocationName = async () => {
      try {
        const res = await fetch(`https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json&accept-language=${language}`);
        if (!res.ok) throw new Error("Reverse geocoding failed");
        const data = await res.json();
        
        // Try to get city, town, village, state or country
        const addr = data.address;
        const fallbackName = language === "en" ? "Your Location" : "আপনার স্থান";
        const name = addr?.city || addr?.town || addr?.village || addr?.suburb || addr?.municipality || addr?.county || addr?.state || addr?.country || fallbackName;
        setLocationName(name);
      } catch (e) {
        console.error("Reverse geocoding error:", e);
        // Fallback names for specific coordinate ranges to keep it fully local and instant!
        if (Math.abs(lat - 26.4207) < 1 && Math.abs(lon - 50.0888) < 1) {
          setLocationName(language === "en" ? "Dammam" : "দাম্মাম");
        } else if (Math.abs(lat - 23.8103) < 0.2 && Math.abs(lon - 90.4125) < 0.2) {
          setLocationName(language === "en" ? "Dhaka" : "ঢাকা");
        } else {
          setLocationName(language === "en" ? "Your Location" : "আপনার স্থান");
        }
      }
    };
    fetchLocationName();
  }, [lat, lon, language]);

  // Fetch dynamic prayer times and Hijri calendar from Aladhan API based on lat and lon
  useEffect(() => {
    const fetchPrayerTimesAndHijri = async () => {
      try {
        const now = new Date();
        const adjustedNow = getLocalTimeOfCoordinate(now, utcOffset);
        const dayStr = adjustedNow.getDate().toString().padStart(2, "0");
        const monthStr = (adjustedNow.getMonth() + 1).toString().padStart(2, "0");
        const yearStr = adjustedNow.getFullYear();
        
        // We use the Aladhan API to get the times for the current date and coordinates
        const res = await fetch(`https://api.aladhan.com/v1/timings/${dayStr}-${monthStr}-${yearStr}?latitude=${lat}&longitude=${lon}&method=4`); // method 4 is Umm Al-Qura (good for Saudi & global fallbacks)
        if (!res.ok) throw new Error("Prayer times fetch failed");
        const json = await res.json();
        const timings = json.data.timings;
        const hijriData = json.data.date.hijri;
        
        // Parse prayer times from Aladhan format (HH:MM) to our format
        const parseTime = (id: string, name: string, hhmm: string) => {
          const [hStr, mStr] = hhmm.split(":");
          const h = parseInt(hStr, 10);
          const m = parseInt(mStr, 10);
          const period = h >= 12 ? "PM" : "AM";
          const h12 = h % 12 || 12;
          const timeFormatted = `${h12.toString().padStart(2, "0")}:${mStr} ${period}`;
          
          return {
            id,
            name,
            time: convertToBengaliDigits(timeFormatted),
            hours: h,
            minutes: m
          };
        };
        
        const newPrayers: Prayer[] = [
          parseTime("fajr", "ফজর", timings.Fajr),
          parseTime("dhuhr", "যোহর", timings.Dhuhr),
          parseTime("asr", "আছর", timings.Asr),
          parseTime("maghrib", "মাগরিব", timings.Maghrib),
          parseTime("isha", "এশা", timings.Isha)
        ];
        
        setPrayers(newPrayers);
        
        // Update dynamic Hijri calendar date
        const hijriDayStr = convertToBengaliDigits(parseInt(hijriData.day, 10).toString());
        // Map Hijri months to Bengali translated names
        const hijriMonthsBengali: { [key: string]: string } = {
          "Muharram": "মুহাররাম",
          "Safar": "সফর",
          "Rabi' al-awwal": "রবিউল আউয়াল",
          "Rabi' ath-thani": "রবিউস সানি",
          "Jumada al-awwal": "জুমাদাল আউয়াল",
          "Jumada al-thani": "জুমাদাস সানি",
          "Rajab": "রজব",
          "Sha'ban": "শাবান",
          "Ramadan": "রমজান",
          "Shawwal": "শাওয়াল",
          "Dhu al-Qi'dah": "জিলকদ",
          "Dhu al-Hijjah": "জিলহজ্জ"
        };
        const hijriMonthBn = hijriMonthsBengali[hijriData.month.en] || hijriData.month.ar;
        const hijriYearStr = convertToBengaliDigits(hijriData.year);
        setDynamicHijri(`${hijriDayStr} ${hijriMonthBn}, ${hijriYearStr} হিজরি`);
        
      } catch (e) {
        console.error("Prayer times or Hijri fetch failed, using fallback:", e);
      }
    };
    
    fetchPrayerTimesAndHijri();
    // Refresh prayer times every hour
    const prayerTimesInterval = setInterval(fetchPrayerTimesAndHijri, 3600000);
    return () => clearInterval(prayerTimesInterval);
  }, [lat, lon, utcOffset]);

  // Update the upcoming prayer and greeting dynamically + check prayer alerts and medicine alerts
  useEffect(() => {
    const checkAlerts = () => {
      const now = new Date();
      const todayDateStr = now.getDate().toString();
      
      // 1. Check prayer alerts
      if (prayerAlertsEnabled) {
        for (const p of prayers) {
          const diff = getMinutesUntilPrayer(p);
          if (diff === 10) {
            const alertKey = `${p.id}-${todayDateStr}`;
            setAlertDismissedFor(prev => {
              if (!prev.includes(alertKey)) {
                setAlertPrayer(p);
                playGentleChime(globalVolume);
                
                // speak after a brief delay
                setTimeout(() => {
                  speakResponse(`আব্বা, আর দশ মিনিট পর আপনার ${p.name} সালাতের সময় শুরু হবে। অনুগ্রহ করে অযু করে প্রস্তুত হন।`);
                }, 800);
                
                const updated = [...prev, alertKey];
                localStorage.setItem("dismissed_prayer_alerts", JSON.stringify(updated));
                return updated;
              }
              return prev;
            });
            break; // alert one prayer at a time
          }
        }
      }

      // 2. Check medicine alerts
      const currentHour = now.getHours();
      const currentMin = now.getMinutes();
      const currentTotalMins = currentHour * 60 + currentMin;

      for (const med of medicines) {
        if (!med.taken && med.scheduledTime) {
          const [schHour, schMin] = med.scheduledTime.split(":").map(Number);
          if (!isNaN(schHour) && !isNaN(schMin)) {
            const schTotalMins = schHour * 60 + schMin;
            if (currentTotalMins >= schTotalMins) {
              const medAlertKey = `${med.id}-${todayDateStr}`;
              if (!medAlertDismissedFor.includes(medAlertKey)) {
                setAlertMedicine(med);
                playGentleChime(globalVolume);
                
                // speak after a brief delay
                setTimeout(() => {
                  speakResponse(`আব্বা, আপনার ${med.name} খাওয়ার সময় পার হয়ে গিয়েছে। দয়া করে ওষুধটি খেয়ে নিন।`);
                }, 800);

                setMedAlertDismissedFor(prev => {
                  const updated = [...prev, medAlertKey];
                  localStorage.setItem("dismissed_med_alerts", JSON.stringify(updated));
                  return updated;
                });
                break; // Alert one medicine at a time
              }
            }
          }
        }
      }
    };

    // Run check immediately
    checkAlerts();

    const interval = setInterval(() => {
      setGreeting(getBengaliGreeting());
      setHealthTipOfTheDay(getHealthTipOfTheDay());
      checkAlerts();
    }, 15000);
    
    return () => clearInterval(interval);
  }, [prayerAlertsEnabled, medicines, medAlertDismissedFor]);



  // Auto-scroll to the latest message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isProcessing]);

  // Setup speech recognition
  useEffect(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      setMicrophoneSupported(false);
      setStatusMessage("এই ব্রাউজারটিতে সরাসরি ভয়েস রেকর্ড সাপোর্ট করছে না। নিচে লিখে মেসেজ দিন।");
      return;
    }

    const rec = new SpeechRecognition();
    rec.lang = "bn-BD";
    rec.continuous = false;
    rec.interimResults = false;
    rec.maxAlternatives = 1;

    rec.onstart = () => {
      setIsListening(true);
      setStatusMessage("আমি শুনছি... কথা শেষ হলে আবার চাপ দিন।");
    };

    rec.onresult = (event: any) => {
      const resultText = event.results[0][0].transcript;
      if (resultText && resultText.trim()) {
        sendMessage(resultText);
      }
    };

    rec.onerror = (event: any) => {
      console.error("Speech Recognition Error:", event.error);
      setIsListening(false);
      if (event.error === "not-allowed") {
        setStatusMessage("মাইক্রোফোন ব্যবহারের অনুমতি দিন। তাহলেই আমি আপনার কথা শুনতে পারব।");
      } else {
        setStatusMessage("দুঃখিত, আপনার কথাটি বুঝতে পারিনি। দয়া করে আবার বলুন।");
      }
    };

    rec.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = rec;

    // Cleanup speech synthesis on unmount
    return () => {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Real-time Voice Conversation Loop during Call Simulation
  useEffect(() => {
    if (activeCallType && callState === "connected") {
      // If the AI is speaking or currently thinking (processing), we must stop recording
      if (isSpeaking || isProcessing) {
        if (isListening) {
          try {
            recognitionRef.current?.stop();
          } catch (e) {
            console.log("Error stopping recognition:", e);
          }
        }
      } else {
        // If the AI is silent and not thinking, automatically turn on the microphone so Abba can speak!
        if (!isListening) {
          try {
            recognitionRef.current?.start();
          } catch (e) {
            console.log("Error starting recognition:", e);
          }
        }
      }
    }
    
    // Ensure that when the call ends, we stop listening
    return () => {
      if (!activeCallType || callState === "ended") {
        if (isListening) {
          try {
            recognitionRef.current?.stop();
          } catch (e) {}
        }
      }
    };
  }, [activeCallType, callState, isSpeaking, isProcessing, isListening]);

  // Helper to format Bengali date dynamically
  const getBengaliDate = () => {
    const date = new Date();
    const months = [
      "জানুয়ারি", "ফেব্রুয়ারি", "মার্চ", "এপ্রিল", "মে", "জুন",
      "জুলাই", "আগস্ট", "সেপ্টেম্বর", "অক্টোবর", "নভেম্বর", "ডিসেম্বর"
    ];
    const convertToBengaliDigits = (num: number) => {
      const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
      return num.toString().split("").map(digit => bengaliDigits[parseInt(digit)] || digit).join("");
    };
    
    const day = convertToBengaliDigits(date.getDate());
    const month = months[date.getMonth()];
    const year = convertToBengaliDigits(date.getFullYear());
    
    return `${day} ${month}, ${year}`;
  };

  // Browser Text-To-Speech function
  // Cleaned and optimized to prevent stuttering/vibration ("kaipa kaipa")
  const speakResponse = (text: string) => {
    if (!window.speechSynthesis || !speechEnabled) return;

    try {
      window.speechSynthesis.cancel(); // Cancel any existing speech play
    } catch (e) {
      console.log("Failed to cancel speech synthesis:", e);
    }
    setIsSpeaking(false);

    // Clean response text to KEEP ONLY Bengali alphabet, English letters, numbers, spaces, and simple punctuation.
    // This removes emojis, stars, hashes, and special characters which cause speech engine stuttering,
    // while keeping English terms and Bengali terms completely readable and speakable.
    let cleanText = text
      .replace(/[*#_~`•-]/g, " ") // Clean markdown
      .replace(/[^\u0980-\u09FFa-zA-Z\s,।?!=০-৯0-9]/g, "") // Keep Bengali, English letters, numbers, and basic punctuation
      .replace(/\s+/g, " ") // Collapse multiple spaces
      .trim();
    
    if (!cleanText) return;

    try {
      const utterance = new SpeechSynthesisUtterance(cleanText);
      utterance.lang = "bn-BD"; // Native Bengali language

      // Select the best native Bengali voice
      const voices = window.speechSynthesis.getVoices();
      const bnVoice = voices.find(v => v.lang.includes("bn-BD") || v.lang.toLowerCase().includes("bn"));
      if (bnVoice) {
        utterance.voice = bnVoice;
      }

      // Set rate to 0.88 (slightly slower than default) which is extremely natural, comfortable,
      // and completely prevents the speech engine from skipping or vibrating.
      utterance.rate = 0.88; 
      utterance.pitch = 1.0;
      utterance.volume = globalVolume;

      utterance.onstart = () => {
        setIsSpeaking(true);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
      };

      utterance.onerror = (e) => {
        // Handle known or benign speech errors without printing a loud console.error
        if (e.error === "interrupted" || e.error === "canceled" || e.error === "not-allowed") {
          console.log(`Speech synthesis status (${e.error}): speech was cancelled or is restricted by browser policy.`);
        } else {
          console.warn("Speech Synthesis Warning:", e.error || e);
        }
        setIsSpeaking(false);
      };

      currentUtteranceRef.current = utterance;
      window.speechSynthesis.speak(utterance);
    } catch (err) {
      console.warn("Failed to execute speech synthesis speak:", err);
      setIsSpeaking(false);
    }
  };

  // Toggle microphone recording
  const handleMicToggle = () => {
    if (!microphoneSupported) {
      return;
    }

    if (isListening) {
      recognitionRef.current?.stop();
    } else {
      if (window.speechSynthesis) {
        window.speechSynthesis.cancel(); // Stop talking when recording starts
        setIsSpeaking(false);
      }

      // Explicitly request audio stream permission using getUserMedia first to trigger standard browser prompts in frames
      navigator.mediaDevices.getUserMedia({ audio: true })
        .then(stream => {
          // Stop the stream tracks immediately so we don't hold the mic unnecessarily (we only wanted the permission)
          stream.getTracks().forEach(track => track.stop());
          recognitionRef.current?.start();
        })
        .catch(err => {
          console.warn("Microphone access request failed:", err);
          setStatusMessage("মাইক্রোফোন ব্যবহারের অনুমতি দিন। তাহলেই আমি আপনার কথা শুনতে পারব।");
        });
    }
  };

  // Send message to Express API endpoint
  const sendMessage = async (text: string, overrideMoodId?: string, imageObj?: { data: string; mimeType: string }) => {
    if ((!text.trim() && !imageObj) || isProcessing) return;

    const userMsg: Message = { 
      role: "user", 
      content: text,
      ...(imageObj ? { image: imageObj } : {})
    };
    const updatedHistory = [...messages, userMsg];
    
    setMessages(updatedHistory);
    setInputText("");
    setSelectedImage(null); // Clear selected image after sending
    setIsProcessing(true);
    setStatusMessage("অ্যাসিস্ট্যান্ট ভাবছে এবং উত্তর সাজাচ্ছে...");

    try {
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ 
          messages: updatedHistory,
          mood: overrideMoodId !== undefined ? overrideMoodId : selectedMoodId
        }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.error || "দুঃখিত, নেটওয়ার্কে সামান্য সমস্যা হচ্ছে।");
      }

      const reader = response.body?.getReader();
      const decoder = new TextDecoder("utf-8");
      if (!reader) throw new Error("Stream reader not available");

      let assistantReply = "";
      
      // Add empty assistant message that we will stream into
      setMessages(prev => [...prev, { role: "assistant", content: "" }]);

      let buffer = "";
      while (true) {
        const { value, done } = await reader.read();
        if (done) break;

        buffer += decoder.decode(value, { stream: true });
        const lines = buffer.split("\n");
        buffer = lines.pop() || "";

        for (const line of lines) {
          const trimmed = line.trim();
          if (!trimmed) continue;
          if (trimmed.startsWith("data: ")) {
            const dataStr = trimmed.slice(6);
            if (dataStr === "[DONE]") {
              continue;
            }
            try {
              const parsed = JSON.parse(dataStr);
              if (parsed.error) {
                throw new Error(parsed.error);
              }
              if (parsed.text) {
                assistantReply += parsed.text;
                // Update the last message in history
                setMessages(prev => {
                  const updated = [...prev];
                  if (updated.length > 0) {
                    updated[updated.length - 1] = {
                      role: "assistant",
                      content: assistantReply
                    };
                  }
                  return updated;
                });
              }
            } catch (err) {
              console.error("Error parsing stream line:", trimmed, err);
            }
          }
        }
      }

      setStatusMessage("উত্তর দেওয়া হয়েছে।");
      
      // Auto read-aloud the response smoothly when streaming finishes
      if (assistantReply) {
        speakResponse(assistantReply);
      }
    } catch (error: any) {
      console.error("Chat Error:", error);
      setStatusMessage("ইন্টারনেটে একটু সমস্যা দেখা দিয়েছে। দয়া করে আবার চেষ্টা করুন।");
      
      let errorText = "দুঃখিত, একটু যান্ত্রিক গোলযোগ হয়েছে। দয়া করে আবার জিজ্ঞেস করুন, আমি আপনার সেবায় প্রস্তুত আছি।";
      const lowerMsg = (error.message || "").toLowerCase();
      const isAuthError = 
        lowerMsg.includes("api key") || 
        lowerMsg.includes("aizasy") || 
        lowerMsg.includes("key") ||
        lowerMsg.includes("auth") ||
        lowerMsg.includes("unauthenticated") ||
        lowerMsg.includes("credential") ||
        lowerMsg.includes("token") ||
        lowerMsg.includes("block") ||
        lowerMsg.includes("unsupported");

      if (isAuthError) {
        errorText = `দুঃখিত আব্বা, এপিআই কী (API Key) সংক্রান্ত সমস্যা দেখা দিয়েছে। 

আপনার দেওয়া এপিআই কী-টি (যা 'AQ.' দিয়ে শুরু হয়েছে) মূলত একটি সম্পূর্ণ সঠিক ও স্থায়ী এপিআই কী (Permanent API Key)। গুগল এআই স্টুডিও এখন নতুন নিয়মে 'AQ.' দিয়ে শুরু হওয়া এপিআই কী-ও প্রদান করে থাকে।

দয়া করে এই পুরো এপিআই কী-টি কপি করে স্ক্রিনের উপরের ডান কোণায় 'Settings > Secrets'-এ গিয়ে 'GEMINI_API_KEY' নামে পেস্ট বা আপডেট করে দিন। তাহলে আপনার ইসহাক অ্যাসিস্ট্যান্ট সবসময় সুন্দরভাবে সচল থাকবে এবং কোনো যান্ত্রিক গোলযোগ হবে না।`;
      }
      
      setMessages(prev => [
        ...prev, 
        { role: "assistant", content: errorText }
      ]);
    } finally {
      setIsProcessing(false);
    }
  };

  // Stop currently playing voice
  const handleStopSpeech = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
  };

  // Handle mood selection and trigger immediate personalized greeting message
  const handleMoodSelect = (mood: Mood) => {
    setSelectedMoodId(mood.id);
    localStorage.setItem("abbu_mood_today", mood.id);
    playHapticTap();
    
    // Auto-trigger a message on behalf of Abbu so the AI can greet him with extra care immediately
    let triggerMessage = "";
    if (mood.id === "good") {
      triggerMessage = "আমি আজ আলহামদুলিল্লাহ বেশ ভালো ও সুস্থ আছি!";
    } else if (mood.id === "calm") {
      triggerMessage = "আজ আমার মন বেশ শান্ত ও প্রফুল্ল রয়েছে।";
    } else if (mood.id === "tired") {
      triggerMessage = "আজ শরীরটা একটু ক্লান্ত লাগছে।";
    } else if (mood.id === "weak") {
      triggerMessage = "আজ শরীরটা কিছুটা দুর্বল বা অসুস্থ বোধ করছি।";
    } else if (mood.id === "sad") {
      triggerMessage = "আজ মনটা একটু ভালো নেই।";
    }
    
    if (triggerMessage) {
      sendMessage(triggerMessage, mood.id);
    }
  };

  // Clear conversation
  const handleClearConversation = () => {
    if (window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
    }
    setMessages([]);
    setStatusMessage("নতুন করে কথা বলতে মাইক্রোফোন বাটনে চাপ দিন।");
  };

  return (
    <div className={`h-[100dvh] w-screen ${theme === "light" ? "bg-slate-100 text-[#0f172a]" : "bg-[#0c0c0e] text-[#e2e8f0]"} flex items-center justify-center ${language === "en" ? "font-english" : "font-bengali"} selection:bg-blue-500/20 p-0 sm:p-4 md:p-8 overflow-hidden relative transition-colors duration-300`}>
      
      {/* Absolute decorative ambient lighting */}
      <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-500/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-500/5 rounded-full blur-[120px] pointer-events-none" />

      {/* 
        IMMERSIVE MOBILE VIEWPORT CONTAINER
        Takes up full-screen responsively on real smartphones and tablets,
        and displays as a clean full-height centered layout on larger screens.
      */}
      <div className={`w-full h-[100dvh] sm:h-[820px] sm:max-h-[94vh] sm:w-[390px] bg-[#09090b] sm:rounded-[40px] sm:border-4 sm:border-slate-900 flex flex-col relative overflow-hidden transition-all duration-300 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.8)] ${
        language === "en" ? "font-english" : "font-bengali"
      } ${
        textSize === "large" ? "text-size-large" : ""
      } ${
        theme === "light" ? "theme-light bg-slate-50 sm:border-slate-200" : ""
      }`} id="app-viewport-screen">
        
        {/* Animated Visual Prayer Alert Notification Popup Overlay */}
        <AnimatePresence>
          {alertPrayer && (
            <motion.div
              initial={{ opacity: 0, y: -80, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -80, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="absolute inset-x-3 top-[60px] z-50 p-4 bg-slate-900/95 backdrop-blur-md border border-amber-500/30 rounded-2xl shadow-[0_10px_35px_rgba(245,158,11,0.3)] text-left"
              id="prayer-alert-popup"
            >
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/25 shrink-0 animate-bounce">
                  <Compass size={20} className="animate-[spin_12s_linear_infinite]" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold text-amber-400 tracking-wider uppercase">সালাত এলার্ট</span>
                    <span className="text-[9px] font-mono font-bold text-amber-300 bg-amber-500/10 border border-amber-500/20 px-1.5 py-0.5 rounded-full shrink-0">
                      ১০ মিনিট বাকী
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white mt-1">
                    {alertPrayer.name} সালাতের সময় শুরু হচ্ছে!
                  </h4>
                  <p className="text-[11px] text-slate-300 mt-1.5 leading-relaxed">
                    আব্বা, আর মাত্র ১০ মিনিট পর {alertPrayer.name} সালাতের সময় শুরু হবে (শুরু: {alertPrayer.time})। অনুগ্রহ করে অযু করে সালাতের জন্য প্রস্তুত হোন।
                  </p>
                  <div className="flex gap-2 mt-3.5 pt-2 border-t border-slate-800/60">
                    <button
                      onClick={() => speakResponse(`আব্বা, আর দশ মিনিট পর আপনার ${alertPrayer.name} সালাতের সময় শুরু হবে। অনুগ্রহ করে অযু করে প্রস্তুত হন।`)}
                      className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold hover:bg-amber-500/20 transition-all duration-200 shrink-0"
                      title="পুনরায় শুনুন"
                    >
                      <Volume2 size={13} />
                      <span>শুনুন</span>
                    </button>
                    <button
                      onClick={() => {
                        setAlertPrayer(null);
                        if (window.speechSynthesis) {
                          window.speechSynthesis.cancel();
                          setIsSpeaking(false);
                        }
                      }}
                      className="flex-1 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 text-xs font-extrabold transition-all duration-300 shadow-[0_2px_10px_rgba(16,185,129,0.25)] text-center"
                    >
                      ঠিক আছে, প্রস্তুত হচ্ছি
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Animated Visual Medicine Alert Notification Popup Overlay */}
        <AnimatePresence>
          {alertMedicine && (
            <motion.div
              initial={{ opacity: 0, y: -80, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -80, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="absolute inset-x-3 top-[60px] z-50 p-4 bg-slate-900/95 backdrop-blur-md border border-pink-500/30 rounded-2xl shadow-[0_10px_35px_rgba(244,63,94,0.3)] text-left"
              id="medicine-alert-popup"
            >
              <div className="flex items-start gap-3">
                <div className="p-2.5 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/25 shrink-0 animate-bounce">
                  <Pill size={20} className="animate-pulse" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-bold text-pink-400 tracking-wider uppercase">ওষুধের সময় পার হয়েছে</span>
                    <span className="text-[9px] font-mono font-bold text-pink-300 bg-pink-500/10 border border-pink-500/20 px-1.5 py-0.5 rounded-full shrink-0">
                      নির্ধারিত: {alertMedicine.time}
                    </span>
                  </div>
                  <h4 className="text-sm font-bold text-white mt-1">
                    {alertMedicine.name} খাওয়ার সময় হয়েছে!
                  </h4>
                  <p className="text-[11px] text-slate-300 mt-1.5 leading-relaxed">
                    আব্বা, আপনার {alertMedicine.name} ({alertMedicine.dosage}) খাওয়ার সময় পার হয়ে গেছে। অনুগ্রহ করে ওষুধটি খেয়ে নিন এবং নিচে নিশ্চিত করুন।
                  </p>
                  <div className="flex gap-2 mt-3.5 pt-2 border-t border-slate-800/60">
                    <button
                      onClick={() => speakResponse(`আব্বা, আপনার ${alertMedicine.name} খাওয়ার সময় পার হয়ে গেছে। দয়া করে ওষুধটি খেয়ে নিন।`)}
                      className="flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-pink-500/10 text-pink-400 border border-pink-500/20 text-xs font-semibold hover:bg-pink-500/20 transition-all duration-200 shrink-0"
                      title="পুনরায় শুনুন"
                    >
                      <Volume2 size={13} />
                      <span>শুনুন</span>
                    </button>
                    <button
                      onClick={() => {
                        // Mark as taken
                        setMedicines(prev => prev.map(m => m.id === alertMedicine.id ? { ...m, taken: true } : m));
                        setAlertMedicine(null);
                        playHapticTap();
                      }}
                      className="flex-1 py-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-slate-950 text-xs font-extrabold transition-all duration-300 shadow-[0_2px_10px_rgba(16,185,129,0.25)] text-center"
                    >
                      খেয়েছি (Mark Taken)
                    </button>
                    <button
                      onClick={() => {
                        setAlertMedicine(null);
                        playHapticTap();
                      }}
                      className="px-2.5 py-1.5 rounded-xl bg-slate-800 text-slate-400 hover:bg-slate-700 hover:text-white text-xs font-semibold transition-all duration-200"
                    >
                      পরে খাব
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>


        
        {/* Navigation Header */}
        {messages.length === 0 && (
          <header className={`z-20 flex flex-col transition-all duration-300 backdrop-blur-xl ${
            theme === "light"
              ? "bg-white/90 text-slate-800 border-b border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.02)]"
                      : "bg-[#09090b]/90 text-slate-200 border-b border-white/6 shadow-[0_4px_20px_rgba(0,0,0,0.15)]"
          }`}>
          {/* iOS Navigation Bar */}
          <div className="flex items-center justify-between px-4 py-3 sm:py-3.5">
            <div className="flex items-center space-x-3">
              {messages.length > 0 ? (
                /* Back/Return Button mimicking Apple design */
                <motion.button
                  whileTap={{ scale: 0.92 }}
                  onClick={handleClearConversation}
                  className="flex items-center text-blue-500 hover:text-blue-600 font-bold text-sm py-2 pr-2.5 rounded-xl transition-all cursor-pointer"
                  id="header-back-button"
                >
                  <ChevronLeft size={22} className="stroke-[3] -ml-1" />
                  <span>পেছনে</span>
                </motion.button>
              ) : (
                /* Sleek iOS Avatar Icon */
                <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-blue-600 via-indigo-500 to-sky-400 p-[1.5px] flex items-center justify-center shadow-md shadow-blue-500/10 active:scale-95 transition-all">
                  <div className={`w-full h-full rounded-full flex items-center justify-center font-bold text-xs tracking-wider ${
                    theme === "light" ? "bg-white text-slate-900" : "bg-[#111113] text-white"
                  }`}>
                    IA
                  </div>
                </div>
              )}

              {/* Title & Dynamic Status Subtitle */}
              <div className="text-left">
                <h1 id="app-title" className={`text-[13px] sm:text-[14px] font-black tracking-tight transition-colors leading-none ${
                  theme === "light" ? "text-slate-950" : "text-white"
                }`}>
                  Ishaque Assistant
                </h1>
                
                {/* Micro active status indicator */}
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="relative flex h-1.5 w-1.5">
                    {messages.length > 0 ? (
                      <>
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-500"></span>
                      </>
                    ) : (
                      <>
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500"></span>
                      </>
                    )}
                  </span>
                  <span className={`text-[9px] font-bold tracking-wide uppercase ${
                    messages.length > 0 
                      ? "text-blue-500" 
                      : theme === "light" ? "text-slate-500" : "text-slate-400"
                  }`}>
                    {messages.length > 0 ? "সক্রিয় কথোপকথন" : "সহকারী সক্রিয়"}
                  </span>
                </div>
              </div>
            </div>

            {/* Header Control Panel Tools styled like iOS widgets */}
            <div className="flex items-center space-x-2">
              {messages.length > 0 && (
                <>
                  {/* Audio Call Button */}
                  <button
                    onClick={() => startCallSimulation("audio")}
                    className={`w-10 h-10 rounded-full transition-all duration-200 flex items-center justify-center border shadow-sm cursor-pointer ${
                      theme === "light"
                        ? "bg-emerald-500 border-emerald-600 text-white hover:bg-emerald-600"
                        : "bg-emerald-600 border-emerald-700 text-white hover:bg-emerald-500"
                    }`}
                    title="অডিও কল"
                    aria-label={language === "en" ? "Start audio call" : "অডিও কল শুরু করুন"}
                    type="button"
                  >
                    <Phone size={15} className="animate-[pulse_1.5s_infinite]" />
                  </button>

                  {/* Video Call Button */}
                  <button
                    onClick={() => startCallSimulation("video")}
                    className={`w-10 h-10 rounded-full transition-all duration-200 flex items-center justify-center border shadow-sm cursor-pointer ${
                      theme === "light"
                        ? "bg-blue-600 border-blue-700 text-white hover:bg-blue-700"
                        : "bg-blue-600 border-blue-700 text-white hover:bg-blue-500"
                    }`}
                    title="ভিডিও কল"
                    aria-label={language === "en" ? "Start video call" : "ভিডিও কল শুরু করুন"}
                    type="button"
                  >
                    <Video size={15} className="animate-[pulse_1.5s_infinite]" />
                  </button>
                </>
              )}
              {/* Emergency (SOS) Button inside Header */}
              <button
                onClick={alarmPlaying ? stopEmergencyAlarm : startEmergencyAlarm}
                className={`p-1.5 h-9 rounded-full transition-all duration-300 flex items-center justify-center gap-1.5 px-3 border font-extrabold relative shadow-sm ${
                  alarmPlaying
                    ? "bg-red-600 border-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.5)] animate-pulse"
                    : theme === "light"
                    ? "bg-red-50 border-red-100 text-red-600 hover:bg-red-100"
                    : "bg-red-500/5 border-red-500/20 text-red-400 hover:bg-red-500/10"
                }`}
                title={alarmPlaying ? "এলার্ম বন্ধ করুন" : "জরুরী সহায়তা (SOS)"}
                id="header-emergency-btn"
              >
                <AlertOctagon size={13} className={alarmPlaying ? "animate-spin text-white" : "animate-bounce text-red-500"} />
                <span className="text-[9px] uppercase font-black tracking-widest">SOS</span>
                {alarmPlaying && (
                  <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500"></span>
                  </span>
                )}
              </button>

              {/* Settings Toggle Button */}
              <button
                onClick={() => {
                  setShowSettings(!showSettings);
                  playHapticTap();
                }}
                className={`w-9 h-9 rounded-full transition-all duration-200 flex items-center justify-center border shadow-sm ${
                  showSettings
                    ? theme === "light"
                      ? "bg-blue-600 border-blue-600 text-white shadow-sm"
                      : "bg-blue-600 border-blue-500 text-white shadow-[0_0_12px_rgba(37,99,235,0.4)]"
                    : theme === "light"
                    ? "bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100"
                    : "bg-[#161618] border-white/6 text-slate-300 hover:bg-slate-800"
                }`}
                title="সেটিংস ও নিয়ন্ত্রণ"
                id="header-settings-toggle"
                aria-label={language === "en" ? "Toggle settings" : "সেটিংস টগল করুন"}
              >
                <Settings size={15} className={`transition-transform duration-300 ${showSettings ? "rotate-90" : ""}`} />
              </button>
            </div>
          </div>

          {/* Collapsible Settings Sub-panel mimicking iOS Control Center */}
          <AnimatePresence>
            {showSettings && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.25, ease: "easeInOut" }}
                className={`overflow-hidden border-t ${
                  theme === "light" 
                    ? "bg-slate-50/95 border-slate-100" 
                    : "bg-[#141416] border-white/4"
                }`}
              >
                <div className="px-4 py-3 flex flex-col gap-2.5">
                  <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 tracking-wider uppercase">
                    <span>{language === "en" ? "App Settings & Controls" : "অ্যাপ সেটিংস ও নিয়ন্ত্রণ"}</span>
                    <button 
                      onClick={() => { setShowSettings(false); playHapticTap(); }} 
                      className="text-blue-500 font-bold hover:underline normal-case"
                    >
                      {language === "en" ? "Close" : "বন্ধ করুন"}
                    </button>
                  </div>
                  
                  {/* Widget layout / Clean Settings Row */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                    
                    {/* Theme Controller widget */}
                    <button
                      onClick={() => {
                        const nextTheme = theme === "dark" ? "light" : "dark";
                        setTheme(nextTheme);
                        localStorage.setItem("abbu_theme", nextTheme);
                        playHapticTap();
                      }}
                      className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all duration-300 ${
                        theme === "dark"
                          ? "bg-[#1f1f23] border-slate-800 text-white"
                          : "bg-white border-slate-200 text-slate-850 shadow-sm"
                      }`}
                    >
                      {theme === "light" ? (
                        <Sun size={20} className="text-amber-500 fill-amber-500/20 mb-1.5" />
                      ) : (
                        <Moon size={20} className="text-indigo-400 fill-indigo-400/20 mb-1.5" />
                      )}
                      <span className="text-[10px] font-extrabold">
                        {theme === "light" 
                          ? (language === "en" ? "Light Theme" : "লাইট থিম") 
                          : (language === "en" ? "Dark Theme" : "ডার্ক থিম")}
                      </span>
                    </button>

                    {/* Text Size Controller widget */}
                    <button
                      onClick={() => {
                        const nextSize = textSize === "normal" ? "large" : "normal";
                        setTextSize(nextSize);
                        localStorage.setItem("abbu_text_size", nextSize);
                        playHapticTap();
                      }}
                      className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all duration-300 ${
                        textSize === "large"
                          ? theme === "light"
                            ? "bg-blue-50 border-blue-200 text-blue-600 shadow-sm"
                            : "bg-blue-950/40 border-blue-800/40 text-blue-400"
                          : theme === "light"
                            ? "bg-white border-slate-200 text-slate-600"
                            : "bg-[#1f1f23] border-slate-800 text-slate-400"
                      }`}
                    >
                      <Type size={20} className={`mb-1.5 ${textSize === "large" ? "scale-110 text-blue-500" : ""}`} />
                      <span className="text-[10px] font-extrabold">
                        {textSize === "large" 
                          ? (language === "en" ? "Large Text" : "বড় লেখা") 
                          : (language === "en" ? "Normal Text" : "স্বাভাবিক লেখা")}
                      </span>
                    </button>

                    {/* Voice Feedback Controller widget */}
                    <button
                      onClick={() => {
                        const nextVal = !speechEnabled;
                        setSpeechEnabled(nextVal);
                        if (!nextVal) handleStopSpeech();
                        playHapticTap();
                      }}
                      className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all duration-300 ${
                        speechEnabled
                          ? theme === "light"
                            ? "bg-emerald-50 border-emerald-200 text-emerald-600 shadow-sm"
                            : "bg-emerald-950/40 border-emerald-800/40 text-emerald-400"
                          : theme === "light"
                            ? "bg-white border-slate-200 text-slate-400"
                            : "bg-[#1f1f23] border-slate-800 text-slate-500"
                      }`}
                    >
                      {speechEnabled ? (
                        <Volume2 size={20} className="text-emerald-500 mb-1.5" />
                      ) : (
                        <VolumeX size={20} className="text-slate-500 mb-1.5" />
                      )}
                      <span className="text-[10px] font-extrabold">
                        {speechEnabled 
                          ? (language === "en" ? "Voice On" : "ভয়েস চালু") 
                          : (language === "en" ? "Voice Off" : "ভয়েস বন্ধ")}
                      </span>
                    </button>

                    {/* Language Switcher widget */}
                    <button
                      onClick={() => {
                        const nextLang = language === "bn" ? "en" : "bn";
                        setLanguage(nextLang);
                        playHapticTap();
                      }}
                      className={`flex flex-col items-center justify-center p-3 rounded-2xl border transition-all duration-300 ${
                        theme === "dark"
                          ? "bg-[#1f1f23] border-slate-800 text-sky-400"
                          : "bg-white border-slate-200 text-slate-850 shadow-sm"
                      }`}
                    >
                      <Globe size={20} className="text-sky-500 mb-1.5 animate-[spin_40s_linear_infinite]" />
                      <span className="text-[10px] font-extrabold">
                        {language === "bn" ? "English (EN)" : "বাংলা (BN)"}
                      </span>
                    </button>

                  </div>

                  {/* Global Volume Slider Widget */}
                  <div className={`p-3.5 rounded-2xl border transition-all duration-300 mt-1 ${
                    theme === "light" 
                      ? "bg-white border-slate-200 text-slate-800 shadow-sm" 
                      : "bg-[#1f1f23] border-slate-800 text-white"
                  }`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 mb-2.5">
                      <div className="flex items-center gap-2">
                        <div className={`p-1.5 rounded-lg shrink-0 ${
                          theme === "light" ? "bg-indigo-50 text-indigo-600" : "bg-indigo-500/10 text-indigo-400"
                        }`}>
                          {globalVolume === 0 ? (
                            <VolumeX size={16} />
                          ) : globalVolume < 0.4 ? (
                            <Volume1 size={16} />
                          ) : (
                            <Volume2 size={16} />
                          )}
                        </div>
                        <div>
                          <p className={`text-[11px] font-extrabold leading-tight ${
                            theme === "light" ? "text-slate-800" : "text-white"
                          }`}>
                            {language === "en" ? "Chime & Voice Volume" : "ঘণ্টা ও ভয়েসের সাউন্ড"}
                          </p>
                          <p className={`text-[9px] font-medium leading-none mt-0.5 ${
                            theme === "light" ? "text-slate-500" : "text-slate-400"
                          }`}>
                            {language === "en" ? "Controls TTS & Alert alert sounds" : "ভয়েস রিডার এবং এলার্ট ঘণ্টার সাউন্ড নিয়ন্ত্রণ"}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between sm:justify-end gap-2.5">
                        <span className={`font-mono text-[10px] font-bold px-1.5 py-0.5 rounded ${
                          theme === "light" 
                            ? "bg-slate-100 text-slate-700 border border-slate-200" 
                            : "bg-slate-800 text-slate-300 border border-slate-700/40"
                        }`}>
                          {Math.round(globalVolume * 100)}%
                        </span>
                        
                        {/* Test Button */}
                        <button
                          onClick={() => {
                            playGentleChime(globalVolume);
                            playHapticTap();
                          }}
                          className={`px-2 py-0.5 text-[9px] font-extrabold rounded-full border transition-all ${
                            theme === "light"
                              ? "bg-slate-50 hover:bg-slate-100 text-slate-700 border-slate-200"
                              : "bg-slate-800 hover:bg-slate-700 text-slate-200 border-slate-700"
                          }`}
                        >
                          {language === "en" ? "Test Chime" : "পরীক্ষা করুন"}
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center gap-2.5">
                      <VolumeX size={13} className={theme === "light" ? "text-slate-400" : "text-slate-500"} />
                      <input
                        type="range"
                        min="0"
                        max="1"
                        step="0.05"
                        value={globalVolume}
                        onChange={(e) => {
                          const newVol = parseFloat(e.target.value);
                          setGlobalVolume(newVol);
                        }}
                        className={`w-full accent-indigo-500 h-1 rounded-lg appearance-none cursor-pointer ${
                          theme === "light" ? "bg-slate-200" : "bg-slate-700"
                        }`}
                        style={{ outline: "none" }}
                      />
                      <Volume2 size={13} className={theme === "light" ? "text-slate-400" : "text-slate-500"} />
                    </div>
                  </div>

                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>
        )}

        {/* Scrollable View Area */}
        <main className={`flex-1 ${messages.length === 0 ? "p-4" : "p-0"} flex flex-col justify-between relative transition-colors duration-300 ${
          messages.length === 0 ? "overflow-y-auto" : "overflow-hidden"
        } ${
          theme === "light" ? "bg-[#faf9f6] text-slate-900" : "bg-[#070708] text-slate-200"
        }`}>
          
          {/* Active Emergency Overlay Card when alarm is playing */}
          <AnimatePresence>
            {alarmPlaying && (
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ type: "spring", duration: 0.5 }}
                className={`w-full max-w-sm mx-auto p-4 border rounded-2xl mb-4 text-left relative z-30 backdrop-blur-md transition-all duration-300 ${
                  theme === "light"
                    ? "bg-red-50/95 border-red-200 shadow-[0_10px_25px_rgba(220,38,38,0.08)] text-slate-900"
                    : "bg-red-950/90 border-red-500/50 shadow-[0_10px_30px_rgba(239,68,68,0.35)] text-slate-100"
                }`}
                id="active-emergency-panel"
              >
                <div className={`flex items-center justify-between mb-3 pb-2 border-b ${
                  theme === "light" ? "border-red-200/60" : "border-red-500/20"
                }`}>
                  <div className="flex items-center gap-2">
                    <span className="flex h-3 w-3 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                    </span>
                    <span className={`text-xs font-black uppercase tracking-wider ${
                      theme === "light" ? "text-red-700" : "text-red-200"
                    }`}>জরুরী সহায়তা সক্রিয় (SOS Active)</span>
                  </div>
                  <button
                    onClick={stopEmergencyAlarm}
                    className="px-3 py-1 rounded-full bg-red-600 hover:bg-red-700 text-white text-[10px] font-black transition-all shadow-md active:scale-95"
                  >
                    এলার্ম বন্ধ করুন
                  </button>
                </div>

                <div className="text-center py-2">
                  <p className={`text-xs font-bold ${
                    theme === "light" ? "text-red-800" : "text-red-200"
                  }`}>
                    সাইরেন বাজছে! পরিবারের সদস্যদের সাথে এখনই যোগাযোগ করুন।
                  </p>
                </div>

                <div className="mt-2 space-y-1.5">
                  <div className={`flex justify-between items-center text-[9px] font-bold ${
                    theme === "light" ? "text-red-600" : "text-red-300"
                  }`}>
                    <span>জরুরী যোগাযোগ তালিকা:</span>
                    <span className="text-red-500 animate-pulse">দ্রুত কল করুন!</span>
                  </div>
                  
                  <div className="grid grid-cols-1 gap-1.5 max-h-[160px] overflow-y-auto pr-0.5 scrollbar-thin">
                    {EMERGENCY_CONTACTS.map((contact) => (
                      <a
                        key={contact.id}
                        href={`tel:${contact.phone}`}
                        onClick={() => {
                          playHapticTap();
                          speakResponse(`${contact.name}কে কল করা হচ্ছে।`);
                        }}
                        className={`flex items-center justify-between p-2.5 rounded-xl border transition-all duration-200 group ${
                          theme === "light"
                            ? "bg-white border-red-100 hover:bg-red-50 hover:border-red-200"
                            : "bg-black/40 border-red-500/20 hover:bg-red-500/20 hover:border-red-500/40"
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <div className={`p-1.5 rounded-lg transition-all ${
                            theme === "light"
                              ? "bg-red-50 text-red-500 group-hover:bg-red-100"
                              : "bg-red-500/20 text-red-400 group-hover:bg-red-500/30 group-hover:text-red-200"
                          }`}>
                            <Phone size={12} className="animate-pulse" />
                          </div>
                          <div>
                            <h5 className={`text-[11px] font-extrabold leading-none transition-colors ${
                              theme === "light" ? "text-slate-900 group-hover:text-red-700" : "text-slate-100 group-hover:text-white"
                            }`}>
                              {contact.name}
                            </h5>
                            <p className={`text-[8px] mt-0.5 ${
                              theme === "light" ? "text-slate-500" : "text-red-300/80"
                            }`}>
                              {contact.relation}
                            </p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-1.5 pr-1">
                          <span className={`text-[9px] font-mono font-bold transition-all ${
                            theme === "light" ? "text-slate-700 group-hover:text-red-600" : "text-slate-300 group-hover:text-red-400"
                          }`}>
                            {contact.displayPhone}
                          </span>
                          <span className={`text-[8px] border px-2 py-0.5 rounded-full font-bold transition-all duration-200 ${
                            theme === "light"
                              ? "bg-red-600 text-white border-red-500 hover:bg-red-700 shadow-sm"
                              : "bg-red-600 text-white border-red-500/30 group-hover:bg-red-700"
                          }`}>
                            কল করুন
                          </span>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {messages.length === 0 ? (
            /* Welcome / Initial Screen inside the Phone */
            <motion.div 
              key={activeTab}
              initial="hidden"
              animate="visible"
              variants={{
                hidden: { opacity: 0 },
                visible: {
                  opacity: 1,
                  transition: {
                    staggerChildren: 0.08,
                  }
                }
              }}
              className="flex-1 flex flex-col justify-center items-center py-4 w-full"
            >
              
              {activeTab === "home" && (
                <>
                  {/* Weather, Time & Date Card directly above greeting */}
                  <motion.div
                    variants={{
                      hidden: { opacity: 0, y: -15 },
                      visible: { 
                        opacity: 1, 
                        y: 0,
                        transition: { type: "spring", stiffness: 75, damping: 15 }
                      }
                    }}
                    className={`w-full max-w-sm p-4 rounded-2xl border mb-5 text-center transition-all duration-300 ${
                      theme === "light"
                        ? "bg-white border-slate-200/80 shadow-[0_4px_18px_rgba(0,0,0,0.04)]"
                        : "bg-slate-900/40 border-slate-800/60 shadow-[0_4px_25px_rgba(0,0,0,0.25)]"
                    }`}
                  >
                    {/* Time & Weekday */}
                    <div className="flex flex-col items-center">
                      <span className={`text-2xl font-black font-mono tracking-wide leading-none ${
                        theme === "light" ? "text-slate-900" : "text-amber-400"
                      }`}>
                        {getBengaliTime(currentDate)}
                      </span>
                      <span className={`text-xs font-black uppercase tracking-wider mt-1.5 ${
                        theme === "light" ? "text-slate-500" : "text-slate-400"
                      }`}>
                        {getBengaliDateAndHijri(currentDate).weekdayFormatted}
                      </span>
                    </div>

                    {/* Divider line */}
                    <div className={`h-[1px] w-full my-3 ${
                      theme === "light" ? "bg-slate-100" : "bg-slate-800/50"
                    }`} />

                    {/* Weather Block */}
                    <div className="flex items-center justify-center gap-3 mb-3">
                      <div className={`p-2 rounded-xl flex items-center justify-center ${
                        theme === "light" ? "bg-blue-50 text-blue-600" : "bg-blue-500/10 text-blue-400"
                      }`}>
                        {weatherLoading ? (
                          <div className="h-4 w-4 rounded-full border-2 border-blue-500 border-t-transparent animate-spin"></div>
                        ) : weatherError || !weather ? (
                          <Cloud size={16} />
                        ) : (
                          <>
                            {weather.icon === "sun" && <Sun size={18} className="text-amber-500 animate-[spin_24s_linear_infinite]" />}
                            {weather.icon === "cloud-sun" && <CloudSun size={18} className="text-amber-400 animate-pulse" />}
                            {weather.icon === "cloud" && <Cloud size={18} className="text-slate-400" />}
                            {weather.icon === "rain" && <CloudRain size={18} className="text-blue-500 animate-bounce" />}
                            {weather.icon === "snow" && <CloudSnow size={18} className="text-sky-400" />}
                            {weather.icon === "lightning" && <CloudLightning size={18} className="text-yellow-500 animate-pulse" />}
                          </>
                        )}
                      </div>

                      <div className="text-left">
                        {weatherLoading ? (
                          <span className="text-xs text-slate-400 animate-pulse font-bold">আবহাওয়া লোড হচ্ছে...</span>
                        ) : weatherError || !weather ? (
                          <span className="text-xs text-red-400 font-bold">আবহাওয়া তথ্য পাওয়া যায়নি</span>
                        ) : (
                          <button 
                            onClick={() => {
                              playHapticTap();
                              speakResponse(`আজ ${locationName}র আবহাওয়া ${weather.condition}। তাপমাত্রা ${weather.temp} ডিগ্রী সেলসিয়াস, আর্দ্রতা ${weather.humidity} শতাংশ।`);
                            }}
                            className="flex flex-col text-left group hover:opacity-85 transition-all"
                          >
                            <div className="flex items-center gap-1.5">
                              <span className={`text-sm font-black tracking-tight leading-none ${
                                theme === "light" ? "text-slate-900" : "text-slate-100"
                              }`}>
                                {convertToBengaliDigits(weather.temp)}°C
                              </span>
                              <span className={`text-[9px] font-extrabold px-1.5 py-0.5 rounded ${
                                theme === "light" ? "bg-slate-100 text-slate-700 border border-slate-200" : "bg-slate-800 text-slate-300 border border-slate-700/40"
                              }`}>
                                {locationName}
                              </span>
                            </div>
                            <span className={`text-[10px] font-bold leading-none mt-1 group-hover:text-blue-500 transition-colors ${
                              theme === "light" ? "text-slate-500" : "text-slate-400"
                            }`}>
                              {weather.condition} • {convertToBengaliDigits(weather.humidity)}% আর্দ্রতা
                            </span>
                          </button>
                        )}
                      </div>
                    </div>

                    {/* Gregorian and Hijri Row */}
                    <div className={`pt-2 border-t flex flex-col gap-1.5 text-xs font-bold text-left ${
                      theme === "light" ? "border-slate-100 text-slate-600" : "border-slate-800/50 text-slate-400"
                    }`}>
                      <div className="flex items-center gap-1.5">
                        <Calendar size={12} className="text-blue-500 shrink-0" />
                        <span>{language === "en" ? "English Date: " : "ইংরেজি: "}{getBengaliDateAndHijri(currentDate, language).gregFormatted}</span>
                      </div>
                      {(dynamicHijri || getBengaliDateAndHijri(currentDate, language).hijriFormatted) && (
                        <div className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                          <Compass size={12} className="animate-pulse shrink-0" />
                          <span>{language === "en" ? "Hijri: " : "হিজরি: "}{dynamicHijri || getBengaliDateAndHijri(currentDate, language).hijriFormatted}</span>
                        </div>
                      )}
                    </div>
                  </motion.div>

                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, y: -15 },
                      visible: { 
                        opacity: 1, 
                        y: 0,
                        transition: { type: "spring", stiffness: 75, damping: 15 }
                      }
                    }}
                    className="text-center mb-6"
                  >
                    <h2 className={`text-xl sm:text-2xl font-black tracking-tight leading-snug ${
                      theme === "light" ? "text-slate-950" : "text-white"
                    }`}>
                      {language === "en" ? "Assalamu Alaikum, Abbu!" : "আসসালামু আলাইকুম, আব্বা!"} <br />
                      <span className={`font-semibold text-sm block mt-1.5 ${
                        theme === "light" ? "text-slate-600" : "text-slate-400"
                      }`}>
                        {greeting}! {language === "en" ? "I am Yousuf, your personal AI assistant." : "আমি ইউসুফ, আপনার পার্সোনাল এআই অ্যাসিস্ট্যান্ট।"}
                      </span>
                    </h2>
                  </motion.div>


                </>
              )}

              {activeTab === "prayer" && (
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { 
                      opacity: 1, 
                      y: 0,
                      transition: { type: "spring", stiffness: 75, damping: 14 }
                    }
                  }}
                  className="w-full max-w-sm p-3 bg-slate-900/40 border border-slate-800/60 rounded-2xl mb-4 text-left"
                >
                  <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-800/40">
                    <div className="flex items-center gap-1.5">
                      <Compass size={13} className="text-indigo-400 animate-[spin_12s_linear_infinite]" />
                      <span className="text-[11px] font-bold text-slate-300">আজকের সালাতের সময়সূচী</span>
                    </div>
                    <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[9px] font-semibold">
                      <Clock size={9} />
                      <span>পরবর্তী: {nextPrayer.name} ({nextPrayer.time})</span>
                    </div>
                  </div>

                  {/* Visual Progress Bar to next prayer */}
                  <div className="mb-3.5 px-0.5">
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-300 mb-1 leading-none">
                      <span className="flex items-center gap-1">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                        {prayerProgress.currentPrayerName} ওয়াক্ত চলছে
                      </span>
                      <span className="text-indigo-300">
                        {prayerProgress.nextPrayerName}-এ বাকি {getRemainingTimeString(prayerProgress.hoursLeft, prayerProgress.minsLeft)}
                      </span>
                    </div>
                    <div className="w-full bg-slate-950/60 border border-slate-800/40 h-2.5 rounded-full overflow-hidden p-[2px] relative shadow-[inset_0_1px_3px_rgba(0,0,0,0.4)]">
                      <motion.div
                        className="h-full bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 rounded-full shadow-[0_0_8px_rgba(99,102,241,0.5)]"
                        initial={{ width: 0 }}
                        animate={{ width: `${prayerProgress.percent}%` }}
                        transition={{ duration: 1.2, ease: "easeOut" }}
                      />
                    </div>
                    <div className="flex justify-between text-[9px] text-slate-500 font-medium mt-1 leading-none">
                      <span>{convertToBengaliDigits(prayerProgress.percent)}% সময় অতিক্রান্ত</span>
                      <span>পরবর্তী ওয়াক্ত: {prayerProgress.nextPrayerName}</span>
                    </div>
                  </div>

                  {/* Horizontal row of prayers */}
                  <div className="grid grid-cols-5 gap-1 text-center">
                    {prayers.map((p) => {
                      const isNext = p.id === nextPrayer.id;
                      return (
                        <div
                          key={p.id}
                          className={`py-1 rounded-xl border transition-all duration-300 ${
                            isNext
                              ? "bg-indigo-500/10 border-indigo-500/30 shadow-[0_0_10px_rgba(99,102,241,0.15)]"
                              : "bg-slate-950/20 border-transparent"
                          }`}
                        >
                          <p className={`text-[10px] font-bold ${isNext ? "text-indigo-400" : "text-slate-400"}`}>
                            {p.name}
                          </p>
                          <p className={`text-[9px] font-mono mt-0.5 ${isNext ? "text-blue-300 font-semibold" : "text-slate-500"}`}>
                            {p.time.replace(" AM", "").replace(" PM", "")}
                          </p>
                          {isNext && (
                            <div className="flex justify-center mt-1">
                              <span className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse"></span>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                  {/* Gentle 10-minute Namaz prep alert toggle and test button */}
                  <div className="mt-2.5 pt-2 border-t border-slate-800/40 flex items-center justify-between gap-2">
                    <button 
                      onClick={() => {
                        const nextVal = !prayerAlertsEnabled;
                        setPrayerAlertsEnabled(nextVal);
                        localStorage.setItem("prayer_alerts_enabled", String(nextVal));
                      }}
                      className="flex items-center gap-1.5 text-[10px] font-bold text-slate-400 hover:text-indigo-400 transition-colors duration-200"
                      title={prayerAlertsEnabled ? "১০ মিনিট পূর্বের এলার্ট বন্ধ করুন" : "১০ মিনিট পূর্বের এলার্ট চালু করুন"}
                    >
                      <span className={`h-2 w-2 rounded-full shrink-0 ${prayerAlertsEnabled ? "bg-emerald-500 shadow-[0_0_6px_rgba(16,185,129,0.5)] animate-pulse" : "bg-slate-600"}`}></span>
                      <span className="truncate">১০-মিঃ সালাত এলার্ট: {prayerAlertsEnabled ? "সক্রিয়" : "বন্ধ"}</span>
                    </button>

                    <button
                      onClick={() => {
                        const testP = nextPrayer || prayers[0];
                        setAlertPrayer({
                          ...testP,
                          name: testP.name,
                        });
                        playGentleChime(globalVolume);
                        setTimeout(() => {
                          speakResponse(`আব্বা, এটি একটি টেস্ট এলার্ট। সালাতের দশ মিনিট আগে ঠিক এভাবেই আপনাকে জানিয়ে দেওয়া হবে।`);
                        }, 800);
                      }}
                      className="shrink-0 px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[9px] font-bold hover:bg-indigo-500/20 transition-all duration-200"
                      title="এলার্টটি পরীক্ষা করুন"
                    >
                      টেস্ট এলার্ট
                    </button>
                  </div>
                </motion.div>
              )}


              
              {/* Emergency Assistance Widget */}
              {activeTab === "others" && (
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { 
                      opacity: 1, 
                      y: 0,
                      transition: { type: "spring", stiffness: 75, damping: 14 }
                    }
                  }}
                  className={`w-full max-w-sm p-3 border rounded-2xl mb-4 text-left relative overflow-hidden transition-all duration-300 ${
                    alarmPlaying 
                      ? "bg-red-950/20 border-red-500/60 shadow-[0_0_20px_rgba(239,68,68,0.3)] animate-pulse-border" 
                      : "bg-slate-900/40 border-slate-800/60"
                  }`}
                  id="emergency-widget"
                >
                {/* Header block */}
                <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-800/40">
                  <div className="flex items-center gap-1.5">
                    <AlertOctagon size={14} className={`${alarmPlaying ? "text-red-500 animate-spin" : "text-red-400 animate-pulse"}`} />
                    <span className="text-[11px] font-bold text-slate-300">জরুরী সহায়তা (Emergency Assistance)</span>
                  </div>
                  {alarmPlaying && (
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                    </span>
                  )}
                </div>

                <div className="flex flex-col items-center py-2 text-center">
                  {/* Large Prominent SOS Action Button */}
                  <div className="relative my-1">
                    {/* Ring waves */}
                    {alarmPlaying && (
                      <>
                        <div className="absolute inset-[-12px] bg-red-500/10 rounded-full animate-ping pointer-events-none" />
                        <div className="absolute inset-[-6px] bg-red-500/20 rounded-full animate-pulse pointer-events-none" />
                      </>
                    )}
                    <button
                      onClick={alarmPlaying ? stopEmergencyAlarm : startEmergencyAlarm}
                      className={`w-24 h-24 rounded-full flex flex-col items-center justify-center border-4 shadow-xl transition-all duration-300 relative z-10 active:scale-95 ${
                        alarmPlaying 
                          ? "bg-red-600 hover:bg-red-700 border-red-400 text-white font-black" 
                          : "bg-gradient-to-br from-red-500 to-orange-600 hover:from-red-600 hover:to-orange-700 border-red-400/30 text-white shadow-[0_5px_15px_rgba(239,68,68,0.3)]"
                      }`}
                      id="emergency-sos-btn"
                    >
                      <Bell size={24} className={`mb-1 ${alarmPlaying ? "animate-bounce" : "animate-pulse"}`} />
                      <span className="text-xs font-black tracking-tight leading-none">
                        {alarmPlaying ? "এলার্ম বন্ধ" : "জরুরী সাহায্য"}
                      </span>
                      <span className="text-[8px] font-bold tracking-tight opacity-90 mt-0.5">
                        {alarmPlaying ? "STOP ALARM" : "SOS PRESS"}
                      </span>
                    </button>
                  </div>

                  <p className="text-[10px] text-slate-400 mt-2 font-medium max-w-[280px]">
                    {alarmPlaying 
                      ? "সাইরেন বাজছে! পরিবারের সদস্যরা আওয়াজ শুনতে পাবেন।" 
                      : "সাহায্যের জন্য উপরের লাল বোতামে চাপুন। এটি সাইরেন বাজাবে এবং যোগাযোগের তালিকা দেখাবে।"}
                  </p>
                  
                  {/* Manual Contacts Toggle Button */}
                  {!alarmPlaying && (
                    <button
                      onClick={() => {
                        setEmergencyContactsExpanded(!emergencyContactsExpanded);
                        playHapticTap();
                      }}
                      className="mt-2 text-[9px] text-slate-400 font-bold hover:text-white underline transition-all"
                    >
                      {emergencyContactsExpanded ? "যোগাযোগের তালিকা লুকান" : "সরাসরি যোগাযোগের তালিকা দেখুন"}
                    </button>
                  )}
                </div>

                {/* Emergency Contact List (Shows always during alarm, or when toggled) */}
                <AnimatePresence>
                  {emergencyContactsExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      className="mt-2 pt-2 border-t border-slate-800/40 space-y-1.5"
                    >
                      <div className="flex justify-between items-center pb-1 text-[9px] font-bold text-slate-400">
                        <span>যোগাযোগ করুন (Tap to Call):</span>
                        {alarmPlaying && (
                          <span className="text-red-400 animate-pulse">দ্রুত যোগাযোগ করুন!</span>
                        )}
                      </div>
                      
                      <div className="grid grid-cols-1 gap-1.5 max-h-[180px] overflow-y-auto pr-0.5 scrollbar-thin">
                        {EMERGENCY_CONTACTS.map((contact) => (
                          <a
                            key={contact.id}
                            href={`tel:${contact.phone}`}
                            onClick={() => {
                              playHapticTap();
                              speakResponse(`${contact.name}কে কল করা হচ্ছে।`);
                            }}
                            className="flex items-center justify-between p-2 rounded-xl bg-slate-950/40 border border-slate-800/40 hover:bg-red-500/10 hover:border-red-500/30 transition-all duration-200 group"
                          >
                            <div className="flex items-center gap-2">
                              <div className="p-1.5 rounded-lg bg-red-500/10 text-red-400 group-hover:bg-red-500/20 group-hover:text-red-300 transition-all">
                                <Phone size={12} className="animate-pulse" />
                              </div>
                              <div>
                                <h5 className="text-[10px] font-bold text-slate-200 group-hover:text-white leading-none">
                                  {contact.name}
                                </h5>
                                <p className="text-[8px] text-slate-500 mt-0.5">
                                  {contact.relation}
                                </p>
                              </div>
                            </div>
                            
                            <div className="flex items-center gap-1.5 pr-1">
                              <span className="text-[9px] font-mono font-bold text-slate-300 group-hover:text-red-400 transition-all">
                                {contact.displayPhone}
                              </span>
                              <span className="text-[8px] bg-red-500/15 text-red-400 border border-red-500/25 px-1.5 py-0.5 rounded-full font-bold group-hover:bg-red-500 group-hover:text-slate-950 transition-all duration-200">
                                কল করুন
                              </span>
                            </div>
                          </a>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
              )}

              {/* Beautiful Daily Medication Tracking Widget */}
              {activeTab === "meds" && (
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { 
                      opacity: 1, 
                      y: 0,
                      transition: { type: "spring", stiffness: 75, damping: 14 }
                    }
                  }}
                  className="w-full max-w-sm p-3 bg-slate-900/40 border border-slate-800/60 rounded-2xl mb-4 text-left relative"
                  id="medication-widget"
                >
                <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-800/40">
                  <div className="flex items-center gap-1.5">
                    <Pill size={13} className="text-pink-400 animate-pulse animate-duration-1000" />
                    <span className="text-[11px] font-bold text-slate-300">ওষুধের সময়সূচী (Med Tracker)</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {/* Speak status button */}
                    <button
                      onClick={speakMedicineStatus}
                      className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-pink-500/10 text-pink-400 border border-pink-500/20 text-[9px] font-semibold hover:bg-pink-500/20 transition-all duration-200"
                      title="ওষুধের অবস্থা শুনুন"
                      id="med-speak-status"
                    >
                      <Volume2 size={9} />
                      <span>শুনুন</span>
                    </button>
                    {/* Reset Button */}
                    <button
                      onClick={resetMedicines}
                      className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-[9px] font-semibold hover:bg-slate-700 hover:text-white transition-all duration-200"
                      title="সবগুলো ওষুধ নতুন দিনের জন্য রিসেট করুন"
                      id="med-reset"
                    >
                      <RotateCcw size={9} />
                      <span>রিসেট</span>
                    </button>
                  </div>
                </div>

                {/* Progress bar / Stats */}
                <div className="mb-3">
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 mb-1 leading-none">
                    <span>
                      আজকের ওষুধ: {convertToBengaliDigits(medicines.filter(m => m.taken).length)}/{convertToBengaliDigits(medicines.length)} নেওয়া হয়েছে
                    </span>
                    <span className="text-pink-400">
                      {medicines.length > 0 && medicines.every(m => m.taken) ? "সব শেষ! মাশাআল্লাহ্‌" : ""}
                    </span>
                  </div>
                  <div className="w-full bg-slate-950/60 border border-slate-800/40 h-1.5 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full bg-gradient-to-r from-pink-500 to-rose-500 rounded-full shadow-[0_0_6px_rgba(244,63,94,0.4)]"
                      initial={{ width: 0 }}
                      animate={{ width: `${medicines.length > 0 ? (medicines.filter(m => m.taken).length / medicines.length) * 100 : 0}%` }}
                      transition={{ duration: 0.8, ease: "easeOut" }}
                    />
                  </div>
                </div>

                {/* Checklist */}
                {medicines.length === 0 ? (
                  <div className="py-4 text-center border border-dashed border-slate-800/40 rounded-xl bg-slate-950/20">
                    <p className="text-[10px] text-slate-500">কোনো ওষুধের তালিকা নেই। নিচের বোতামে চেপে ওষুধ যোগ করুন।</p>
                  </div>
                ) : (
                  <div className="space-y-1.5 max-h-[160px] overflow-y-auto pr-0.5 scrollbar-thin">
                    <AnimatePresence initial={false}>
                      {medicines.map((med) => (
                        <motion.div
                          key={med.id}
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          className={`flex items-center justify-between p-2 rounded-xl border transition-all duration-200 group ${
                            med.taken 
                              ? "bg-emerald-500/5 border-emerald-500/20 text-slate-400 opacity-70" 
                              : "bg-slate-950/30 border-slate-800/40 hover:bg-slate-950/50"
                          }`}
                        >
                          <div className="flex items-start gap-2.5 flex-1 min-w-0">
                            {/* Accessible Large Checkbox */}
                            <button
                              onClick={() => toggleMedicineTaken(med.id)}
                              className={`w-5 h-5 rounded-md border shrink-0 flex items-center justify-center transition-all duration-200 ${
                                med.taken 
                                  ? "bg-emerald-500 border-emerald-400 text-slate-950" 
                                  : "bg-slate-950 border-slate-700 hover:border-slate-500"
                              }`}
                              title={med.taken ? "বাতিলে ক্লিক করুন" : "গ্রহণ করেছেন চিহ্নিত করুন"}
                            >
                              {med.taken && (
                                <motion.span
                                  initial={{ scale: 0 }}
                                  animate={{ scale: 1 }}
                                  className="font-bold text-[10px]"
                                >
                                  ✓
                                </motion.span>
                              )}
                            </button>

                            <div className="flex-1 min-w-0" onClick={() => toggleMedicineTaken(med.id)}>
                              <p className={`text-[11px] font-bold leading-tight truncate cursor-pointer ${med.taken ? "line-through text-slate-500" : "text-slate-200"}`}>
                                {med.name}
                              </p>
                              <div className="flex items-center gap-2 mt-0.5 text-[9px] text-slate-400 leading-none">
                                <span className="flex items-center gap-0.5 text-indigo-400 font-medium">
                                  <Clock size={8} /> {med.time}
                                </span>
                                <span className="text-slate-600">•</span>
                                <span className="text-slate-500 font-mono">{med.dosage}</span>
                              </div>
                            </div>
                          </div>

                          <button
                            onClick={() => handleDeleteMedicine(med.id)}
                            className="p-1 rounded-md text-slate-600 hover:text-red-400 hover:bg-red-500/10 transition-colors shrink-0 opacity-100 sm:opacity-0 group-hover:opacity-100"
                            title="মুছে ফেলুন"
                          >
                            <Trash2 size={10} />
                          </button>
                        </motion.div>
                      ))}
                    </AnimatePresence>
                  </div>
                )}

                {/* Add Custom Medicine Button & Inline Form */}
                <div className="mt-2.5 pt-2 border-t border-slate-800/40">
                  {!showAddMedForm ? (
                    <button
                      onClick={() => {
                        setShowAddMedForm(true);
                        playHapticTap();
                      }}
                      className="w-full py-1 rounded-lg border border-dashed border-slate-800 hover:border-pink-500/30 hover:bg-pink-500/5 text-[10px] font-bold text-slate-400 hover:text-pink-400 transition-all duration-200 flex items-center justify-center gap-1"
                      id="med-add-btn"
                    >
                      <Plus size={11} />
                      <span>নতুন ওষুধ যোগ করুন (Add Medicine)</span>
                    </button>
                  ) : (
                    <motion.form
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      onSubmit={handleAddMedicine}
                      className="bg-slate-950/40 border border-slate-800/40 rounded-xl p-2.5 space-y-2 text-[10px]"
                    >
                      <div className="flex justify-between items-center pb-1 border-b border-slate-800/25">
                        <span className="font-bold text-slate-300">নতুন ওষুধ যোগ করুন</span>
                        <button
                          type="button"
                          onClick={() => {
                            setShowAddMedForm(false);
                            playHapticTap();
                          }}
                          className="text-slate-500 hover:text-slate-300 text-[9px]"
                        >
                          বাতিল
                        </button>
                      </div>

                      <div className="space-y-1.5">
                        <div>
                          <label className="block text-slate-500 font-bold mb-0.5">ওষুধের নাম:</label>
                          <input
                            type="text"
                            required
                            placeholder="যেমন: গ্যাস্ট্রিকের ওষুধ"
                            value={newMedName}
                            onChange={(e) => setNewMedName(e.target.value)}
                            className="w-full px-2 py-1 rounded-md bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-pink-500 text-[10px]"
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-1.5">
                          <div>
                            <label className="block text-slate-500 font-bold mb-0.5">খাওয়ার সময়:</label>
                            <input
                              type="text"
                              placeholder="যেমন: সকালে নাস্তার পর"
                              value={newMedTime}
                              onChange={(e) => setNewMedTime(e.target.value)}
                              className="w-full px-2 py-1 rounded-md bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-pink-500 text-[10px]"
                            />
                          </div>
                          <div>
                            <label className="block text-slate-500 font-bold mb-0.5">পরিমাণ:</label>
                            <input
                              type="text"
                              placeholder="যেমন: ১টি ট্যাবলেট"
                              value={newMedDosage}
                              onChange={(e) => setNewMedDosage(e.target.value)}
                              className="w-full px-2 py-1 rounded-md bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-pink-500 text-[10px]"
                            />
                          </div>
                        </div>
                        <div>
                          <label className="block text-slate-500 font-bold mb-0.5">রিমাইন্ডার এলার্ট সময় (Alarm Time):</label>
                          <input
                            type="time"
                            required
                            value={newMedScheduledTime}
                            onChange={(e) => setNewMedScheduledTime(e.target.value)}
                            className="w-full px-2 py-1 rounded-md bg-slate-950 border border-slate-800 text-slate-200 focus:outline-none focus:border-pink-500 text-[10px]"
                          />
                        </div>
                      </div>

                      <div className="flex gap-1.5 pt-1">
                        <button
                          type="submit"
                          className="flex-1 py-1 rounded-md bg-pink-500 text-white font-bold text-[10px] hover:bg-pink-600 transition-colors shadow-md shadow-pink-500/10"
                        >
                          সংরক্ষণ করুন (Add)
                        </button>
                      </div>
                    </motion.form>
                  )}
                </div>
              </motion.div>
              )}
              
              {/* Beautiful Daily Dua Widget */}
              {activeTab === "prayer" && (
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { 
                      opacity: 1, 
                      y: 0,
                      transition: { type: "spring", stiffness: 75, damping: 14 }
                    }
                  }}
                  className="w-full max-w-sm p-3 bg-slate-900/40 border border-slate-800/60 rounded-2xl mb-4 text-left relative"
                >
                  <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-800/40">
                    <div className="flex items-center gap-1.5">
                      <Moon size={13} className="text-amber-400 animate-pulse" />
                      <span className="text-[11px] font-bold text-slate-300">আজকের বিশেষ দু'আ</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => speakResponse(`${duaOfTheDay.pronunciation} অর্থ: ${duaOfTheDay.meaning}`)}
                        className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[9px] font-semibold hover:bg-amber-500/20 transition-all duration-200"
                        title="দু'আটি শুনুন"
                      >
                        <Volume2 size={9} />
                        <span>শুনুন</span>
                      </button>
                      <button
                        onClick={() => {
                          setIsDuaReadingModeOpen(true);
                          playHapticTap();
                        }}
                        className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[9px] font-semibold hover:bg-indigo-500/20 transition-all duration-200 cursor-pointer"
                        title="রিডিং মোড (পড়ুন)"
                      >
                        <BookOpen size={9} />
                        <span>রিডিং মোড</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    {duaOfTheDay.arabic && (
                      <p className="text-sm text-center text-amber-200/95 font-medium tracking-wide mb-1 leading-normal" dir="rtl">
                        {duaOfTheDay.arabic}
                      </p>
                    )}
                    <p className="text-[11px] text-slate-300 leading-relaxed">
                      <span className="text-amber-400 font-bold mr-1">উচ্চারণ:</span> 
                      {duaOfTheDay.pronunciation}
                    </p>
                    <p className="text-[11px] text-slate-400 leading-relaxed">
                      <span className="text-blue-400 font-bold mr-1">অর্থ:</span> 
                      {duaOfTheDay.meaning}
                    </p>
                    <p className="text-[8px] text-slate-500 text-right font-mono italic">
                      — {duaOfTheDay.reference}
                    </p>
                  </div>
                </motion.div>
              )}

              {/* Beautiful Daily Health Tip Widget */}
              {activeTab === "meds" && (
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { 
                      opacity: 1, 
                      y: 0,
                      transition: { type: "spring", stiffness: 75, damping: 14 }
                    }
                  }}
                  className="w-full max-w-sm p-3 bg-slate-900/40 border border-slate-800/60 rounded-2xl mb-4 text-left relative"
                >
                  <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-800/40">
                    <div className="flex items-center gap-1.5">
                      <Activity size={13} className="text-emerald-400 animate-pulse" />
                      <span className="text-[11px] font-bold text-slate-300">আজকের স্বাস্থ্য টিপস</span>
                    </div>
                    <span className="text-[9px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                      {healthTipOfTheDay.category}
                    </span>
                  </div>

                  <div className="space-y-1.5">
                    <p className="text-[11px] text-slate-300 leading-relaxed font-medium">
                      {healthTipOfTheDay.tip}
                    </p>
                    <div className="flex justify-between items-center mt-1.5 pt-1.5 border-t border-slate-800/20">
                      <span className="text-[8px] text-slate-500 italic">
                        সুস্থ ও সতেজ থাকুন প্রতিদিন সকালে
                      </span>
                      <button
                        onClick={() => speakResponse(`আজকের স্বাস্থ্য টিপস: ${healthTipOfTheDay.tip}`)}
                        className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-semibold hover:bg-emerald-500/20 transition-all duration-200"
                        title="টিপসটি শুনুন"
                      >
                        <Volume2 size={9} />
                        <span>শুনুন</span>
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Beautiful Daily Walking Counter Widget */}
              {activeTab === "others" && (
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { 
                      opacity: 1, 
                      y: 0,
                      transition: { type: "spring", stiffness: 75, damping: 14 }
                    }
                  }}
                  className="w-full max-w-sm p-3 bg-slate-900/40 border border-slate-800/60 rounded-2xl mb-4 text-left relative overflow-hidden"
                  id="walking-widget"
                >
                  {/* Celebratory Goal Completion Animation Overlay */}
                  <AnimatePresence>
                    {showCelebration && (
                      <motion.div
                        initial={{ scale: 0.9, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.9, opacity: 0 }}
                        className="absolute inset-0 rounded-2xl bg-gradient-to-br from-emerald-600/95 via-teal-700/95 to-slate-900/98 backdrop-blur-sm z-30 flex flex-col items-center justify-center p-4 text-center border border-emerald-400/40"
                      >
                        <motion.div
                          animate={{ scale: [1, 1.2, 1], rotate: [0, 8, -8, 0] }}
                          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
                          className="w-11 h-11 bg-white/10 rounded-full flex items-center justify-center text-emerald-300 border border-white/20 mb-2 shadow-lg shadow-teal-500/20"
                        >
                          <Award size={24} className="text-amber-400" />
                        </motion.div>
                        <h4 className="text-xs font-bold text-white mb-0.5 leading-snug">
                          মাশাআল্লাহ্‌ আব্বা! হাঁটার লক্ষ্য পূর্ণ হয়েছে!
                        </h4>
                        <p className="text-[9px] text-emerald-100/90 max-w-[240px] leading-relaxed">
                          আজকের লক্ষ্যমাত্রা {convertToBengaliDigits(walkGoal)} মিনিট পূর্ণ হয়েছে। নিয়মিত হাঁটা আপনার স্বাস্থ্য ও শরীর ভালো রাখবে।
                        </p>
                        
                        {/* Interactive Sparkles/Stars inside */}
                        <div className="absolute top-4 left-4 text-[10px] animate-bounce text-yellow-300">★</div>
                        <div className="absolute top-10 right-6 text-[8px] animate-pulse text-amber-300">✦</div>
                        <div className="absolute bottom-10 left-8 text-[9px] animate-bounce text-pink-300">❤</div>
                        <div className="absolute bottom-6 right-8 text-[10px] animate-pulse text-teal-300">★</div>
                        
                        <div className="flex gap-1.5 mt-3 w-full">
                          <button
                            onClick={() => {
                              speakResponse(`মাশাআল্লাহ্‌ আব্বা! আপনার আজকের হাঁটার লক্ষ্যমাত্রা ${convertToBengaliDigits(walkGoal)} মিনিট পূর্ণ হয়েছে। আপনি সুস্থ ও দীর্ঘজীবী হোন, আল্লাহ্‌র দরবারে এই দুআই করি।`);
                            }}
                            className="flex-1 py-1 px-2 rounded-xl bg-white/10 border border-white/20 text-white hover:bg-white/20 text-[9px] font-bold transition-all flex items-center justify-center gap-1"
                          >
                            <Volume2 size={10} />
                            <span>শুনুন</span>
                          </button>
                          <button
                            onClick={() => {
                              setShowCelebration(false);
                              playHapticTap();
                            }}
                            className="flex-1 py-1 px-2 rounded-xl bg-amber-400 hover:bg-amber-500 text-slate-950 text-[9px] font-black transition-all shadow-[0_2px_8px_rgba(245,158,11,0.3)]"
                          >
                            মাশাআল্লাহ্‌
                          </button>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-800/40">
                    <div className="flex items-center gap-1.5">
                      <Footprints size={14} className="text-emerald-400 animate-pulse" />
                      <span className="text-[11px] font-bold text-slate-300">আজকের হাঁটার কাউন্টার</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {/* Speak status button */}
                      <button
                        onClick={() => {
                          if (walkMinutes === 0) {
                            speakResponse(`আব্বা, আপনি আজ এখনো হাঁটার সময় যোগ করেননি। সুস্থ থাকতে প্রতিদিন অন্তত ২০ মিনিট হাঁটার চেষ্টা করুন।`);
                          } else if (walkMinutes >= walkGoal) {
                            speakResponse(`মাশাআল্লাহ্‌ আব্বা! আজ আপনার হাঁটার লক্ষ্য পূরণ হয়েছে। আপনি আজ ${convertToBengaliDigits(walkMinutes)} মিনিট হেঁটেছেন।`);
                          } else {
                            speakResponse(`আব্বা, আজ আপনি ${convertToBengaliDigits(walkMinutes)} মিনিট হেঁটেছেন। লক্ষ্য পূরণের জন্য আরো ${convertToBengaliDigits(walkGoal - walkMinutes)} মিনিট হাঁটা প্রয়োজন।`);
                          }
                        }}
                        className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[9px] font-semibold hover:bg-emerald-500/20 transition-all duration-200"
                        title="হাঁটার অবস্থা শুনুন"
                      >
                        <Volume2 size={9} />
                        <span>শুনুন</span>
                      </button>
                      {/* Goal Settings Trigger */}
                      <button
                        onClick={() => {
                          setShowWalkGoalSetting(!showWalkGoalSetting);
                          playHapticTap();
                        }}
                        className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-[9px] font-semibold hover:bg-slate-700 hover:text-white transition-all duration-200"
                        title="লক্ষ্য নির্ধারণ করুন"
                      >
                        <span>লক্ষ্য: {convertToBengaliDigits(walkGoal)} মিঃ</span>
                      </button>
                      {/* Reset Button */}
                      <button
                        onClick={handleResetWalk}
                        className="flex items-center gap-1 px-1.5 py-0.5 rounded-full bg-slate-800 text-slate-300 border border-slate-700 text-[9px] font-semibold hover:bg-slate-700 hover:text-white transition-all duration-200"
                        title="হাঁটার সময় রিসেট করুন"
                      >
                        <RotateCcw size={9} />
                      </button>
                    </div>
                  </div>

                  {/* Inline Goal Setting Form */}
                  <AnimatePresence>
                    {showWalkGoalSetting && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mb-3 p-2 bg-slate-950/50 border border-slate-800/50 rounded-xl space-y-2 text-[10px]"
                      >
                        <div className="flex justify-between items-center pb-1 border-b border-slate-800/20">
                          <span className="font-bold text-slate-300">হাঁটার লক্ষ্য পরিবর্তন করুন:</span>
                          <button
                            type="button"
                            onClick={() => {
                              setShowWalkGoalSetting(false);
                              playHapticTap();
                            }}
                            className="text-slate-500 hover:text-slate-300 text-[9px]"
                          >
                            বন্ধ
                          </button>
                        </div>
                        <div className="grid grid-cols-4 gap-1">
                          {[15, 20, 30, 45].map((mins) => (
                            <button
                              key={mins}
                              type="button"
                              onClick={() => {
                                setWalkGoal(mins);
                                setShowWalkGoalSetting(false);
                                playHapticTap();
                              }}
                              className={`py-1 rounded-md font-bold text-center border text-[9px] transition-all ${
                                walkGoal === mins
                                  ? "bg-emerald-500/10 border-emerald-500 text-emerald-400"
                                  : "bg-slate-950 border-slate-800 text-slate-400 hover:text-slate-200"
                              }`}
                            >
                              {convertToBengaliDigits(mins)} মিনিট
                            </button>
                          ))}
                        </div>
                        <div className="flex items-center gap-1.5 pt-1">
                          <span className="text-slate-500 shrink-0">অন্যান্য মিনিট:</span>
                          <input
                            type="number"
                            placeholder="যেমন: ৪০"
                            value={walkGoal}
                            onChange={(e) => {
                              const val = parseInt(e.target.value, 10);
                              setWalkGoal(isNaN(val) ? 20 : Math.max(1, val));
                            }}
                            className="flex-1 px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500 text-[10px]"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Progress bar and stats */}
                  <div className="mb-3 px-0.5">
                    <div className="flex justify-between items-center text-[10px] font-bold text-slate-400 mb-1 leading-none">
                      <span className="flex items-center gap-1 text-slate-300">
                        <span>আজ মোট হেঁটেছেন:</span>
                        <span className="text-emerald-400 text-xs font-black">{convertToBengaliDigits(walkMinutes)}</span>
                        <span>মিনিট</span>
                      </span>
                      <span className="text-emerald-400 font-bold">
                        লক্ষ্য: {convertToBengaliDigits(walkGoal)} মিনিট
                      </span>
                    </div>
                    <div className="w-full bg-slate-950/60 border border-slate-800/40 h-2 rounded-full overflow-hidden relative p-[1px]">
                      <motion.div
                        className="h-full bg-gradient-to-r from-emerald-500 via-teal-500 to-green-500 rounded-full shadow-[0_0_6px_rgba(16,185,129,0.4)]"
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(100, (walkMinutes / walkGoal) * 100)}%` }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                      />
                    </div>
                    <div className="flex justify-between items-center text-[8px] text-slate-500 mt-1 leading-none">
                      <span>{convertToBengaliDigits(Math.round(Math.min(100, (walkMinutes / walkGoal) * 100)))}% লক্ষ্য অর্জিত</span>
                      {walkMinutes >= walkGoal ? (
                        <span className="text-emerald-400 font-bold flex items-center gap-0.5">
                          <Check size={8} /> চমৎকার! লক্ষ্য পূর্ণ হয়েছে
                        </span>
                      ) : (
                        <span>আরো {convertToBengaliDigits(Math.max(0, walkGoal - walkMinutes))} minute বাকি</span>
                      )}
                    </div>
                  </div>

                  {/* Manually Input Controls */}
                  <div className="flex items-center justify-between gap-1.5 bg-slate-950/30 border border-slate-800/40 p-1.5 rounded-xl">
                    <span className="text-[10px] text-slate-400 font-bold pl-1">সময় যোগ বা কমান:</span>
                    <div className="flex items-center gap-1">
                      {/* Decrement Button */}
                      <button
                        onClick={() => handleUpdateWalkMinutes(walkMinutes - 5)}
                        disabled={walkMinutes === 0}
                        className="px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-[10px] text-slate-300 border border-slate-700 font-bold transition-all"
                      >
                        -৫ মিঃ
                      </button>
                      <button
                        onClick={() => handleUpdateWalkMinutes(walkMinutes - 1)}
                        disabled={walkMinutes === 0}
                        className="px-2 py-0.5 rounded-lg bg-slate-800 hover:bg-slate-700 disabled:opacity-40 disabled:hover:bg-slate-800 text-[10px] text-slate-300 border border-slate-700 font-bold transition-all"
                      >
                        -১ মিঃ
                      </button>

                      {/* Quick Add Buttons */}
                      <button
                        onClick={() => handleUpdateWalkMinutes(walkMinutes + 1)}
                        className="px-2 py-0.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 text-[10px] font-bold transition-all"
                      >
                        +১ মিঃ
                      </button>
                      <button
                        onClick={() => handleUpdateWalkMinutes(walkMinutes + 5)}
                        className="px-2 py-0.5 rounded-lg bg-emerald-500/25 hover:bg-emerald-500/40 text-emerald-300 border border-emerald-500/30 text-[10px] font-black transition-all"
                      >
                        +৫ মিঃ
                      </button>
                      <button
                        onClick={() => handleUpdateWalkMinutes(walkMinutes + 10)}
                        className="px-2 py-0.5 rounded-lg bg-emerald-500 hover:bg-emerald-600 text-slate-950 text-[10px] font-extrabold transition-all"
                      >
                        +১০ মিঃ
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Beautiful Daily Dhikr Widget */}
              {activeTab === "prayer" && (
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { 
                      opacity: 1, 
                      y: 0,
                      transition: { type: "spring", stiffness: 75, damping: 14 }
                    }
                  }}
                  className="w-full max-w-sm p-3 bg-slate-900/40 border border-slate-800/60 rounded-2xl mb-4 text-left relative"
                >
                  <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-800/40">
                    <div className="flex items-center gap-1.5">
                      <Sparkles size={13} className="text-indigo-400 animate-pulse" />
                      <span className="text-[11px] font-bold text-slate-300">আজকের জিকির ও তাসবিহ</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => speakResponse(`${DHIKRS[currentDhikrIndex].bangla}। অর্থ: ${DHIKRS[currentDhikrIndex].meaning}। ফজিলত: ${DHIKRS[currentDhikrIndex].benefit}`)}
                        className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[9px] font-semibold hover:bg-indigo-500/20 transition-all duration-200"
                        title="জিকিরটি শুনুন"
                      >
                        <Volume2 size={9} />
                        <span>শুনুন</span>
                      </button>
                      <button
                        onClick={() => {
                          setIsDhikrReadingModeOpen(true);
                          playHapticTap();
                        }}
                        className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-[9px] font-semibold hover:bg-indigo-500/20 transition-all duration-200 cursor-pointer"
                        title="রিডিং মোড (পড়ুন)"
                      >
                        <BookOpen size={9} />
                        <span>রিডিং মোড</span>
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2 mt-1">
                    {/* Arabic text with elegant font size and centering */}
                    <div className="bg-slate-950/40 rounded-xl py-2 px-3 text-center border border-slate-800/20">
                      <p className="text-lg font-semibold text-indigo-300 tracking-wide select-all" dir="rtl">
                        {DHIKRS[currentDhikrIndex].arabic}
                      </p>
                      <p className="text-[11px] font-bold text-slate-200 mt-1">
                        {DHIKRS[currentDhikrIndex].bangla}
                      </p>
                    </div>

                    {/* Meaning & Benefit */}
                    <div className="space-y-1 text-[11px]">
                      <p className="text-slate-300">
                        <span className="text-indigo-400 font-bold mr-1">অর্থ:</span>
                        {DHIKRS[currentDhikrIndex].meaning}
                      </p>
                      <p className="text-slate-400 leading-relaxed">
                        <span className="text-emerald-400 font-bold mr-1">ফজিলত:</span>
                        {DHIKRS[currentDhikrIndex].benefit}
                      </p>
                    </div>

                    {/* Interactive Digital Tasbih Counter inside the widget! */}
                    <div className="bg-indigo-950/20 rounded-2xl p-3 border border-indigo-900/40 flex items-center justify-between gap-4 mt-2">
                      <div className="flex-1">
                        <p className="text-[10px] text-indigo-400 uppercase font-bold tracking-wider">ডিজিটাল তাসবিহ কাউন্টার</p>
                        <p className="text-[11px] text-slate-300 mt-0.5 font-medium leading-relaxed">জিকিরটি পড়ুন এবং নিচের বড় গোল বাটনে চেপে গণনা করুন</p>
                      </div>

                      <div className="flex items-center gap-3">
                        {/* Counter Reset button */}
                        {dhikrCount > 0 && (
                          <button
                            onClick={() => {
                              setDhikrCount(0);
                              playHapticTap();
                            }}
                            className="px-3 py-1.5 rounded-xl bg-red-500/10 text-red-400 border border-red-500/20 text-[10px] font-bold hover:bg-red-500/20 transition-all active:scale-95"
                          >
                            রিসেট
                          </button>
                        )}

                        {/* Clickable Circle Counter button - Enlarged for easy tapping */}
                        <button
                          onClick={() => {
                            setDhikrCount(prev => prev + 1);
                            playHapticTap();
                          }}
                          className="h-20 w-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 text-white font-mono font-extrabold text-2xl flex items-center justify-center shadow-[0_0_20px_rgba(99,102,241,0.5)] hover:scale-105 active:scale-90 transition-all duration-100 border-2 border-indigo-400/45 cursor-pointer"
                        >
                          {convertToBengaliDigits(dhikrCount)}
                        </button>
                      </div>
                    </div>

                    {/* Navigation controls (prev / next) */}
                    <div className="flex items-center justify-between pt-1 border-t border-slate-800/20 text-[10px]">
                      <span className="text-slate-500 font-mono font-semibold">
                        {convertToBengaliDigits(currentDhikrIndex + 1)} / {convertToBengaliDigits(DHIKRS.length)}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => {
                            setCurrentDhikrIndex(prev => (prev - 1 + DHIKRS.length) % DHIKRS.length);
                            setDhikrCount(0);
                          }}
                          className="p-1 rounded-lg bg-slate-800/40 hover:bg-slate-800/80 border border-slate-700/40 text-slate-300 transition-all duration-200"
                          title="পূর্ববর্তী জিকির"
                        >
                          <ChevronLeft size={12} />
                        </button>
                        <button
                          onClick={() => {
                            setCurrentDhikrIndex(prev => (prev + 1) % DHIKRS.length);
                            setDhikrCount(0);
                          }}
                          className="p-1 rounded-lg bg-slate-800/40 hover:bg-slate-800/80 border border-slate-700/40 text-slate-300 transition-all duration-200"
                          title="পরবর্তী জিকির"
                        >
                          <ChevronRight size={12} />
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Beautiful Quran Majeed Widget */}
              {activeTab === "prayer" && (
                <motion.div
                  variants={{
                    hidden: { opacity: 0, y: 15 },
                    visible: { 
                      opacity: 1, 
                      y: 0,
                      transition: { type: "spring", stiffness: 75, damping: 14 }
                    }
                  }}
                  className="w-full max-w-sm p-3 bg-slate-900/40 border border-slate-800/60 rounded-2xl mb-4 text-left relative animate-fade-in"
                >
                  <div className="flex items-center justify-between mb-2 pb-1.5 border-b border-slate-800/40">
                    <div className="flex items-center gap-1.5">
                      <BookOpen size={13} className="text-amber-400" />
                      <span className="text-[11px] font-bold text-slate-300">কুরআন মাজীদ (আল-কুরআন)</span>
                    </div>
                    <button
                      onClick={() => {
                        setIsQuranOpen(true);
                        playHapticTap();
                      }}
                      className="flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-[9px] font-semibold hover:bg-amber-500/20 transition-all duration-200 cursor-pointer"
                      title="সম্পূর্ণ কুরআন খুলুন"
                    >
                      <Globe size={9} />
                      <span>সম্পূর্ণ কুরআন</span>
                    </button>
                  </div>

                  <p className="text-[11px] text-slate-400 leading-normal mb-2.5">
                    আরবী, বাংলা এবং ইংরেজি অনুবাদসহ পবিত্র কুরআন মাজীদের ১১৪টি সূরা পড়ার চমৎকার ডিজিটাল ডিরেক্টরি।
                  </p>

                  {/* Popular Surahs Quick Links Grid */}
                  <div className="grid grid-cols-2 gap-1.5">
                    <button
                      onClick={() => {
                        setIsQuranOpen(true);
                        fetchSurahVerses(ALL_SURAHS[0]); // Al-Fatihah
                      }}
                      className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-slate-950/40 hover:bg-slate-950/80 border border-slate-800/50 text-slate-200 transition-all text-left group cursor-pointer"
                    >
                      <div className="truncate">
                        <p className="text-[10px] font-bold text-slate-300 group-hover:text-amber-400 transition-colors">১. সূরা আল-ফাতিহা</p>
                        <p className="text-[8px] text-slate-500 truncate">Al-Fatihah • ৭ আয়াত</p>
                      </div>
                      <ChevronRight size={10} className="text-slate-500 group-hover:text-amber-400 transition-colors shrink-0" />
                    </button>

                    <button
                      onClick={() => {
                        setIsQuranOpen(true);
                        // Ayatul Kursi is represented under ID 255 for offline ease!
                        fetchSurahVerses({ id: 255, name: "آية الكرسي", english: "Ayatul Kursi", meaning: "আয়াতুল কুরসী", verses: 1, type: "Medinan" });
                      }}
                      className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-slate-950/40 hover:bg-slate-950/80 border border-slate-800/50 text-slate-200 transition-all text-left group cursor-pointer"
                    >
                      <div className="truncate">
                        <p className="text-[10px] font-bold text-slate-300 group-hover:text-amber-400 transition-colors">আয়াতুল কুরসী</p>
                        <p className="text-[8px] text-slate-500 truncate">পবিত্র কুরআনের শ্রেষ্ঠ আয়াত</p>
                      </div>
                      <ChevronRight size={10} className="text-slate-500 group-hover:text-amber-400 transition-colors shrink-0" />
                    </button>

                    <button
                      onClick={() => {
                        setIsQuranOpen(true);
                        fetchSurahVerses(ALL_SURAHS[35]); // Surah Ya-Sin
                      }}
                      className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-slate-950/40 hover:bg-slate-950/80 border border-slate-800/50 text-slate-200 transition-all text-left group cursor-pointer"
                    >
                      <div className="truncate">
                        <p className="text-[10px] font-bold text-slate-300 group-hover:text-amber-400 transition-colors">৩৬. সূরা ইয়াসিন</p>
                        <p className="text-[8px] text-slate-500 truncate">Ya-Sin • ৮৩ আয়াত</p>
                      </div>
                      <ChevronRight size={10} className="text-slate-500 group-hover:text-amber-400 transition-colors shrink-0" />
                    </button>

                    <button
                      onClick={() => {
                        setIsQuranOpen(true);
                        fetchSurahVerses(ALL_SURAHS[66]); // Surah Al-Mulk
                      }}
                      className="flex items-center justify-between px-2.5 py-1.5 rounded-xl bg-slate-950/40 hover:bg-slate-950/80 border border-slate-800/50 text-slate-200 transition-all text-left group cursor-pointer"
                    >
                      <div className="truncate">
                        <p className="text-[10px] font-bold text-slate-300 group-hover:text-amber-400 transition-colors">৬৭. সূরা আল-মূলক</p>
                        <p className="text-[8px] text-slate-500 truncate">Al-Mulk • ৩০ আয়াত</p>
                      </div>
                      <ChevronRight size={10} className="text-slate-500 group-hover:text-amber-400 transition-colors shrink-0" />
                    </button>
                  </div>
                </motion.div>
              )}

              {/* Giant Animated Mic Button with elegant glow */}
              {activeTab === "home" && (
                <>
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, scale: 0.95 },
                      visible: { 
                        opacity: 1, 
                        scale: 1,
                        transition: { type: "spring", stiffness: 75, damping: 14 }
                      }
                    }}
                    className="relative flex flex-col items-center justify-center my-6 group"
                  >
                    
                    {/* Back glow layer */}
                    <div className="absolute -inset-6 bg-blue-500/10 rounded-full blur-2xl animate-pulse"></div>

                    {/* Pulsing ring wave effect when listening */}
                    <AnimatePresence>
                      {isListening && (
                        <>
                          <motion.div 
                            initial={{ scale: 0.8, opacity: 0.5 }}
                            animate={{ scale: 2.0, opacity: 0 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ repeat: Infinity, duration: 1.6, ease: "easeOut" }}
                            className="absolute inset-0 rounded-full bg-blue-500/20"
                          />
                          <motion.div 
                            initial={{ scale: 0.8, opacity: 0.4 }}
                            animate={{ scale: 1.5, opacity: 0 }}
                            exit={{ scale: 0.8, opacity: 0 }}
                            transition={{ repeat: Infinity, duration: 1.6, delay: 0.5, ease: "easeOut" }}
                            className="absolute inset-0 rounded-full bg-indigo-500/25"
                          />
                        </>
                      )}
                    </AnimatePresence>

                    {/* Processing ring spinner */}
                    {isProcessing && (
                      <div className="absolute inset-0 rounded-full border-2 border-dashed border-blue-400/30 animate-spin" style={{ animationDuration: '6s' }} />
                    )}

                    {/* Mic Button circle */}
                    <motion.button
                      onClick={handleMicToggle}
                      whileHover={{ scale: isListening ? 1.02 : 1.06 }}
                      whileTap={{ scale: 0.95 }}
                      className={`relative z-10 w-36 h-36 rounded-full flex flex-col items-center justify-center border-4 shadow-xl transition-all duration-300 ${
                        isListening
                          ? "bg-gradient-to-br from-red-600 to-rose-700 border-red-400 shadow-[0_0_40px_rgba(239,68,68,0.25)] text-white"
                          : isProcessing
                          ? "bg-gradient-to-br from-amber-500 to-yellow-600 border-amber-300 shadow-[0_0_40px_rgba(245,158,11,0.25)] text-white"
                          : "bg-gradient-to-br from-blue-600 to-indigo-700 border-slate-900 shadow-[0_0_40px_rgba(37,99,235,0.25)] text-white hover:from-blue-500 hover:to-indigo-600"
                      }`}
                      id="main-mic-button"
                    >
                      <motion.div
                        animate={isListening ? { scale: [1, 1.12, 1] } : {}}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      >
                        {isListening ? (
                          <MicOff size={42} className="drop-shadow-md" />
                        ) : isProcessing ? (
                          <RefreshCw size={42} className="animate-spin drop-shadow-md" />
                        ) : (
                          <Mic size={42} className="text-white drop-shadow" />
                        )}
                      </motion.div>

                      <span className="text-[9px] uppercase tracking-wider mt-2.5 font-semibold text-blue-100/90">
                        {isListening ? "রেকর্ড হচ্ছে" : isProcessing ? "ভাবছি..." : "কথা বলুন"}
                      </span>
                    </motion.button>

                    {/* Active audio speaking toast */}
                    {isSpeaking && (
                      <div className="absolute -bottom-3 bg-blue-500/10 border border-blue-500/30 text-blue-300 px-2.5 py-0.5 rounded-full text-[10px] flex items-center gap-1 font-medium shadow-md backdrop-blur-md animate-bounce animate-duration-1000">
                        <Volume2 size={10} className="animate-pulse" />
                        <span>পড়ে শোনানো হচ্ছে...</span>
                      </div>
                    )}
                  </motion.div>

                  {/* Minimalist Audio Waveform Visualizer */}
                  <motion.div 
                    variants={{
                      hidden: { opacity: 0, scale: 0.8 },
                      visible: { 
                        opacity: 1, 
                        scale: 1,
                        transition: { type: "spring", stiffness: 75, damping: 14 }
                      }
                    }}
                    className="w-full max-w-[180px] mx-auto h-12 flex items-center justify-center"
                  >
                    <AudioWaveform isActive={isListening || isSpeaking} type={isListening ? "listening" : "speaking"} />
                  </motion.div>

                  {/* Central text CTA */}
                  {statusMessage && (
                    <motion.div 
                      variants={{
                        hidden: { opacity: 0, y: 10 },
                        visible: { 
                          opacity: 1, 
                          y: 0,
                          transition: { type: "spring", stiffness: 75, damping: 14 }
                        }
                      }}
                      className="text-center mt-2 px-4"
                    >
                      <p className={`text-xs max-w-[280px] mx-auto mt-1 font-semibold leading-relaxed transition-colors duration-300 ${
                        theme === "light" ? "text-slate-800" : "text-slate-300"
                      }`}>
                        {statusMessage}
                      </p>
                    </motion.div>
                  )}


                </>
              )}

            </motion.div>
          ) : (
            
            /* Active Chat View */
            <div className={`flex-1 flex flex-col overflow-hidden h-full ${theme === "light" ? "bg-[#F8F9FA]" : "bg-[#111111]"}`}>
              
              {/* Top Chat Header */}
              <div className={`px-4 py-3 flex items-center justify-between border-b shrink-0 ${theme === "light" ? "bg-white border-slate-200/60 shadow-sm" : "bg-[#18181b] border-white/[0.05]"}`}>
                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => { handleClearConversation(); playHapticTap(); }}
                    className={`p-1.5 rounded-full cursor-pointer transition-colors ${theme === "light" ? "text-slate-500 hover:bg-slate-100" : "text-slate-400 hover:bg-white/10"}`}
                  >
                    <ArrowLeft size={22} />
                  </button>
                  <div className="relative">
                    <img 
                      src="https://api.dicebear.com/7.x/avataaars/svg?seed=Ishaque&backgroundColor=b6e3f4" 
                      alt="Ishaque AI" 
                      className="w-10 h-10 rounded-full object-cover border border-slate-200"
                    />
                    <div className="absolute bottom-0 right-0 w-3 h-3 bg-green-500 border-2 border-white rounded-full"></div>
                  </div>
                  <div className="flex flex-col">
                    <span className={`font-bold text-[17px] leading-tight ${theme === "light" ? "text-slate-900" : "text-white"}`}>Ishaque AI</span>
                    <span className="text-green-600 text-xs font-semibold">Online</span>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <button className={`p-1 cursor-pointer ${theme === "light" ? "text-slate-500" : "text-slate-400"}`}>
                    <Video size={24} />
                  </button>
                  <button className={`p-1 cursor-pointer ${theme === "light" ? "text-slate-500" : "text-slate-400"}`}>
                    <Phone size={22} />
                  </button>
                </div>
              </div>

              {/* Chat bubble container */}
              <div className="flex-1 overflow-y-auto px-4 py-6 space-y-5 flex flex-col">
                <div className="flex justify-center mb-2">
                  <div className={`px-4 py-1.5 rounded-full text-[11px] font-bold tracking-widest ${theme === "light" ? "bg-slate-200/70 text-slate-500" : "bg-white/10 text-slate-400"}`}>
                    TODAY
                  </div>
                </div>

                {messages.map((msg, index) => {
                  const isUser = msg.role === "user";
                  return (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                    >
                      <div className={`max-w-[78%] px-5 py-3 shadow-sm text-[15px] font-medium leading-relaxed relative ${
                        isUser 
                          ? "bg-[#FFD600] text-slate-900 rounded-[24px] rounded-br-sm" 
                          : theme === "light" 
                            ? "bg-white text-slate-800 rounded-[24px] rounded-bl-sm border border-slate-100" 
                            : "bg-[#27272a] text-slate-100 rounded-[24px] rounded-bl-sm border border-white/4"
                      }`}>
                         {/* Sent Image if exists */}
                         {msg.image && msg.image.data && (
                           <div className="mb-2 max-w-xs overflow-hidden rounded-xl border border-slate-300/20 dark:border-white/10 shadow-sm">
                             <img 
                               src={`data:${msg.image.mimeType};base64,${msg.image.data}`} 
                               alt="Sent Attachment" 
                               className="max-h-[160px] w-auto object-contain mx-auto rounded-xl hover:scale-105 transition-transform duration-300"
                             />
                           </div>
                         )}
                         {msg.content}
                      </div>
                      <div className={`text-[10px] font-medium mt-1.5 flex items-center gap-1 ${theme === "light" ? "text-slate-400" : "text-slate-500"}`}>
                        {new Date().toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })}
                        {isUser && <CheckCheck size={14} className="text-emerald-500" />}
                      </div>
                    </motion.div>
                  )
                })}

                {isProcessing && (
                  <div className="flex items-center gap-2 text-slate-400 text-[13px] font-semibold mt-2">
                    <div className="flex gap-1.5 ml-2">
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                      <div className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                    </div>
                    <span>Ishaque AI is typing...</span>
                  </div>
                )}
                
                <div ref={messagesEndRef} />
              </div>
            </div>
          )}
        </main>

        {/* Bottom Form block */}
        <footer className={`z-10 flex flex-col ${theme === "light" ? "bg-[#F8F9FA]" : "bg-[#111111]"}`}>
          
          <div className="px-4 pb-1 pt-2 relative">
            <form 
              onSubmit={(e) => {
                e.preventDefault();
                if (inputText.trim() || selectedImage) {
                  sendMessage(inputText, undefined, selectedImage || undefined);
                }
              }}
              className={`flex items-center gap-2.5 p-1.5 rounded-[32px] shadow-[0_4px_15px_rgba(0,0,0,0.05)] border ${theme === "light" ? "bg-white border-slate-100" : "bg-[#18181b] border-white/[0.05]"}`}
            >
              {/* Selected image preview */}
              {selectedImage && (
                <div className="absolute -top-16 left-4 flex items-center gap-2 p-2 bg-white dark:bg-[#18181b] border border-slate-200 dark:border-white/6 rounded-xl shadow-md z-20">
                  <img src={selectedImage.preview} alt="Selected Preview" className="w-12 h-12 object-cover rounded-lg" />
                  <button onClick={() => setSelectedImage(null)} type="button" className="p-1 bg-red-500 text-white rounded-full cursor-pointer hover:bg-red-600 transition-colors"><X size={12}/></button>
                </div>
              )}

              <input
                type="file"
                id="chat-image-uploader"
                accept="image/*"
                className="hidden"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onloadend = () => {
                      const base64Data = (reader.result as string).split(",")[1];
                      setSelectedImage({
                        data: base64Data,
                        mimeType: file.type,
                        preview: URL.createObjectURL(file)
                      });
                    };
                    reader.readAsDataURL(file);
                  }
                }}
              />

              <button 
                type="button" 
                onClick={() => document.getElementById("chat-image-uploader")?.click()}
                className={`p-2 ml-1 cursor-pointer transition-colors shrink-0 ${theme === "light" ? "text-slate-400 hover:text-slate-600" : "text-slate-500 hover:text-slate-300"}`}
              >
                <PlusCircle size={24} strokeWidth={2} />
              </button>

              <div className={`flex-1 flex items-center rounded-full px-4 h-[44px] ${theme === "light" ? "bg-slate-100/80 text-slate-800" : "bg-white/5 text-slate-200"}`}>
                <input 
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type a message..."
                  className="bg-transparent border-none outline-none w-full text-[15px] placeholder-slate-400 font-medium"
                  disabled={isProcessing || isListening}
                />
                <button type="button" className={`p-1 shrink-0 cursor-pointer ${theme === "light" ? "text-slate-400" : "text-slate-500"}`}>
                  <Smile size={20} strokeWidth={2} />
                </button>
              </div>

              {(!inputText.trim() && !selectedImage) ? (
                <button
                  type="button"
                  onClick={() => { handleMicToggle(); playHapticTap(); }}
                  className={`w-[44px] h-[44px] rounded-full flex items-center justify-center shrink-0 shadow-sm transition-colors cursor-pointer ${
                    isListening ? "bg-red-500 text-white animate-pulse" : "bg-[#FFD600] text-slate-900 hover:bg-[#FACC15]"
                  }`}
                >
                  <Mic size={20} strokeWidth={2} />
                </button>
              ) : (
                <button 
                  type="submit" 
                  disabled={isProcessing} 
                  className="w-[44px] h-[44px] bg-[#FFD600] rounded-full flex items-center justify-center text-slate-900 hover:bg-[#FACC15] transition-colors shrink-0 shadow-sm cursor-pointer"
                >
                  <Send size={18} strokeWidth={2.5} className="ml-0.5 mt-0.5" />
                </button>
              )}
            </form>
          </div>

          {/* iOS Style Bottom Tab Bar (visible only when not in active chat) */}
          {messages.length === 0 && (
            <div className={`grid grid-cols-4 gap-2 pt-2 pb-1.5 border-t px-4 bg-white dark:bg-[#161618] ${theme === "light" ? "border-slate-100" : "border-white/4"} animate-fade-in`}>
              {/* Home Tab */}
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  setActiveTab("home");
                  playHapticTap();
                }}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-2xl transition-all duration-300 border ${
                  activeTab === "home"
                    ? theme === "light"
                      ? "bg-blue-50/80 border-blue-100/50 text-blue-600 shadow-sm shadow-blue-500/5 font-extrabold"
                      : "bg-blue-500/10 border-blue-500/10 text-blue-400 font-extrabold shadow-inner"
                    : "border-transparent text-slate-400 hover:text-slate-600 dark:text-[#8e8e93] dark:hover:text-slate-200 font-medium"
                }`}
              >
                <Heart size={18} className={`transition-all duration-300 ${activeTab === "home" ? "scale-110 fill-current" : "opacity-80"}`} />
                <span className="text-[10px] tracking-wide mt-1 font-bold">
                  {language === "en" ? "Home" : "হোম"}
                </span>
              </motion.button>

              {/* Prayer Tab */}
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  setActiveTab("prayer");
                  playHapticTap();
                }}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-2xl transition-all duration-300 border ${
                  activeTab === "prayer"
                    ? theme === "light"
                      ? "bg-amber-50/80 border-amber-100/50 text-amber-700 shadow-sm shadow-amber-500/5 font-extrabold"
                      : "bg-amber-500/10 border-amber-500/10 text-amber-400 font-extrabold shadow-inner"
                    : "border-transparent text-slate-400 hover:text-slate-600 dark:text-[#8e8e93] dark:hover:text-slate-200 font-medium"
                }`}
              >
                <Clock size={18} className={`transition-all duration-300 ${activeTab === "prayer" ? "scale-110 fill-current animate-pulse" : "opacity-80"}`} />
                <span className="text-[10px] tracking-wide mt-1 font-bold">
                  {language === "en" ? "Salat" : "সালাত"}
                </span>
              </motion.button>

              {/* Medicine Tab */}
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  setActiveTab("meds");
                  playHapticTap();
                }}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-2xl transition-all duration-300 border ${
                  activeTab === "meds"
                    ? theme === "light"
                      ? "bg-rose-50/80 border-rose-100/50 text-rose-600 shadow-sm shadow-rose-500/5 font-extrabold"
                      : "bg-rose-500/10 border-rose-500/10 text-rose-400 font-extrabold shadow-inner"
                    : "border-transparent text-slate-400 hover:text-slate-600 dark:text-[#8e8e93] dark:hover:text-slate-200 font-medium"
                }`}
              >
                <Pill size={18} className={`transition-all duration-300 ${activeTab === "meds" ? "scale-110 rotate-12" : "opacity-80"}`} />
                <span className="text-[10px] tracking-wide mt-1 font-bold">
                  {language === "en" ? "Medicine" : "ওষুধ"}
                </span>
              </motion.button>

              {/* Others Tab */}
              <motion.button
                whileTap={{ scale: 0.94 }}
                onClick={() => {
                  setActiveTab("others");
                  playHapticTap();
                }}
                className={`flex flex-col items-center justify-center py-2 px-1 rounded-2xl transition-all duration-300 border ${
                  activeTab === "others"
                    ? theme === "light"
                      ? "bg-emerald-50/80 border-emerald-100/50 text-emerald-600 shadow-sm shadow-emerald-500/5 font-extrabold"
                      : "bg-emerald-500/10 border-emerald-500/10 text-emerald-400 font-extrabold shadow-inner"
                    : "border-transparent text-slate-400 hover:text-slate-600 dark:text-[#8e8e93] dark:hover:text-slate-200 font-medium"
                }`}
              >
                <Footprints size={18} className={`transition-all duration-300 ${activeTab === "others" ? "scale-110" : "opacity-80"}`} />
                <span className="text-[10px] tracking-wide mt-1 font-bold">
                  {language === "en" ? "Others" : "অন্যান্য"}
                </span>
              </motion.button>
            </div>
          )}

          {/* iOS simulated Home Indicator at the very bottom */}
          <div className={`w-32 h-[5px] rounded-full mx-auto mt-1.5 mb-0.5 transition-colors duration-300 ${
            theme === "light" ? "bg-black/20" : "bg-white/20"
          }`} />
        </footer>

        {/* Dua Reading Mode Overlay */}
        <AnimatePresence>
          {isDuaReadingModeOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className={`absolute inset-0 z-[100] flex flex-col justify-between p-6 transition-colors duration-300 ${
                theme === "light" ? "bg-slate-50 text-slate-900" : "bg-slate-950 text-white"
              }`}
            >
              {/* Header */}
              <div className={`flex items-center justify-between border-b pb-4 shrink-0 ${
                theme === "light" ? "border-slate-200" : "border-slate-800"
              }`}>
                <div className="flex items-center gap-2">
                  <Moon size={18} className="text-amber-500 animate-pulse" />
                  <span className={`text-xs sm:text-sm font-bold ${theme === "light" ? "text-slate-800" : "text-slate-200"}`}>
                    আজকের বিশেষ দু'আ - রিডিং মোড
                  </span>
                </div>
                
                {/* Font Size Controls & Close */}
                <div className="flex items-center gap-3">
                  <div className={`flex items-center gap-1.5 border rounded-full px-2 py-0.5 sm:px-2.5 sm:py-1 ${
                    theme === "light" ? "bg-slate-100 border-slate-200" : "bg-slate-900 border-slate-800"
                  }`}>
                    <button
                      onClick={() => {
                        setReadingFontSize(prev => Math.max(16, prev - 2));
                        playHapticTap();
                      }}
                      className={`transition-colors cursor-pointer ${
                        theme === "light" ? "text-slate-500 hover:text-slate-800" : "text-slate-400 hover:text-white"
                      }`}
                      title="লেখা ছোট করুন"
                    >
                      <ZoomOut size={14} />
                    </button>
                    <span className={`text-xs font-mono font-bold min-w-8 text-center select-none ${
                      theme === "light" ? "text-slate-700" : "text-slate-300"
                    }`}>
                      {convertToBengaliDigits(readingFontSize)}
                    </span>
                    <button
                      onClick={() => {
                        setReadingFontSize(prev => Math.min(42, prev + 2));
                        playHapticTap();
                      }}
                      className={`transition-colors cursor-pointer ${
                        theme === "light" ? "text-slate-500 hover:text-slate-800" : "text-slate-400 hover:text-white"
                      }`}
                      title="লেখা বড় করুন"
                    >
                      <ZoomIn size={14} />
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      setIsDuaReadingModeOpen(false);
                      playHapticTap();
                    }}
                    className={`p-1 rounded-full border transition-colors cursor-pointer ${
                      theme === "light" 
                        ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-600 hover:text-slate-900" 
                        : "bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-300 hover:text-white"
                    }`}
                  >
                    <Minimize2 size={14} />
                  </button>
                </div>
              </div>

              {/* Main Text Area */}
              <div className="flex-1 overflow-y-auto no-scrollbar py-4 px-1 space-y-4 text-center">
                {duaOfTheDay.arabic && (
                  <div className={`p-5 rounded-2xl border ${
                    theme === "light" ? "bg-amber-500/5 border-amber-200/60" : "bg-slate-900/50 border-slate-800/30"
                  }`}>
                    <p 
                      className={`text-center leading-relaxed font-semibold tracking-wide select-all ${
                        theme === "light" ? "text-amber-800" : "text-amber-300"
                      }`} 
                      dir="rtl"
                      style={{ fontSize: `${readingFontSize * 1.3}px` }}
                    >
                      {duaOfTheDay.arabic}
                    </p>
                  </div>
                )}

                <div className="space-y-3">
                  <div className={`p-4 rounded-xl border text-left ${
                    theme === "light" ? "bg-white border-slate-200" : "bg-slate-900/30 border-slate-800/20"
                  }`}>
                    <p className={`font-bold mb-1 ${
                      theme === "light" ? "text-slate-500" : "text-slate-400"
                    }`} style={{ fontSize: `${readingFontSize * 0.7}px` }}>উচ্চারণ:</p>
                    <p className={`leading-relaxed font-medium ${
                      theme === "light" ? "text-slate-800" : "text-slate-200"
                    }`} style={{ fontSize: `${readingFontSize}px` }}>
                      {duaOfTheDay.pronunciation}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border text-left ${
                    theme === "light" ? "bg-white border-slate-200" : "bg-slate-900/30 border-slate-800/20"
                  }`}>
                    <p className="text-blue-500 font-bold mb-1" style={{ fontSize: `${readingFontSize * 0.7}px` }}>অর্থ:</p>
                    <p className={`leading-relaxed ${
                      theme === "light" ? "text-slate-700" : "text-slate-300"
                    }`} style={{ fontSize: `${readingFontSize * 0.85}px` }}>
                      {duaOfTheDay.meaning}
                    </p>
                  </div>
                </div>

                <p className={`italic font-mono select-none ${
                  theme === "light" ? "text-slate-400" : "text-slate-500"
                }`} style={{ fontSize: `${readingFontSize * 0.6}px` }}>
                  — {duaOfTheDay.reference}
                </p>
              </div>

              {/* Footer */}
              <div className={`border-t pt-4 flex justify-center shrink-0 ${
                theme === "light" ? "border-slate-200" : "border-slate-800"
              }`}>
                <button
                  onClick={() => speakResponse(`${duaOfTheDay.pronunciation} অর্থ: ${duaOfTheDay.meaning}`)}
                  className="flex items-center justify-center gap-2 px-6 py-2.5 rounded-full bg-amber-500 text-slate-950 font-bold text-xs sm:text-sm hover:bg-amber-400 active:scale-95 transition-all shadow-lg shadow-amber-500/20 cursor-pointer"
                >
                  <Volume2 size={14} />
                  <span>দু'আটি শুনুন</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Dhikr Reading Mode Overlay */}
        <AnimatePresence>
          {isDhikrReadingModeOpen && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.2 }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              className={`absolute inset-0 z-[100] flex flex-col justify-between p-6 transition-colors duration-300 ${
                theme === "light" ? "bg-slate-50 text-slate-900" : "bg-slate-950 text-white"
              }`}
            >
              {/* Header */}
              <div className={`flex items-center justify-between border-b pb-4 shrink-0 ${
                theme === "light" ? "border-slate-200" : "border-slate-800"
              }`}>
                <div className="flex items-center gap-2">
                  <Sparkles size={18} className="text-indigo-500 animate-pulse" />
                  <span className={`text-xs sm:text-sm font-bold ${theme === "light" ? "text-slate-800" : "text-slate-200"}`}>
                    জিকির ও তাসবিহ - রিডিং মোড
                  </span>
                </div>
                
                {/* Font Size Controls & Close */}
                <div className="flex items-center gap-3">
                  <div className={`flex items-center gap-1.5 border rounded-full px-2 py-0.5 sm:px-2.5 sm:py-1 ${
                    theme === "light" ? "bg-slate-100 border-slate-200" : "bg-slate-900 border-slate-800"
                  }`}>
                    <button
                      onClick={() => {
                        setReadingFontSize(prev => Math.max(16, prev - 2));
                        playHapticTap();
                      }}
                      className={`transition-colors cursor-pointer ${
                        theme === "light" ? "text-slate-500 hover:text-slate-800" : "text-slate-400 hover:text-white"
                      }`}
                      title="লেখা ছোট করুন"
                    >
                      <ZoomOut size={14} />
                    </button>
                    <span className={`text-xs font-mono font-bold min-w-8 text-center select-none ${
                      theme === "light" ? "text-slate-700" : "text-slate-300"
                    }`}>
                      {convertToBengaliDigits(readingFontSize)}
                    </span>
                    <button
                      onClick={() => {
                        setReadingFontSize(prev => Math.min(42, prev + 2));
                        playHapticTap();
                      }}
                      className={`transition-colors cursor-pointer ${
                        theme === "light" ? "text-slate-500 hover:text-slate-800" : "text-slate-400 hover:text-white"
                      }`}
                      title="লেখা বড় করুন"
                    >
                      <ZoomIn size={14} />
                    </button>
                  </div>

                  <button
                    onClick={() => {
                      setIsDhikrReadingModeOpen(false);
                      playHapticTap();
                    }}
                    className={`p-1 rounded-full border transition-colors cursor-pointer ${
                      theme === "light" 
                        ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-600 hover:text-slate-900" 
                        : "bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-300 hover:text-white"
                    }`}
                  >
                    <Minimize2 size={14} />
                  </button>
                </div>
              </div>

              {/* Navigation and Indicator - Static outside scroll area for ease of use */}
              <div className={`flex items-center justify-between px-2 py-1.5 border rounded-xl shrink-0 ${
                theme === "light" ? "bg-white border-slate-200" : "bg-slate-900/40 border-slate-800/40"
              }`}>
                <button
                  onClick={() => {
                    setCurrentDhikrIndex(prev => (prev - 1 + DHIKRS.length) % DHIKRS.length);
                    playHapticTap();
                  }}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[10px] sm:text-xs active:scale-95 transition-all cursor-pointer ${
                    theme === "light"
                      ? "bg-indigo-50 text-indigo-600 border-indigo-100 hover:bg-indigo-100"
                      : "bg-indigo-500/10 text-indigo-300 border-indigo-500/15 hover:bg-indigo-500/20"
                  }`}
                >
                  <ChevronLeft size={12} />
                  <span>পূর্ববর্তী</span>
                </button>

                <span className={`text-[10px] sm:text-xs font-mono font-bold ${theme === "light" ? "text-slate-700" : "text-slate-300"}`}>
                  জিকির: {convertToBengaliDigits(currentDhikrIndex + 1)} / {convertToBengaliDigits(DHIKRS.length)}
                </span>

                <button
                  onClick={() => {
                    setCurrentDhikrIndex(prev => (prev + 1) % DHIKRS.length);
                    playHapticTap();
                  }}
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[10px] sm:text-xs active:scale-95 transition-all cursor-pointer ${
                    theme === "light"
                      ? "bg-indigo-50 text-indigo-600 border-indigo-100 hover:bg-indigo-100"
                      : "bg-indigo-500/10 text-indigo-300 border-indigo-500/15 hover:bg-indigo-500/20"
                  }`}
                >
                  <span>পরবর্তী</span>
                  <ChevronRight size={12} />
                </button>
              </div>

              {/* Scrollable Content (Texts & Counter) */}
              <div className="flex-1 overflow-y-auto no-scrollbar py-3 space-y-4 px-1">
                {/* Texts */}
                <div className="space-y-3 text-center">
                  <div className={`p-5 rounded-2xl border ${
                    theme === "light" ? "bg-white border-slate-200" : "bg-slate-900/60 border-slate-800/30"
                  }`}>
                    <p 
                      className={`text-center leading-relaxed font-bold tracking-wide select-all ${
                        theme === "light" ? "text-indigo-800" : "text-indigo-200"
                      }`} 
                      dir="rtl"
                      style={{ fontSize: `${readingFontSize * 1.3}px` }}
                    >
                      {DHIKRS[currentDhikrIndex].arabic}
                    </p>
                    <p 
                      className={`leading-normal font-black mt-3 ${
                        theme === "light" ? "text-slate-800" : "text-slate-200"
                      }`}
                      style={{ fontSize: `${readingFontSize}px` }}
                    >
                      {DHIKRS[currentDhikrIndex].bangla}
                    </p>
                  </div>

                  <div className={`p-4 rounded-xl border text-left space-y-2 ${
                    theme === "light" ? "bg-white border-slate-200" : "bg-slate-900/30 border-slate-800/20"
                  }`}>
                    <p className={`leading-relaxed ${theme === "light" ? "text-slate-700" : "text-slate-300"}`} style={{ fontSize: `${readingFontSize * 0.85}px` }}>
                      <span className="text-indigo-600 font-bold mr-1">অর্থ:</span>
                      {DHIKRS[currentDhikrIndex].meaning}
                    </p>
                    <p className={`leading-relaxed ${theme === "light" ? "text-slate-600" : "text-slate-400"}`} style={{ fontSize: `${readingFontSize * 0.75}px` }}>
                      <span className="text-emerald-600 font-bold mr-1">ফজিলত:</span>
                      {DHIKRS[currentDhikrIndex].benefit}
                    </p>
                  </div>
                </div>

                {/* HUGE Easy-To-Tap Counter Area */}
                <div className="flex flex-col items-center justify-center py-2 shrink-0">
                  <p className={`text-[10px] uppercase font-bold tracking-wider mb-2 ${
                    theme === "light" ? "text-indigo-600" : "text-indigo-400"
                  }`}>সহজে স্পর্শ করে গণনা করুন (Tap Counter)</p>
                  <div className="flex items-center gap-4">
                    {/* Clear Reset */}
                    {dhikrCount > 0 && (
                      <button
                        onClick={() => {
                          setDhikrCount(0);
                          playHapticTap();
                        }}
                        className={`px-3 py-1.5 rounded-xl text-[10px] font-bold transition-all active:scale-95 select-none cursor-pointer border ${
                          theme === "light"
                            ? "bg-red-50 text-red-600 border-red-200 hover:bg-red-100"
                            : "bg-red-500/15 text-red-400 border-red-500/20 hover:bg-red-500/25"
                        }`}
                      >
                        রিসেট
                      </button>
                    )}

                    {/* MASSIVE Tap Target Circle! */}
                    <motion.button
                      whileTap={{ scale: 0.88 }}
                      onClick={() => {
                        setDhikrCount(prev => prev + 1);
                        playHapticTap();
                      }}
                      className="h-32 w-32 sm:h-36 sm:w-36 rounded-full bg-gradient-to-br from-indigo-500 via-indigo-600 to-purple-700 text-white font-mono font-extrabold flex flex-col items-center justify-center shadow-[0_0_25px_rgba(99,102,241,0.5)] border-4 border-indigo-400/40 cursor-pointer active:brightness-110 select-none"
                    >
                      <span className="text-4xl font-black">{convertToBengaliDigits(dhikrCount)}</span>
                      <span className="text-[10px] text-indigo-100 mt-1 font-bold">জিকির করুন</span>
                    </motion.button>
                  </div>
                </div>
              </div>

              {/* Footer Audio */}
              <div className={`border-t pt-3 flex justify-center shrink-0 ${
                theme === "light" ? "border-slate-200" : "border-slate-800"
              }`}>
                <button
                  onClick={() => speakResponse(`${DHIKRS[currentDhikrIndex].bangla}। অর্থ: ${DHIKRS[currentDhikrIndex].meaning}। ফজিলত: ${DHIKRS[currentDhikrIndex].benefit}`)}
                  className="flex items-center justify-center gap-2 px-6 py-2 rounded-full bg-indigo-600 text-white font-bold text-xs sm:text-sm hover:bg-indigo-500 active:scale-95 transition-all shadow-lg shadow-indigo-600/20 cursor-pointer"
                >
                  <Volume2 size={14} />
                  <span>জিকিরটি শুনুন</span>
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Full Quran Reader Overlay */}
        <AnimatePresence>
          {isQuranOpen && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 30 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className={`absolute inset-0 z-[100] flex flex-col justify-between p-4 sm:p-5 transition-colors duration-300 ${
                theme === "light" ? "bg-slate-50 text-slate-900" : "bg-slate-950 text-white"
              }`}
            >
              {/* Header */}
              <div className={`flex items-center justify-between border-b pb-3 shrink-0 ${
                theme === "light" ? "border-slate-200" : "border-slate-800"
              }`}>
                <div className="flex items-center gap-2">
                  <BookOpen size={18} className="text-amber-500 animate-pulse" />
                  <span className={`text-xs sm:text-sm font-bold ${theme === "light" ? "text-slate-800" : "text-slate-200"}`}>
                    {selectedSurah ? `${selectedSurah.id}. ${selectedSurah.english} (${selectedSurah.meaning})` : "পবিত্র কুরআন মাজীদ (Full Quran)"}
                  </span>
                </div>

                <div className="flex items-center gap-2 sm:gap-3">
                  {/* Font Size Controls inside active reading mode */}
                  {selectedSurah && (
                    <div className={`flex items-center gap-1 border rounded-full px-1.5 py-0.5 sm:px-2.5 sm:py-1 ${
                      theme === "light" ? "bg-slate-100 border-slate-200" : "bg-slate-900 border-slate-800"
                    }`}>
                      <button
                        onClick={() => {
                          setReadingFontSize(prev => Math.max(16, prev - 2));
                          playHapticTap();
                        }}
                        className={`p-0.5 transition-colors cursor-pointer ${
                          theme === "light" ? "text-slate-500 hover:text-slate-800" : "text-slate-400 hover:text-white"
                        }`}
                        title="লেখা ছোট করুন"
                      >
                        <ZoomOut size={12} />
                      </button>
                      <span className={`text-[10px] font-mono font-bold min-w-6 text-center select-none ${
                        theme === "light" ? "text-slate-700" : "text-slate-300"
                      }`}>
                        {convertToBengaliDigits(readingFontSize)}
                      </span>
                      <button
                        onClick={() => {
                          setReadingFontSize(prev => Math.min(42, prev + 2));
                          playHapticTap();
                        }}
                        className={`p-0.5 transition-colors cursor-pointer ${
                          theme === "light" ? "text-slate-500 hover:text-slate-800" : "text-slate-400 hover:text-white"
                        }`}
                        title="লেখা বড় করুন"
                      >
                        <ZoomIn size={12} />
                      </button>
                    </div>
                  )}

                  <button
                    onClick={() => {
                      if (selectedSurah) {
                        setSelectedSurah(null);
                        setQuranAyahs([]);
                        setQuranError(null);
                      } else {
                        setIsQuranOpen(false);
                      }
                      playHapticTap();
                    }}
                    className={`p-1.5 rounded-full border transition-colors cursor-pointer text-xs ${
                      theme === "light" 
                        ? "bg-slate-100 hover:bg-slate-200 border-slate-200 text-slate-600 hover:text-slate-900" 
                        : "bg-slate-900 hover:bg-slate-800 border-slate-800 text-slate-300 hover:text-white"
                    }`}
                  >
                    {selectedSurah ? <ChevronLeft size={14} /> : <Minimize2 size={14} />}
                  </button>
                </div>
              </div>

              {/* Sub-Header / Settings inside active reading mode */}
              {selectedSurah && !quranLoading && !quranError && (
                <div className={`flex items-center justify-between py-2 border-b shrink-0 text-[10px] sm:text-xs ${
                  theme === "light" ? "border-slate-200/60" : "border-slate-800/40"
                }`}>
                  <div className="flex items-center gap-1.5 text-slate-500 font-medium">
                    <span>{selectedSurah.type === "Meccan" ? "মক্কী" : "মাদানী"}</span>
                    <span>•</span>
                    <span>{convertToBengaliDigits(selectedSurah.verses)} আয়াত</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <label className="flex items-center gap-1 cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        checked={showPronunciation}
                        onChange={(e) => setShowPronunciation(e.target.checked)}
                        className="accent-amber-500 cursor-pointer h-3 w-3"
                      />
                      <span className={theme === "light" ? "text-slate-600" : "text-slate-300"}>উচ্চারণ</span>
                    </label>
                    <label className="flex items-center gap-1 cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        checked={showBanglaTranslation}
                        onChange={(e) => setShowBanglaTranslation(e.target.checked)}
                        className="accent-amber-500 cursor-pointer h-3 w-3"
                      />
                      <span className={theme === "light" ? "text-slate-600" : "text-slate-300"}>অনুবাদ</span>
                    </label>
                    <label className="flex items-center gap-1 cursor-pointer select-none">
                      <input 
                        type="checkbox" 
                        checked={showEnglishTranslation}
                        onChange={(e) => setShowEnglishTranslation(e.target.checked)}
                        className="accent-amber-500 cursor-pointer h-3 w-3"
                      />
                      <span className={theme === "light" ? "text-slate-600" : "text-slate-300"}>English</span>
                    </label>
                  </div>
                </div>
              )}

              {/* Main Contents */}
              <div className="flex-1 overflow-y-auto no-scrollbar py-3 px-0.5">
                
                {/* VIEW 1: Surah Selection List */}
                {!selectedSurah && (
                  <div className="space-y-3">
                    {/* Search Bar */}
                    <div className="relative">
                      <input
                        type="text"
                        placeholder="সূরা খুঁজুন (যেমন: Fatihah, বাক্বারাহ, ১১২...)"
                        value={quranSearch}
                        onChange={(e) => setQuranSearch(e.target.value)}
                        className={`w-full py-2.5 pl-3.5 pr-8 rounded-xl border text-xs outline-none transition-all ${
                          theme === "light"
                            ? "bg-white border-slate-200 text-slate-800 focus:border-amber-400 focus:ring-1 focus:ring-amber-400"
                            : "bg-slate-900/60 border-slate-800 text-slate-200 focus:border-amber-500 focus:ring-1 focus:ring-amber-500"
                        }`}
                      />
                      {quranSearch && (
                        <button
                          onClick={() => setQuranSearch("")}
                          className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-200 text-xs"
                        >
                          ✕
                        </button>
                      )}
                    </div>

                    {/* Surahs Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[62vh] sm:max-h-[70vh] overflow-y-auto no-scrollbar pb-4">
                      {ALL_SURAHS.filter(s => {
                        const search = quranSearch.toLowerCase();
                        return (
                          s.english.toLowerCase().includes(search) ||
                          s.meaning.toLowerCase().includes(search) ||
                          s.id.toString().includes(search)
                        );
                      }).map((surah) => (
                        <button
                          key={surah.id}
                          onClick={() => fetchSurahVerses(surah)}
                          className={`flex items-center justify-between p-3 rounded-2xl border text-left transition-all hover:scale-[1.01] active:scale-95 cursor-pointer group ${
                            theme === "light"
                              ? "bg-white hover:bg-amber-50/25 border-slate-200/80 hover:border-amber-200"
                              : "bg-slate-900/35 hover:bg-slate-900/70 border-slate-800/60 hover:border-amber-500/30"
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`h-8 w-8 rounded-xl flex items-center justify-center text-xs font-mono font-bold transition-all ${
                              theme === "light"
                                ? "bg-slate-100 text-slate-700 group-hover:bg-amber-100 group-hover:text-amber-700"
                                : "bg-slate-950 text-slate-400 group-hover:bg-amber-500/10 group-hover:text-amber-400"
                            }`}>
                              {convertToBengaliDigits(surah.id)}
                            </div>
                            <div>
                              <p className={`text-xs font-black transition-colors ${
                                theme === "light" ? "text-slate-800 group-hover:text-amber-800" : "text-slate-100 group-hover:text-amber-400"
                              }`}>
                                {surah.english}
                              </p>
                              <p className="text-[10px] text-slate-500 leading-tight">
                                {surah.meaning}
                              </p>
                            </div>
                          </div>

                          <div className="text-right">
                            <p className="text-sm font-semibold text-amber-500" dir="rtl">
                              {surah.name}
                            </p>
                            <p className="text-[8px] text-slate-500">
                              {surah.type === "Meccan" ? "মক্কী" : "মাদানী"} • {convertToBengaliDigits(surah.verses)} আয়াত
                            </p>
                          </div>
                        </button>
                      ))}

                      {ALL_SURAHS.filter(s => {
                        const search = quranSearch.toLowerCase();
                        return (
                          s.english.toLowerCase().includes(search) ||
                          s.meaning.toLowerCase().includes(search) ||
                          s.id.toString().includes(search)
                        );
                      }).length === 0 && (
                        <div className="text-center py-8 text-slate-500 text-xs">
                          কোনো সূরা খুঁজে পাওয়া যায়নি।
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* VIEW 2: Active Surah Reader */}
                {selectedSurah && (
                  <div className="space-y-4">
                    {/* Loading State */}
                    {quranLoading && (
                      <div className="flex flex-col items-center justify-center py-20 space-y-4">
                        <RefreshCw className="animate-spin text-amber-500" size={32} />
                        <p className="text-xs text-slate-500 animate-pulse">সূরাটি লোড হচ্ছে...</p>
                      </div>
                    )}

                    {/* Error State */}
                    {quranError && (
                      <div className="text-center py-16 px-4 space-y-4">
                        <p className="text-xs text-red-500 font-medium">{quranError}</p>
                        <button
                          onClick={() => fetchSurahVerses(selectedSurah)}
                          className="px-4 py-2 rounded-xl bg-amber-500 text-slate-950 font-bold text-xs hover:bg-amber-400 cursor-pointer"
                        >
                          আবার চেষ্টা করুন
                        </button>
                      </div>
                    )}

                    {/* Verses List */}
                    {!quranLoading && !quranError && quranAyahs.length > 0 && (
                      <div className="space-y-4 py-1" onTouchStart={handleTouchStart} onTouchMove={handleTouchMove}>
                        
                        {/* Elegant Basmalah - display for all Surahs except Surah At-Tawbah (id 9) and Surah Al-Fatihah (where it is Verse 1) */}
                        {selectedSurah.id !== 1 && selectedSurah.id !== 9 && selectedSurah.id !== 255 && (
                          <div className="text-center py-3 select-none">
                            <p className="text-xl sm:text-2xl font-semibold text-amber-500 font-serif" dir="rtl">
                              بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ
                            </p>
                            <p className="text-[10px] text-slate-500 mt-1">পরম করুণাময় অসীম দয়ালু আল্লাহর নামে শুরু করছি</p>
                          </div>
                        )}

                        {quranAyahs.map((ayah) => {
                          let arText = ayah.arabic;
                          
                          return (
                            <div
                              key={ayah.numberInSurah}
                              className={`p-4 rounded-2xl border text-center transition-all space-y-3.5 ${
                                theme === "light"
                                  ? "bg-white border-slate-200/80 shadow-[0_1px_3px_rgba(0,0,0,0.02)]"
                                  : "bg-slate-900/35 border-slate-800/40"
                              }`}
                            >
                              {/* Verse Number Indicator */}
                              <div className="flex items-center justify-between text-[9px] font-mono font-bold text-slate-500 border-b pb-1.5 border-slate-800/10">
                                <span className="flex items-center gap-1 bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded-full">
                                  {selectedSurah.id === 255 ? "আয়াতুল কুরসী (বাক্বারাহ: ২৫৫)" : `আয়াত ${convertToBengaliDigits(ayah.numberInSurah)}`}
                                </span>
                                
                                <button
                                  onClick={() => {
                                    speakResponse(ayah.bangla);
                                    playHapticTap();
                                  }}
                                  className="flex items-center gap-1 text-slate-400 hover:text-amber-500 cursor-pointer transition-all"
                                  title="আয়াতটির অনুবাদ শুনুন"
                                >
                                  <Volume2 size={10} />
                                  <span>অনুবাদ শুনুন</span>
                                </button>
                              </div>

                              {/* Arabic Text */}
                              <p
                                className="text-right leading-relaxed font-semibold select-all font-serif py-1 text-amber-500"
                                dir="rtl"
                                style={{ fontSize: `${readingFontSize * 1.3}px`, lineHeight: "1.8" }}
                              >
                                {arText}
                              </p>

                              {/* Bengali Pronunciation */}
                              {showPronunciation && ayah.pronunciation && (
                                <p
                                  className="text-left leading-relaxed font-medium text-emerald-600 dark:text-emerald-400"
                                  style={{ fontSize: `${readingFontSize * 0.95}px` }}
                                >
                                  <span className="text-[10px] font-bold opacity-60 mr-1 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 px-1.5 py-0.5 rounded">উচ্চারণ</span>
                                  {ayah.pronunciation}
                                </p>
                              )}

                              {/* Bengali Translation */}
                              {showBanglaTranslation && ayah.bangla && (
                                <p
                                  className={`text-left leading-relaxed ${
                                    theme === "light" ? "text-slate-800" : "text-slate-200"
                                  }`}
                                  style={{ fontSize: `${readingFontSize * 0.9}px` }}
                                >
                                  {ayah.bangla}
                                </p>
                              )}

                              {/* English Translation */}
                              {showEnglishTranslation && ayah.english && (
                                <p
                                  className="text-left leading-relaxed text-slate-400"
                                  style={{ fontSize: `${readingFontSize * 0.8}px` }}
                                >
                                  {ayah.english}
                                </p>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Footer */}
              <div className={`border-t pt-3 flex justify-between items-center shrink-0 text-[10px] sm:text-xs ${
                theme === "light" ? "border-slate-200" : "border-slate-800"
              }`}>
                <span className="text-slate-500">পবিত্র আল-কুরআন • অনুবাদসহ পঠন</span>
                <button
                  onClick={() => {
                    setSelectedSurah(null);
                    setQuranAyahs([]);
                    setQuranError(null);
                    setIsQuranOpen(false);
                    playHapticTap();
                  }}
                  className="px-4 py-1.5 rounded-xl bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 cursor-pointer text-xs"
                >
                  বন্ধ করুন
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Full-Screen Calling Simulator Overlay */}
        <AnimatePresence>
          {activeCallType && (
            <motion.div
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ type: "spring", stiffness: 260, damping: 28 }}
              className="fixed inset-0 z-[100] flex flex-col bg-slate-950 text-white select-none overflow-hidden"
            >
              {/* Subtle pulsing ambient background glow matching call status */}
              <div className="absolute inset-0 bg-radial-gradient from-blue-900/20 via-transparent to-transparent pointer-events-none opacity-50 animate-pulse"></div>

              {/* Call Header */}
              <div className="pt-14 pb-4 px-6 text-center z-10">
                <span className="inline-flex items-center gap-1 px-3 py-1 bg-white/10 rounded-full text-[10px] font-bold tracking-widest uppercase mb-4 text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-ping"></span>
                  {activeCallType === "video" ? "ভিডিও কল" : "অডিও কল"}
                </span>
                
                <h2 className="text-2xl font-black tracking-tight mt-1">ইউসুফ আলী</h2>
                <p className="text-xs text-slate-400 mt-1 font-bold">বড় ছেলে (সৌদি আরব থেকে)</p>
                
                {callState === "ringing" ? (
                  <p className="text-sm text-blue-400 animate-pulse font-extrabold mt-3.5">কল করা হচ্ছে...</p>
                ) : (
                  <p className="text-sm text-emerald-400 font-mono font-bold mt-3.5 tracking-wider bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full inline-block">
                    {formatDuration(callDuration)}
                  </p>
                )}
              </div>

              {/* Call Body */}
              <div className="flex-1 flex flex-col items-center justify-center relative z-10 px-6">
                
                {/* Video Call Interface */}
                {activeCallType === "video" && (
                  <div className="w-full h-full max-h-[380px] rounded-3xl bg-slate-900/60 border border-white/[0.08] relative overflow-hidden flex items-center justify-center shadow-2xl">
                    
                    {/* Remote Simulated Video: Yousuf Ali smiling landscape */}
                    {callState === "connected" ? (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-indigo-950/60 to-slate-950/80">
                        {/* Beautiful generated avatar card */}
                        <div className="relative mb-4">
                          <div className="absolute -inset-4 bg-gradient-to-tr from-indigo-500 to-cyan-400 rounded-full blur-xl opacity-40 animate-pulse"></div>
                          <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-indigo-600 via-indigo-500 to-cyan-400 p-[2.5px] relative z-10 shadow-lg">
                            <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center font-black text-2xl text-cyan-400">
                              YA
                            </div>
                          </div>
                          <span className="absolute bottom-0 right-1 h-5 w-5 rounded-full bg-emerald-500 border-2 border-slate-950 flex items-center justify-center text-[10px] font-bold z-20">✓</span>
                        </div>
                        <h3 className="text-base font-bold">ইউসুফ আলী (সৌদি আরব)</h3>
                        
                        {/* Real-time Dynamic Call Dialog Subtitles */}
                        <div className="mt-3.5 mx-auto max-w-[260px] w-full text-center z-20">
                          {isProcessing ? (
                            <div className="px-3 py-2 bg-blue-500/10 border border-blue-500/20 rounded-2xl animate-pulse">
                              <p className="text-[9px] text-blue-400 font-bold tracking-wider uppercase mb-0.5">ইউসুফ আলী</p>
                              <p className="text-[11px] text-slate-300 font-bold">ইউসুফ ভাবছে ও উত্তর গোছাচ্ছে...</p>
                            </div>
                          ) : isSpeaking ? (
                            <div className="px-3 py-2 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
                              <p className="text-[9px] text-emerald-400 font-bold tracking-wider uppercase mb-0.5">ইউসুফ বলছেন...</p>
                              <p className="text-[11px] text-slate-200 font-extrabold leading-relaxed max-h-[80px] overflow-y-auto">
                                {messages[messages.length - 1]?.content}
                              </p>
                            </div>
                          ) : isListening ? (
                            <div className="px-3 py-2 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl">
                              <p className="text-[9px] text-indigo-400 font-bold tracking-wider uppercase mb-0.5">ইউসুফ শুনছে...</p>
                              <p className="text-[11px] text-indigo-300 font-black tracking-wide animate-pulse">আব্বা, আপনি কিছু বলুন, আমি শুনছি...</p>
                            </div>
                          ) : (
                            <div className="px-3 py-2 bg-white/5 border border-white/10 rounded-2xl">
                              <p className="text-[9px] text-slate-400 font-bold tracking-wider uppercase mb-0.5">ইউসুফ লাইনে আছেন</p>
                              <p className="text-[11px] text-slate-300 font-bold">আব্বা, কথা বলতে থাকুন...</p>
                            </div>
                          )}
                        </div>
                        
                        {/* Sound equalizer bars */}
                        <div className="flex items-end gap-1 h-6 mt-4">
                          <span className="w-1 bg-emerald-500 rounded animate-[bounce_1.2s_infinite] h-4"></span>
                          <span className="w-1 bg-emerald-500 rounded animate-[bounce_0.8s_infinite] h-8"></span>
                          <span className="w-1 bg-emerald-500 rounded animate-[bounce_1s_infinite] h-6"></span>
                          <span className="w-1 bg-emerald-500 rounded animate-[bounce_1.4s_infinite] h-3"></span>
                          <span className="w-1 bg-emerald-500 rounded animate-[bounce_0.9s_infinite] h-7"></span>
                        </div>
                      </div>
                    ) : (
                      <div className="text-center p-6">
                        <div className="w-20 h-20 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-4 animate-pulse">
                          <Video size={32} className="text-slate-500" />
                        </div>
                        <p className="text-sm text-slate-500 font-medium">ক্যামেরা সংযোগ হচ্ছে...</p>
                      </div>
                    )}

                    {/* Local Camera Picture-in-Picture window simulating Abba's view */}
                    {callState === "connected" && (
                      <div className="absolute bottom-4 right-4 w-28 h-40 rounded-2xl bg-black border border-white/20 shadow-2xl overflow-hidden z-20">
                        <video 
                          ref={localVideoRef} 
                          autoPlay 
                          playsInline 
                          muted 
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute bottom-1.5 left-1.5 px-1.5 py-0.5 bg-black/60 rounded-md text-[8px] font-bold text-slate-300">আপনি</span>
                      </div>
                    )}
                  </div>
                )}

                {/* Audio Call Interface */}
                {activeCallType === "audio" && (
                  <div className="flex flex-col items-center">
                    <div className="relative mb-6">
                      {/* Equalizer Wave / Glowing Circles around Yousuf's Avatar */}
                      <AnimatePresence>
                        {callState === "connected" && (
                          <>
                            <motion.div 
                              initial={{ scale: 0.8, opacity: 0.5 }}
                              animate={{ scale: 1.8, opacity: 0 }}
                              exit={{ scale: 0.8, opacity: 0 }}
                              transition={{ repeat: Infinity, duration: 2, ease: "easeOut" }}
                              className="absolute inset-0 rounded-full bg-emerald-500/20"
                            />
                            <motion.div 
                              initial={{ scale: 0.8, opacity: 0.4 }}
                              animate={{ scale: 1.4, opacity: 0 }}
                              exit={{ scale: 0.8, opacity: 0 }}
                              transition={{ repeat: Infinity, duration: 2, delay: 0.6, ease: "easeOut" }}
                              className="absolute inset-0 rounded-full bg-teal-500/25"
                            />
                          </>
                        )}
                      </AnimatePresence>

                      <div className={`w-32 h-32 rounded-full bg-gradient-to-tr from-emerald-600 via-teal-500 to-cyan-400 p-[3px] relative z-10 shadow-2xl transition-all duration-500 ${
                        callState === "ringing" ? "scale-95 animate-pulse" : "scale-105"
                      }`}>
                        <div className="w-full h-full rounded-full bg-slate-950 flex items-center justify-center font-black text-4xl text-emerald-400">
                          YA
                        </div>
                      </div>
                    </div>

                    <h3 className="text-lg font-bold text-white">ইউসুফ আলী</h3>
                    <p className="text-xs text-slate-400 mt-1">সৌদি আরব</p>
                    
                    {callState === "connected" && (
                      <div className="mt-6 mx-auto max-w-[280px] w-full text-center z-20">
                        {isProcessing ? (
                          <div className="px-4 py-3 bg-blue-500/10 border border-blue-500/20 rounded-2xl animate-pulse">
                            <p className="text-[10px] text-blue-400 font-bold tracking-wider uppercase mb-1">ইউসুফ আলী</p>
                            <p className="text-xs text-slate-300 font-bold">ইউসুফ ভাবছে ও উত্তর গোছাচ্ছে...</p>
                          </div>
                        ) : isSpeaking ? (
                          <div className="px-4 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-2xl">
                            <p className="text-[10px] text-emerald-400 font-bold tracking-wider uppercase mb-1">ইউসুফ বলছেন...</p>
                            <p className="text-xs text-slate-200 font-extrabold leading-relaxed max-h-[120px] overflow-y-auto">
                              {messages[messages.length - 1]?.content}
                            </p>
                          </div>
                        ) : isListening ? (
                          <div className="px-4 py-3 bg-indigo-500/10 border border-indigo-500/20 rounded-2xl">
                            <p className="text-[10px] text-indigo-400 font-bold tracking-wider uppercase mb-1">ইউসুফ শুনছে...</p>
                            <p className="text-xs text-indigo-300 font-black tracking-wide animate-pulse">আব্বা, আপনি কিছু বলুন, আমি শুনছি...</p>
                          </div>
                        ) : (
                          <div className="px-4 py-3 bg-white/5 border border-white/10 rounded-2xl">
                            <p className="text-[10px] text-slate-400 font-bold tracking-wider uppercase mb-1">ইউসুফ লাইনে আছেন</p>
                            <p className="text-xs text-slate-300 font-bold">আব্বা, কথা বলতে থাকুন...</p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                )}

              </div>

              {/* Call Controls Footer */}
              <div className="pb-16 pt-6 px-8 z-10">
                <div className="flex items-center justify-center gap-8">
                  {/* Mute Button */}
                  <button 
                    onClick={() => { playHapticTap(); }}
                    className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/15 text-slate-300 flex items-center justify-center transition-colors cursor-pointer border border-white/5"
                    title="মিউট করুন"
                    type="button"
                  >
                    <MicOff size={18} />
                  </button>

                  {/* Red End Call Button */}
                  <button 
                    onClick={endCallSimulation}
                    className="w-16 h-16 rounded-full bg-red-600 hover:bg-red-500 text-white flex items-center justify-center transition-all cursor-pointer shadow-[0_0_25px_rgba(220,38,38,0.45)] hover:scale-105 active:scale-95 border-2 border-red-500"
                    title="কল কেটে দিন"
                    type="button"
                  >
                    <PhoneOff size={24} className="rotate-0" />
                  </button>

                  {/* Speaker Button */}
                  <button 
                    onClick={() => { playHapticTap(); }}
                    className="w-12 h-12 rounded-full bg-white/10 hover:bg-white/15 text-slate-300 flex items-center justify-center transition-colors cursor-pointer border border-white/5"
                    title="স্পিকার চালু করুন"
                    type="button"
                  >
                    <Volume2 size={18} />
                  </button>
                </div>

                <div className="text-center mt-6">
                  <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
                    সুরক্ষিত শেষ-থেকে-শেষ এনক্রিপশন
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>



      </div>
    </div>
  );
}
