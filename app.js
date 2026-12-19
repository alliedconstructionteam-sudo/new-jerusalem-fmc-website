// Church details are kept here so they can be updated without changing the page layout.
const CONFIG = {
  email: "newjerusalemfmc@gmail.com",
  // Cash App cashtag for donations (without the $). Test with a $1 gift after any change.
  cashTag: "lisasenorbert",
  // Optional: paste the church's Zeffy (or other card) donation link here to show a "Give by card" button.
  zeffyUrl: "",
  playlists: {
    sermons: "PLX5k0JrjGJhRvfCf0if80IdeGpnhINOqN",
    worship: "PLX5k0JrjGJhR7z2M56YM1SGHI01VVaCIk",
  },
  // This choir performance is in the YouTube sermons playlist by mistake.
  excludedVideos: {
    sermons: ["H68rJ0SxMFU"]
  },
  startIndexes: {
    sermons: 1,
    worship: 3
  }
};

const COPY = {
  sw: {
    skip:"Ruka hadi yaliyomo",navWorship:"Ibada",navVisit:"Tembelea",navMinistries:"Huduma",navAbout:"Kuhusu",navGive:"Toa",
    aboutEyebrow:"Hadithi yetu",aboutTitle:"Imani, ibada na jumuiya huko Dayton",aboutText:"New Jerusalem Free Methodist Church ni familia ya kanisa huko Dayton. Tunakutana kila Jumapili, hasa kwa Kiswahili, ili kuabudu, kujifunza Neno na kukua pamoja katika imani.",aboutWorshipTitle:"Ibada kwa Kiswahili",aboutWorshipText:"Ibada yetu ya Jumapili huanza saa 10:00 asubuhi. Wageni wanakaribishwa kujiunga nasi.",aboutWordTitle:"Mahubiri na mafundisho",aboutWordText:"Kumbukumbu zetu za mtandaoni zinashiriki ujumbe na mafundisho kutoka kanisani.",aboutChoirTitle:"Kwaya na sifa",aboutChoirText:"Nyimbo za kwaya, sifa na maabudu ni sehemu ya maisha yetu ya pamoja ya kanisa.",aboutConnectEyebrow:"Endelea kuungana nasi",aboutConnectTitle:"Fuata maisha ya kanisa mtandaoni",aboutConnectText:"Tazama mahubiri na ibada kwenye YouTube, au fuatilia picha na masasisho kwenye Instagram.",
    eyebrow:"Kanisa la New Jerusalem · Dayton, Ohio",heroTitle:"Karibu katika familia ya kanisa",heroText:"New Jerusalem Free Methodist Church hukutana kila Jumapili saa 10:00 asubuhi. Ibada hufanyika hasa kwa Kiswahili.",heroVideoKicker:"Ujumbe wa hivi karibuni",heroVideoCta:"Tazama kwenye YouTube",heroPrimary:"Tazama ibada",heroSecondary:"Panga ziara",
    serviceLabel:"Ibada ya Jumapili",serviceTime:"Jumapili · 10:00 asubuhi",languageLabel:"Lugha",serviceLanguage:"Hasa kwa Kiswahili",locationLabel:"Tupate",
    worshipEyebrow:"Ibada na Neno",worshipTitle:"Tushiriki pamoja",worshipIntro:"Tazama mahubiri, sifa na maabudu, pamoja na nyimbo za kwaya kutoka kanisani kwetu.",playerLabel:"Ujumbe na ibada",youtubeLink:"Fungua YouTube",tabSermons:"Mahubiri",tabWorship:"Sifa, Maabudu na Kwaya",recentVideos:"Video mpya",noteKicker:"Karibu kuabudu",noteQuote:"“Tazama, nalifanya vitu vyote kuwa vipya.”",noteRef:"Ufunuo 21:5",noteText:"Video za hivi karibuni zinaonekana hapa. Chagua orodha ya mahubiri au sifa na maabudu.",noteCta:"Njoo uabudu nasi",
    visitEyebrow:"Ziara yako ya kwanza",visitTitle:"Tutafurahi kukuona",visitText:"Karibu kuabudu nasi Jumapili saa 10:00 asubuhi. Ibada hufanyika hasa kwa Kiswahili. Anwani na maelekezo yako hapa chini.",visitWhen:"Jumapili saa 10:00 asubuhi",visitWhenSub:"Ibada ya pamoja kila wiki",directions:"Pata maelekezo",visitCardEyebrow:"Tunakusikiliza",visitCardTitle:"Panga ziara",visitCardText:"Tuma ujumbe kabla ya ziara yako. Programu yako ya barua pepe itafunguka ili ututumie ujumbe.",nameLabel:"Jina lako",contactLabel:"Barua pepe au simu",dateLabel:"Tarehe unayotarajia kutembelea",sendVisit:"Tuma ujumbe",mailNote:"Ujumbe utafunguka kwenye programu yako ya barua pepe.",
    ministriesEyebrow:"Maisha ya kanisa",ministriesTitle:"Ungana nasi katika maisha ya kanisa",ministriesIntro:"Uliza kuhusu kwaya, vikundi vya wanaume na wanawake, vijana, na funzo la Biblia.",ministryChoir:"Kwaya",ministryChoirText:"Tumsifu Mungu kwa sauti na nyimbo.",ministryMen:"Ushirika wa Wanaume",ministryMenText:"Urafiki, maombi, na kutiana moyo.",ministryWomen:"Ushirika wa Wanawake",ministryWomenText:"Ushirika na kujengana katika imani.",ministryYouth:"Vijana",ministryYouthText:"Kizazi kipya kikue katika imani na kusudi.",ministryBible:"Funzo la Biblia",ministryBibleText:"Kujifunza Neno na kutembea pamoja.",ministryFootnote:"Ratiba za vikundi zinaweza kubadilika. Tafadhali uliza wakati wa ibada ya Jumapili.",
    prayerEyebrow:"Tuko pamoja",prayerTitle:"Tunaweza kukuombea?",prayerText:"Andika ujumbe wako. Programu yako ya barua pepe itafunguka ikiwa na ombi lako tayari kutumwa kwa kanisa.",prayerLabel:"Ombi lako la maombi",confidential:"Ningependa kanisa lishughulikie ombi hili kwa faragha.",sendPrayer:"Shiriki ombi",prayerMailNote:"Tovuti haihifadhi ombi lako. Barua pepe yako itafunguka; tuma tu taarifa unazojisikia huru kushiriki kwa barua pepe.",giveEyebrow:"Toa kwa furaha",giveTitle:"Saidia huduma yetu ikue",giveText:"Kila mchango unaunga mkono kanisa letu na huduma yake.",giveButton:"Jinsi ya kutoa",footerWelcome:"Tunaleta mioyo kwa Yesu",
    namePlaceholder:"Andika jina lako",contactPlaceholder:"Jinsi ya kukufikia",prayerPlaceholder:"Andika ombi lako hapa…",mailLaunch:"Barua pepe yako inafunguka ikiwa tayari imewekwa.",mailMissing:"Hatujaweza kufungua barua pepe. Wasiliana na kanisa moja kwa moja.",
    giveHeroEyebrow:"Karibu kutoa",giveHeroTitle:"Toa kwa moyo wa shukrani",giveHeroText:"Asante kwa kuunga mkono kanisa na huduma yake.",givePanelTitle:"Ukarimu wako una maana",giveVerse:"“Mungu humpenda mtoaji mwenye furaha.” — 2 Wakorintho 9:7",givePanelText:"Kila mchango, mdogo au mkubwa, husaidia huduma yetu. Unaweza kutoa mtandaoni kupitia Cash App au wakati wa ibada ya Jumapili.",giveChooseTitle:"Chagua kiasi",giveFundTitle:"Mchango wako uende wapi?",giveFundGeneral:"Matoleo ya jumla",giveNameTitle:"Jina lako (si lazima)",giveNameHelp:"Hutumika tu kuandika dokezo la Cash App na barua pepe ya uthibitisho. Haihifadhiwi.",giveSummary:"Mchango wako",giveSumAmount:"Kiasi",giveSumFund:"Mahali",giveSumTotal:"Jumla",giveZeffy:"Toa kwa kadi",giveNoteTitle:"Weka dokezo hili kwenye Cash App",giveCopyNote:"Nakili dokezo",giveEmail:"Tuma barua pepe ya uthibitisho kwa kanisa",giveEmailSubject:"Mchango wangu",giveEmailBody:"Jina: {name}\nKiasi: {amount}\nMahali: {fund}\n\nNimetoa kupitia Cash App.",giveOther:"Kiasi kingine",giveCta:"Toa {amount} kupitia Cash App",giveCtaNone:"Toa kupitia Cash App",giveInvalid:"Weka kiasi cha $1 hadi $10,000.",giveCashNote:"Utaelekezwa kwenye Cash App kukamilisha mchango wako. Cash App ni huduma ya nje, na tovuti hii haioni wala kuhifadhi taarifa zako za malipo.",giveDirect:"Au tuma moja kwa moja kwa",giveCopy:"Nakili",giveCopied:"Imenakiliwa",giveStepsTitle:"Kutoa wakati wa ibada",giveStep1:"Jiunge nasi Jumapili saa 10:00 asubuhi.",giveStep2:"Toa kwa pesa taslimu au bahasha wakati wa ibada.",giveStep3:"Kwa taarifa ya michango, wasiliana na kanisa.",giveBack:"Rudi nyumbani",thankYou:"Asante. Mungu akubariki."
  },
  en: {
    skip:"Skip to content",navWorship:"Worship",navVisit:"Visit",navMinistries:"Ministries",navAbout:"About",navGive:"Give",
    aboutEyebrow:"Our story",aboutTitle:"Faith, worship and community in Dayton",aboutText:"New Jerusalem Free Methodist Church is a church family in Dayton. We gather each Sunday, primarily in Swahili, to worship, learn from the Word and grow together in faith.",aboutWorshipTitle:"Worship in Swahili",aboutWorshipText:"Our Sunday service begins at 10:00 AM. Visitors are welcome to join us.",aboutWordTitle:"Sermons and teaching",aboutWordText:"Our online archive shares messages and teaching from the church.",aboutChoirTitle:"Choir and praise",aboutChoirText:"Choir songs, praise and worship are part of our shared church life.",aboutConnectEyebrow:"Stay connected",aboutConnectTitle:"Follow church life online",aboutConnectText:"Watch sermons and worship on YouTube, or follow photos and updates on Instagram.",
    eyebrow:"New Jerusalem Church · Dayton, Ohio",heroTitle:"A church family in Dayton",heroText:"New Jerusalem Free Methodist Church gathers every Sunday at 10:00 AM. Worship is mainly in Swahili.",heroVideoKicker:"Latest message",heroVideoCta:"Watch on YouTube",heroPrimary:"Watch a service",heroSecondary:"Plan a visit",
    serviceLabel:"Sunday worship",serviceTime:"Sunday · 10:00 AM",languageLabel:"Language",serviceLanguage:"Mainly in Swahili",locationLabel:"Find us",
    worshipEyebrow:"Worship and the Word",worshipTitle:"Let’s worship together",worshipIntro:"Watch sermons, praise and worship, and choir recordings from our church.",playerLabel:"Messages and worship",youtubeLink:"Open YouTube",tabSermons:"Sermons",tabWorship:"Praise, Worship & Choir",recentVideos:"Latest videos",noteKicker:"You are welcome",noteQuote:"“Behold, I am making all things new.”",noteRef:"Revelation 21:5",noteText:"Recent videos appear here. Choose a playlist to watch sermons or praise and worship.",noteCta:"Come worship with us",
    visitEyebrow:"Your first visit",visitTitle:"We’d love to meet you",visitText:"Join us for Sunday worship at 10:00 AM. The service is mainly in Swahili. You’ll find our address and directions below.",visitWhen:"Sunday at 10:00 AM",visitWhenSub:"Worship together every week",directions:"Get directions",visitCardEyebrow:"Let’s connect",visitCardTitle:"Plan a visit",visitCardText:"Send a note before your visit. Your email app will open with a message addressed to the church.",nameLabel:"Your name",contactLabel:"Email or phone",dateLabel:"Date you plan to visit",sendVisit:"Send a message",mailNote:"This opens a message in your email app.",
    ministriesEyebrow:"Church life",ministriesTitle:"Find a way to connect",ministriesIntro:"Ask about choir, men’s and women’s fellowship, youth, and Bible study.",ministryChoir:"Choir",ministryChoirText:"Praise God together through song.",ministryMen:"Men’s Fellowship",ministryMenText:"Friendship, prayer, and encouragement.",ministryWomen:"Women’s Fellowship",ministryWomenText:"Connection and encouragement in faith.",ministryYouth:"Youth",ministryYouthText:"Helping the next generation grow in faith and purpose.",ministryBible:"Bible Study",ministryBibleText:"Learning the Word and walking together.",ministryFootnote:"Group schedules may change. Please ask during Sunday worship for current details.",
    prayerEyebrow:"You are not alone",prayerTitle:"May we pray with you?",prayerText:"Write a note for the church. Your email app will open with your request addressed to us.",prayerLabel:"Your prayer request",confidential:"I would prefer the church to handle this request privately.",sendPrayer:"Share a request",prayerMailNote:"The website does not store your request. Your email app will open; share only what you’re comfortable sending by email.",giveEyebrow:"Give with joy",giveTitle:"Help our ministry grow",giveText:"Every gift supports our church and its ministry.",giveButton:"Ways to give",footerWelcome:"Bringing hearts to Jesus",
    namePlaceholder:"Enter your name",contactPlaceholder:"How can we reach you?",prayerPlaceholder:"Write your prayer request…",mailLaunch:"Your email app is opening with a message ready to send.",mailMissing:"We couldn’t open your email app. Please contact the church directly.",
    giveHeroEyebrow:"Give with joy",giveHeroTitle:"Give with a grateful heart",giveHeroText:"Thank you for supporting our church and its ministry.",givePanelTitle:"Your generosity matters",giveVerse:"“God loves a cheerful giver.” — 2 Corinthians 9:7",givePanelText:"Every gift, large or small, supports our ministry. You can give online with Cash App or during Sunday worship.",giveChooseTitle:"Choose an amount",giveFundTitle:"Where should your gift go?",giveFundGeneral:"General offering",giveNameTitle:"Your name (optional)",giveNameHelp:"Only used to write your Cash App note and confirmation email. It isn’t stored.",giveSummary:"Your gift",giveSumAmount:"Amount",giveSumFund:"Designation",giveSumTotal:"Total",giveZeffy:"Give by card",giveNoteTitle:"Add this note in Cash App",giveCopyNote:"Copy note",giveEmail:"Email the church about your gift",giveEmailSubject:"My gift to the church",giveEmailBody:"Name: {name}\nAmount: {amount}\nDesignation: {fund}\n\nI gave through Cash App.",giveOther:"Other amount",giveCta:"Give {amount} with Cash App",giveCtaNone:"Give with Cash App",giveInvalid:"Enter an amount from $1 to $10,000.",giveCashNote:"You’ll be taken to Cash App to complete your gift. Cash App is an outside service, and this website never sees or stores your payment details.",giveDirect:"Or send directly to",giveCopy:"Copy",giveCopied:"Copied",giveStepsTitle:"Giving during worship",giveStep1:"Join us Sunday at 10:00 AM.",giveStep2:"Give by cash or envelope during worship.",giveStep3:"Contact the church if you need a giving statement.",giveBack:"Back home",thankYou:"Thank you. God bless you."
  }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
let language = "sw";
let activePlaylist = "sermons";
let videos = {};

try {
  const saved = localStorage.getItem("nj-language");
  if (saved && COPY[saved]) language = saved;
} catch (_) { /* Storage may be unavailable in private browsing. */ }

function translatePage() {
  const text = COPY[language];
  document.documentElement.lang = language;
  $$('[data-i18n]').forEach(element => {
    const value = text[element.dataset.i18n];
    if (value) element.textContent = value;
  });
  $$('[data-placeholder]').forEach(element => {
    const value = text[element.dataset.placeholder];
    if (value) element.placeholder = value;
  });
  $$('[data-lang]').forEach(button => button.setAttribute('aria-pressed', String(button.dataset.lang === language)));
  document.title = language === "sw"
    ? "New Jerusalem Free Methodist Church | Dayton, Ohio"
    : "New Jerusalem Free Methodist Church | Dayton, Ohio";
  renderPlaylist();
  updateGive();
}

let youtubeApiPromise;
function loadYouTubeIframeAPI() {
  if (window.YT && typeof window.YT.Player === "function") return Promise.resolve(window.YT);
  if (youtubeApiPromise) return youtubeApiPromise;
  youtubeApiPromise = new Promise(resolve => {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      if (typeof previousReady === "function") previousReady();
      resolve(window.YT);
    };
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.async = true;
    document.head.append(script);
  });
  return youtubeApiPromise;
}

