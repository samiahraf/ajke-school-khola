"use strict";
(function () {
  var C = window.SchoolCalendar;
  var lang = "bn";
  var today = C.dhakaToday();

  var T = {
    bn: {
      title: "আজকে স্কুল খোলা?", toggle: "English",
      open: "আজ স্কুল খোলা", closed: "আজ স্কুল বন্ধ",
      weekend: "সাপ্তাহিক ছুটি (শুক্র–শনি)",
      before: "২০২৭ সালের তালিকা ১ জানুয়ারি থেকে শুরু",
      beforeReason: "এই কার্ডে শুধু ২০২৭ সালের ছুটির তালিকা আছে।",
      after: "২০২৮ সালের তালিকা এখনো প্রকাশ হয়নি",
      afterReason: "নতুন তালিকা এলে এই কার্ড হালনাগাদ হবে। অনুমান করে কিছু বলা হবে না।",
      moon: "চাঁদ দেখার ওপর নির্ভরশীল — তারিখ একদিন বদলাতে পারে।",
      nextSchool: function (d) { return "পরের স্কুলের দিন: " + d; },
      noNextSchool: "এই বছরে আর স্কুলের দিন বাকি নেই।",
      breakIn: function (n, name) { return "পরের লম্বা ছুটি (" + name + ") শুরু হতে বাকি " + n + " দিন।"; },
      breakNow: function (name, end) { return "এখন চলছে: " + name + " — শেষ " + end + "।"; },
      scope: "এই তালিকা ষষ্ঠ শ্রেণি থেকে মাস্টার্স পর্যন্ত প্রতিষ্ঠানের জন্য। প্রাথমিক বিদ্যালয় ও মাদ্রাসার তালিকা আলাদা। নিজের স্কুলের নোটিশই শেষ কথা।",
      stamp: "তথ্য: শিক্ষা মন্ত্রণালয়ের ২০২৭ সালের ছুটির তালিকা (প্রকাশ ২১ ডিসেম্বর ২০২৬, সংশোধন ২৩ ডিসেম্বর ২০২৬)। যাচাই: ২৬ ডিসেম্বর ২০২৬।",
      breaks: "লম্বা ছুটি", oneday: "এক দিনের ছুটি", exams: "পরীক্ষা",
      foot: "কোনো হিসাব, লোকেশন বা তথ্য সংগ্রহ নেই। একবার খুললে অফলাইনেও চলে।"
    },
    en: {
      title: "Is school open today?", toggle: "বাংলা",
      open: "School is open today", closed: "School is closed today",
      weekend: "Weekly holiday (Friday–Saturday)",
      before: "The 2027 list starts on 1 January",
      beforeReason: "This card only carries the 2027 holiday list.",
      after: "The 2028 list is not published yet",
      afterReason: "This card will be updated when the new list comes. Nothing is guessed.",
      moon: "Depends on moon sighting — the date can move by a day.",
      nextSchool: function (d) { return "Next school day: " + d; },
      noNextSchool: "No school days left this year.",
      breakIn: function (n, name) { return "Next long break (" + name + ") starts in " + n + " day" + (n === 1 ? "" : "s") + "."; },
      breakNow: function (name, end) { return "Now running: " + name + " — ends " + end + "."; },
      scope: "This list covers Class 6 to Master's level institutions. Primary schools and madrasas have their own lists. Your own school notice wins over this card.",
      stamp: "Data: Ministry of Education 2027 holiday list (published 21 December 2026, corrected 23 December 2026). Checked 26 December 2026.",
      breaks: "Long breaks", oneday: "One-day holidays", exams: "Exams",
      foot: "No account, no location, no data collection. Works offline after the first open."
    }
  };

  function fmt(iso) {
    return new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-GB", {
      timeZone: "UTC", weekday: "long", day: "numeric", month: "long", year: "numeric"
    }).format(new Date(C.parseISO(iso)));
  }
  function fmtShort(iso) {
    return new Intl.DateTimeFormat(lang === "bn" ? "bn-BD" : "en-GB", {
      timeZone: "UTC", day: "numeric", month: "short"
    }).format(new Date(C.parseISO(iso)));
  }
  function el(id) { return document.getElementById(id); }

  function render() {
    var t = T[lang];
    document.documentElement.lang = lang;
    el("title").textContent = t.title;
    el("lang").textContent = t.toggle;
    el("date-line").textContent = fmt(today);

    var s = C.statusOn(today);
    var verdict = el("verdict"), reason = el("reason"), moon = el("moon");
    moon.hidden = true;
    if (s.status === "open") {
      verdict.textContent = t.open; verdict.className = "open"; reason.textContent = "";
    } else if (s.status === "before") {
      verdict.textContent = t.before; verdict.className = ""; reason.textContent = t.beforeReason;
    } else if (s.status === "after") {
      verdict.textContent = t.after; verdict.className = ""; reason.textContent = t.afterReason;
    } else {
      verdict.textContent = t.closed; verdict.className = "closed";
      reason.textContent = s.status === "weekend" ? t.weekend : s.entry[lang];
      if (s.entry && s.entry.moon) { moon.textContent = t.moon; moon.hidden = false; }
    }

    var ns = s.status === "after" ? null : C.nextSchoolDay(today < "2027-01-01" ? "2026-12-31" : today);
    el("next-school").textContent = ns ? t.nextSchool(fmt(ns)) : t.noNextSchool;

    var nb = C.nextBreak(today);
    el("next-break").textContent = !nb ? "" :
      nb.daysUntil === 0 ? t.breakNow(nb.entry[lang], fmtShort(nb.entry.end))
                         : t.breakIn(nb.daysUntil, nb.entry[lang]);

    el("scope").textContent = t.scope;
    el("stamp").textContent = t.stamp;
    el("breaks-title").textContent = t.breaks;
    el("oneday-title").textContent = t.oneday;
    el("exams-title").textContent = t.exams;
    el("foot").textContent = t.foot;

    function fill(id, items, when) {
      var ul = el(id); ul.innerHTML = "";
      items.forEach(function (it) {
        var li = document.createElement("li");
        var end = it.end || it.date;
        if (end < today) li.className = "past";
        var name = document.createElement("span");
        name.textContent = it[lang] + (it.moon ? " ☾" : "");
        var w = document.createElement("span");
        w.className = "when"; w.textContent = when(it);
        li.appendChild(name); li.appendChild(w); ul.appendChild(li);
        var note = lang === "bn" ? it.noteBn : it.noteEn;
        if (note) {
          var nli = document.createElement("li");
          nli.textContent = note; ul.appendChild(nli);
        }
      });
    }
    fill("breaks", C.CALENDAR.breaks, function (b) { return fmtShort(b.start) + " – " + fmtShort(b.end); });
    fill("oneday", C.CALENDAR.oneDay, function (h) { return fmtShort(h.date); });
    fill("exams", C.CALENDAR.exams, function (e) {
      return e.end ? fmtShort(e.start) + " – " + fmtShort(e.end) : fmtShort(e.start);
    });
  }

  el("lang").addEventListener("click", function () {
    lang = lang === "bn" ? "en" : "bn";
    render();
  });
  render();

  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    navigator.serviceWorker.register("sw.js").catch(function () {});
  }
})();
