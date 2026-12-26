// ajke-school-khola — 2027 school calendar data + date logic.
// Data: Ministry of Education (Secondary and Higher Education Division)
// holiday list for government and private lower-secondary, secondary,
// higher-secondary, undergraduate and postgraduate institutions,
// published 21 December 2026, corrected 23 December 2026.
// Checked 26 December 2026 against the ministry list as reported by
// aski.study/school/holidays and Prothom Alo (21/23 Dec 2026 reports).
(function (root, factory) {
  if (typeof module === "object" && module.exports) module.exports = factory();
  else root.SchoolCalendar = factory();
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  var CALENDAR = {
    year: 2027,
    published: "2026-12-21",
    corrected: "2026-12-23",
    checked: "2026-12-26",
    // Friday (5) and Saturday (6) are the weekly holidays.
    weekend: [5, 6],
    breaks: [
      { id: "ramadan-eid-fitr", start: "2027-02-24", end: "2027-03-13", moon: true,
        bn: "রমজান ও ঈদুল ফিতরের ছুটি", en: "Ramadan and Eid-ul-Fitr break" },
      { id: "eid-azha-summer", start: "2027-05-15", end: "2027-05-27", moon: true,
        bn: "ঈদুল আজহা ও গ্রীষ্মের ছুটি", en: "Eid-ul-Azha and summer break" },
      { id: "durga-puja", start: "2027-10-07", end: "2027-10-11", moon: false,
        bn: "দুর্গাপূজার ছুটি", en: "Durga Puja break" },
      { id: "winter", start: "2027-12-14", end: "2027-12-28", moon: false,
        bn: "শীতকালীন ছুটি (বিজয় দিবস ও বড়দিনসহ)", en: "Winter break (with Victory Day and Christmas)" }
    ],
    oneDay: [
      { date: "2027-01-06", moon: true,  bn: "শব-ই-মেরাজ", en: "Shab-e-Meraj" },
      { date: "2027-01-24", moon: true,  bn: "শব-ই-বরাত", en: "Shab-e-Barat" },
      { date: "2027-02-11", moon: false, bn: "সরস্বতী পূজা", en: "Saraswati Puja" },
      { date: "2027-02-21", moon: false, bn: "শহিদ দিবস ও আন্তর্জাতিক মাতৃভাষা দিবস", en: "Shaheed Day and International Mother Language Day" },
      { date: "2027-03-22", moon: false, bn: "দোলযাত্রা", en: "Dol Jatra" },
      { date: "2027-03-28", moon: false, bn: "ইস্টার সানডে", en: "Easter Sunday" },
      { date: "2027-04-12", moon: false, bn: "বৈসাবি", en: "Baisabi" },
      { date: "2027-04-13", moon: false, bn: "চৈত্রসংক্রান্তি", en: "Chaitra Sankranti" },
      { date: "2027-04-14", moon: false, bn: "বাংলা নববর্ষ", en: "Bangla New Year" },
      { date: "2027-06-16", moon: true,  bn: "আশুরা", en: "Ashura" },
      { date: "2027-07-28", moon: false, bn: "আখেরি চাহার সোম্বা", en: "Akhiri Chahar Somba" },
      { date: "2027-08-05", moon: false, bn: "জুলাই গণ-অভ্যুত্থান দিবস", en: "July Mass Uprising Day" },
      { date: "2027-08-15", moon: true,  bn: "ঈদে মিলাদুন্নবী", en: "Eid-e-Miladunnabi" },
      { date: "2027-08-25", moon: false, bn: "জন্মাষ্টমী", en: "Janmashtami" },
      { date: "2027-09-13", moon: false, bn: "ফাতেহা-ই-ইয়াজদাহম", en: "Fateha-i-Yazdaham" },
      { date: "2027-10-14", moon: false, bn: "লক্ষ্মীপূজা ও প্রবারণা পূর্ণিমা", en: "Lakshmi Puja and Prabarana Purnima" },
      { date: "2027-10-28", moon: false, bn: "শ্যামাপূজা", en: "Shyama Puja" },
      { date: "2027-11-07", moon: false, bn: "জাতীয় বিপ্লব ও সংহতি দিবস", en: "National Revolution and Solidarity Day" }
    ],
    exams: [
      { start: "2027-06-24", end: null, bn: "অর্ধবার্ষিক ও প্রাক-নির্বাচনি পরীক্ষা শুরু", en: "Half-yearly and pre-test exams begin",
        noteBn: "শেষের তারিখ নিয়ে প্রতিবেদনে মতভেদ আছে (১১ বা ২২ জুলাই) — নিজের স্কুলের রুটিনই শেষ কথা।",
        noteEn: "Reports disagree on the last day (11 or 22 July) — your school routine decides." },
      { start: "2027-10-13", end: "2027-11-01", bn: "নির্বাচনি পরীক্ষা", en: "Test exam" },
      { start: "2027-11-18", end: "2027-12-05", bn: "বার্ষিক পরীক্ষা", en: "Annual exam" }
    ]
  };

  function parseISO(iso) {
    var p = iso.split("-").map(Number);
    return Date.UTC(p[0], p[1] - 1, p[2]);
  }
  function toISO(ms) {
    var d = new Date(ms);
    var m = String(d.getUTCMonth() + 1).padStart(2, "0");
    var day = String(d.getUTCDate()).padStart(2, "0");
    return d.getUTCFullYear() + "-" + m + "-" + day;
  }
  var DAY = 86400000;

  // Today's date in Asia/Dhaka as YYYY-MM-DD, whatever the device zone is.
  function dhakaToday(now) {
    var parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Asia/Dhaka", year: "numeric", month: "2-digit", day: "2-digit"
    }).formatToParts(now || new Date());
    var get = function (t) { return parts.find(function (p) { return p.type === t; }).value; };
    return get("year") + "-" + get("month") + "-" + get("day");
  }

  function breakOn(iso) {
    return CALENDAR.breaks.find(function (b) { return iso >= b.start && iso <= b.end; }) || null;
  }
  function oneDayOn(iso) {
    return CALENDAR.oneDay.find(function (h) { return h.date === iso; }) || null;
  }
  function isWeekend(iso) {
    return CALENDAR.weekend.indexOf(new Date(parseISO(iso)).getUTCDay()) !== -1;
  }

  // status: "open" | "weekend" | "holiday" | "break" | "before" | "after"
  function statusOn(iso) {
    if (iso < CALENDAR.year + "-01-01") return { status: "before" };
    if (iso > CALENDAR.year + "-12-31") return { status: "after" };
    var b = breakOn(iso);
    if (b) return { status: "break", entry: b };
    var h = oneDayOn(iso);
    if (h) return { status: "holiday", entry: h };
    if (isWeekend(iso)) return { status: "weekend" };
    return { status: "open" };
  }

  function nextSchoolDay(iso) {
    var ms = parseISO(iso);
    for (var i = 1; i <= 60; i++) {
      var cand = toISO(ms + i * DAY);
      if (cand > CALENDAR.year + "-12-31") return null;
      if (statusOn(cand).status === "open") return cand;
    }
    return null;
  }

  function nextBreak(iso) {
    for (var i = 0; i < CALENDAR.breaks.length; i++) {
      var b = CALENDAR.breaks[i];
      if (iso < b.start) {
        return { entry: b, daysUntil: Math.round((parseISO(b.start) - parseISO(iso)) / DAY) };
      }
      if (iso <= b.end) return { entry: b, daysUntil: 0 };
    }
    return null;
  }

  return {
    CALENDAR: CALENDAR, dhakaToday: dhakaToday, statusOn: statusOn,
    nextSchoolDay: nextSchoolDay, nextBreak: nextBreak,
    isWeekend: isWeekend, parseISO: parseISO, toISO: toISO
  };
});