function renderPlaylist() {
  const player = $("#video-player");
  if (!player) return;
  player.replaceChildren();
  renderLatestVideos();
  const playlistId = CONFIG.playlists[activePlaylist];
  if (!playlistId) {
    const fallback = document.createElement("div");
    fallback.className = "video-fallback";
    const inner = document.createElement("div");
    inner.className = "video-fallback-inner";
    const image = document.createElement("img");
    image.src = "logo.webp";
    image.alt = "";
    const message = document.createElement("p");
    message.textContent = COPY[language].worshipIntro;
    inner.append(image, message);
    fallback.append(inner);
    player.append(fallback);
  } else {
    const frame = document.createElement("iframe");
    frame.title = activePlaylist === "sermons" ? "New Jerusalem sermons on YouTube" : "New Jerusalem praise, worship, and choir on YouTube";
    frame.loading = "lazy";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    frame.allowFullscreen = true;
    const youtubeLink = $("#youtube-playlist-link");
    if (youtubeLink) youtubeLink.href = "https://www.youtube.com/playlist?list=" + encodeURIComponent(playlistId);
    const latestVideo = getLatestVideos(activePlaylist)[0];
    const playlistPosition = Number(latestVideo?.playlistIndex);
    const startIndex = Number.isInteger(playlistPosition) && playlistPosition > 0
      ? playlistPosition - 1
      : CONFIG.startIndexes[activePlaylist] || 0;
    if (startIndex > 0) {
      const params = new URLSearchParams({
        listType: "playlist",
        list: playlistId,
        enablejsapi: "1",
        origin: window.location.origin
      });
      frame.src = "https://www.youtube-nocookie.com/embed?" + params.toString();
      player.append(frame);
      loadYouTubeIframeAPI().then(YT => {
        if (!frame.isConnected) return;
        new YT.Player(frame, {
          events: {
            onReady: event => {
              if (frame.isConnected) event.target.cuePlaylist({
                list: playlistId,
                listType: "playlist",
              index: startIndex
              });
            }
          }
        });
      });
    } else {
      frame.src = "https://www.youtube-nocookie.com/embed/videoseries?list=" + encodeURIComponent(playlistId);
      player.append(frame);
    }
  }
  $$("[data-playlist]").forEach(button => button.setAttribute("aria-pressed", String(button.dataset.playlist === activePlaylist)));
}

const PROPER_NOUNS = ["mungu","yesu","kristo","roho","mtakatifu","bwana","shetani","isaya","yeremia","ezekieli","danieli","zaburi","luka","yohana","mathayo","marko","warumi","wakorintho","wagalatia","waefeso","wafilipi","wakolosai","wathesalonike","timotheo","waebrania","yakobo","petro","ufunuo","israeli","daudi","musa","ibrahimu","biblia","jerusalemu","jumapili","god","jesus","christ","lord","holy","spirit","bible"];
function cleanTitle(raw) {
  let title = String(raw || "").replace(/\s*\|\s*[^|]*FMC\s*$/i, "").trim();
  const letters = title.replace(/[^A-Za-zÀ-ÿ]/g, "");
  if (letters.length > 6 && letters.replace(/[^A-ZÀ-Þ]/g, "").length / letters.length > 0.8) {
    title = title.toLowerCase().replace(/(^|[:?!.]\s+)(\S)/g, (_, lead, ch) => lead + ch.toUpperCase());
    title = title.replace(new RegExp("\\b(" + PROPER_NOUNS.join("|") + ")\\b", "g"), word => word[0].toUpperCase() + word.slice(1));
  } else {
    title = title.replace(/\b[A-ZÀ-Þ]{2,}\b/g, word => word.toLowerCase()).replace(/(^|[:?!.]\s+)(\S)/g, (_, lead, ch) => lead + ch.toUpperCase());
  }
  return title;
}

function renderHeroVideo() {
  const link = $("#hero-video");
  if (!link) return;
  const latest = getLatestVideos("sermons")[0];
  if (!latest || !latest.id) { link.hidden = true; return; }
  link.href = "https://www.youtube.com/watch?v=" + encodeURIComponent(latest.id);
  $("#hero-video-img").src = "https://i.ytimg.com/vi/" + encodeURIComponent(latest.id) + "/hqdefault.jpg";
  $("#hero-video-title").textContent = cleanTitle(latest.title);
  link.hidden = false;
  document.querySelector(".hero").classList.add("has-video");
}

function renderLatestVideos() {
  const section = $("#recent-videos");
  const grid = $("#video-grid");
  if (!section || !grid) return;
  const items = getLatestVideos(activePlaylist).slice(0, 6);
  grid.replaceChildren();
  section.hidden = items.length === 0;
  items.forEach(video => {
    if (!video || !video.id) return;
    const card = document.createElement("a");
    card.className = "video-card";
    card.href = "https://www.youtube.com/watch?v=" + encodeURIComponent(video.id);
    card.target = "_blank";
    card.rel = "noopener noreferrer";
    const image = document.createElement("img");
    image.src = "https://i.ytimg.com/vi/" + encodeURIComponent(video.id) + "/hqdefault.jpg";
    image.alt = "";
    image.loading = "lazy";
    const title = document.createElement("span");
    title.textContent = cleanTitle(video.title) || "Watch on YouTube";
    card.append(image, title);
    grid.append(card);
  });
}

function getLatestVideos(playlist) {
  if (!Array.isArray(videos[playlist])) return [];
  const excluded = new Set(CONFIG.excludedVideos[playlist] || []);
  return videos[playlist].filter(video => video && !excluded.has(video.id)).sort((a, b) => {
    const aDate = Date.parse(a.date || "") || 0;
    const bDate = Date.parse(b.date || "") || 0;
    return bDate - aDate;
  });
}

$$('[data-lang]').forEach(button => button.addEventListener("click", () => {
  language = button.dataset.lang;
  try { localStorage.setItem("nj-language", language); } catch (_) { /* The page still works without saved preference. */ }
  translatePage();
}));

$$('[data-playlist]').forEach(button => button.addEventListener("click", () => {
  activePlaylist = button.dataset.playlist;
  renderPlaylist();
}));

$$('form[data-subject]').forEach(form => form.addEventListener("submit", event => {
  event.preventDefault();
  const status = $(".status", form);
  if (!CONFIG.email) {
    if (status) status.textContent = COPY[language].mailMissing;
    return;
  }
  const values = new FormData(form);
  const body = [...values.entries()].map(([key, value]) => `${key}: ${value}`).join("\n");
  const link = `mailto:${CONFIG.email}?subject=${encodeURIComponent(form.dataset.subject)}&body=${encodeURIComponent(body)}`;
  if (status) status.textContent = COPY[language].mailLaunch;
  window.location.href = link;
}));

// Giving: amount + designation -> https://cash.app/$cashtag/amount
const giveLink = $("#give-cashapp");
const FUND_LABELS = { general: "giveFundGeneral", choir: "ministryChoir", youth: "ministryYouth", men: "ministryMen", women: "ministryWomen", bible: "ministryBible" };
let giveAmount = 25;
let giveFund = "general";
function formatAmount(value) {
  return "$" + (Number.isInteger(value) ? String(value) : value.toFixed(2));
}
function parseAmount(text) {
  const cleaned = String(text).replace(/[$,\s]/g, "");
  if (!/^\d+(\.\d{1,2})?$/.test(cleaned)) return null;
  const value = Number(cleaned);
  return value >= 1 && value <= 10000 ? value : null;
}
function giveNote() {
  const name = ($("#give-name") || {}).value ? $("#give-name").value.trim() : "";
  const fund = COPY[language][FUND_LABELS[giveFund]];
  return [fund, name].filter(Boolean).join(" — ");
}
function updateGive() {
  if (!giveLink) return;
  const text = COPY[language];
  const custom = $("#give-custom");
  const typed = custom && custom.value.trim() !== "";
  const valid = giveAmount !== null;
  const amountText = valid ? formatAmount(giveAmount) : "—";
  const fundText = text[FUND_LABELS[giveFund]];
  const name = $("#give-name") ? $("#give-name").value.trim() : "";
  const base = "https://cash.app/$" + encodeURIComponent(CONFIG.cashTag);
  giveLink.href = valid ? base + "/" + giveAmount : base;
  giveLink.setAttribute("aria-disabled", String(!valid));
  $("#give-cta").textContent = valid ? text.giveCta.replace("{amount}", amountText) : text.giveCtaNone;
  $("#give-error").textContent = typed && !valid ? text.giveInvalid : "";
  if (custom) custom.setAttribute("aria-invalid", String(typed && !valid));
  $("#sum-amount").textContent = amountText;
  $("#sum-total").textContent = amountText;
  $("#sum-fund").textContent = fundText;
  $("#give-note").textContent = giveNote();
  const body = text.giveEmailBody.replace("{name}", name || "—").replace("{amount}", amountText).replace("{fund}", fundText);
  const email = $("#give-email");
  if (email) email.href = "mailto:" + CONFIG.email + "?subject=" + encodeURIComponent(text.giveEmailSubject) + "&body=" + encodeURIComponent(body);
  const card = $("#give-zeffy");
  if (card) {
    card.hidden = !CONFIG.zeffyUrl;
    if (CONFIG.zeffyUrl) card.href = CONFIG.zeffyUrl;
  }
}
function copyText(button, value, labelKey, doneKey) {
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(typeof value === "function" ? value() : value);
      button.textContent = COPY[language][doneKey];
      setTimeout(() => { button.textContent = COPY[language][labelKey]; }, 2000);
    } catch (_) { /* Clipboard may be blocked; the text is still shown on the page. */ }
  });
}
if (giveLink) {
  $$(".amount").forEach(button => button.addEventListener("click", () => {
    giveAmount = Number(button.dataset.amount);
    $("#give-custom").value = "";
    $$(".amount").forEach(other => other.setAttribute("aria-pressed", String(other === button)));
    updateGive();
  }));
  $("#give-custom").addEventListener("input", event => {
    $$(".amount").forEach(other => other.setAttribute("aria-pressed", "false"));
    giveAmount = event.target.value.trim() === "" ? null : parseAmount(event.target.value);
    updateGive();
  });
  $$(".fund").forEach(button => button.addEventListener("click", () => {
    giveFund = button.dataset.fund;
    $$(".fund").forEach(other => other.setAttribute("aria-pressed", String(other === button)));
    updateGive();
  }));
  $("#give-name").addEventListener("input", updateGive);
  giveLink.addEventListener("click", event => { if (giveAmount === null) event.preventDefault(); });
  copyText($("#copy-tag"), "$" + CONFIG.cashTag, "giveCopy", "giveCopied");
  copyText($("#copy-note"), giveNote, "giveCopyNote", "giveCopied");
}

const year = $("#year");
if (year) year.textContent = String(new Date().getFullYear());
translatePage();
fetch("videos.json", { cache: "no-store" })
  .then(response => response.ok ? response.json() : {})
  .then(data => { videos = data && typeof data === "object" ? data : {}; renderPlaylist(); renderHeroVideo(); })
  .catch(() => {});
