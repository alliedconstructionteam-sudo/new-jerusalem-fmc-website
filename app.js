// Church details are kept here so they can be updated without changing the page layout.
const CONFIG = {
  email: "newjerusalemfmc@gmail.com",
  // Cash App cashtag for donations (without the $). Test with a $1 gift after any change.
  cashTag: "NewjerusalemDAYTON", // Church-provided Cash App destination.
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
    "skip": "Ruka hadi kwenye maudhui",
    "navWorship": "Ibada",
    "navVisit": "Tembelea",
    "navMinistries": "Huduma",
    "navAbout": "Kuhusu sisi",
    "navGive": "Sadaka",
    "aboutEyebrow": "Kuhusu kanisa letu",
    "aboutTitle": "Imani, ibada na ushirika huko Dayton",
    "aboutText": "New Jerusalem Free Methodist Church ni familia ya waumini huko Dayton. Tunakutana kila Jumapili kumwabudu Mungu, kujifunza Neno lake na kukua pamoja katika imani. Ibada zetu huongozwa hasa kwa Kiswahili.",
    "aboutWorshipTitle": "Ibada kwa Kiswahili",
    "aboutWorshipText": "Ibada ya Jumapili huanza saa 10:00 asubuhi. Karibu ujiunge nasi.",
    "aboutWordTitle": "Mahubiri na mafundisho",
    "aboutWordText": "Katika kumbukumbu zetu za mtandaoni unaweza kutazama mahubiri na mafundisho yaliyotolewa kanisani.",
    "aboutChoirTitle": "Kwaya na sifa",
    "aboutChoirText": "Uimbaji wa kwaya, sifa na ibada ni sehemu muhimu ya maisha yetu ya kanisa.",
    "aboutConnectEyebrow": "Endelea kuwasiliana nasi",
    "aboutConnectTitle": "Fuatilia shughuli za kanisa mtandaoni",
    "aboutConnectText": "Tazama mahubiri na ibada kwenye YouTube, au fuatilia picha na taarifa zetu kwenye Instagram.",
    "eyebrow": "Kanisa la New Jerusalem · Dayton, Ohio",
    "heroTitle": "Karibu katika familia yetu ya kanisa",
    "heroText": "New Jerusalem Free Methodist Church hukutana kila Jumapili saa 10:00 asubuhi. Ibada zetu huongozwa hasa kwa Kiswahili.",
    "heroVideoKicker": "Ujumbe wa hivi karibuni",
    "heroVideoCta": "Tazama kwenye YouTube",
    "heroPrimary": "Tazama ibada",
    "heroSecondary": "Panga ziara",
    "serviceLabel": "Ibada ya Jumapili",
    "serviceTime": "Jumapili · Saa 10:00 asubuhi",
    "languageLabel": "Lugha",
    "serviceLanguage": "Hasa kwa Kiswahili",
    "locationLabel": "Mahali tulipo",
    "worshipEyebrow": "Ibada na Neno la Mungu",
    "worshipTitle": "Tuabudu pamoja",
    "worshipIntro": "Tazama mahubiri, nyimbo za sifa na ibada, pamoja na nyimbo za kwaya ya kanisa letu.",
    "playerLabel": "Mahubiri na ibada",
    "youtubeLink": "Fungua YouTube",
    "tabSermons": "Mahubiri",
    "tabWorship": "Sifa, ibada na kwaya",
    "recentVideos": "Video za hivi karibuni",
    "noteKicker": "Karibu kuabudu pamoja nasi",
    "noteQuote": "“Tazama, nayafanya yote kuwa mapya.”",
    "noteRef": "Ufunuo 21:5",
    "noteText": "Video za hivi karibuni zinaonekana hapa. Chagua orodha ya mahubiri au nyimbo za sifa na ibada.",
    "noteCta": "Njoo uabudu pamoja nasi",
    "visitEyebrow": "Ziara yako ya kwanza",
    "visitTitle": "Tunafurahi kukukaribisha",
    "visitText": "Karibu uabudu pamoja nasi kila Jumapili saa 10:00 asubuhi. Ibada zetu huongozwa hasa kwa Kiswahili. Anwani na maelekezo ya kufika kanisani yako hapa chini.",
    "visitWhen": "Jumapili saa 10:00 asubuhi",
    "visitWhenSub": "Ibada kila Jumapili",
    "directions": "Pata maelekezo ya kufika",
    "visitCardEyebrow": "Wasiliana nasi",
    "visitCardTitle": "Panga ziara yako",
    "visitCardText": "Tuma ujumbe kabla ya kuja kanisani. Programu yako ya barua pepe itafunguka ikiwa na ujumbe wa kutuma kwa kanisa.",
    "nameLabel": "Jina lako",
    "contactLabel": "Barua pepe au nambari ya simu",
    "dateLabel": "Tarehe unayopanga kututembelea",
    "sendVisit": "Tuma ujumbe",
    "mailNote": "Ujumbe utafunguka kwenye programu yako ya barua pepe.",
    "ministriesEyebrow": "Maisha ya kanisa",
    "ministriesTitle": "Shiriki katika maisha ya kanisa",
    "ministriesIntro": "Uliza kuhusu kwaya, ushirika wa wanaume na wanawake, huduma ya vijana na mafundisho ya Biblia.",
    "ministryChoir": "Kwaya",
    "ministryChoirText": "Kumtukuza Mungu kwa nyimbo.",
    "ministryMen": "Ushirika wa wanaume",
    "ministryMenText": "Urafiki, maombi na kutiana moyo.",
    "ministryWomen": "Ushirika wa wanawake",
    "ministryWomenText": "Kushirikiana na kutiana moyo katika imani.",
    "ministryYouth": "Vijana",
    "ministryYouthText": "Kuwasaidia vijana kukua katika imani na kutimiza kusudi lao.",
    "ministryBible": "Mafundisho ya Biblia",
    "ministryBibleText": "Kujifunza Neno la Mungu na kukua pamoja.",
    "ministryFootnote": "Ratiba za vikundi zinaweza kubadilika. Tafadhali uliza kuhusu ratiba ya sasa wakati wa ibada ya Jumapili.",
    "prayerEyebrow": "Tuko pamoja nawe",
    "prayerTitle": "Je, tunaweza kukuombea?",
    "prayerText": "Andika ombi lako la maombi. Programu yako ya barua pepe itafunguka ikiwa na ombi hilo tayari kutumwa kwa kanisa.",
    "prayerLabel": "Ombi lako la maombi",
    "prayerPrivacyWarning": "Barua pepe si njia salama ya kutuma taarifa nyeti. Tafadhali usiandike taarifa za afya, taarifa kuhusu watoto au mambo mengine ya faragha.",
    "sendPrayer": "Tuma ombi la maombi",
    "prayerMailNote": "Tovuti hii haihifadhi ombi lako. Barua pepe si njia salama ya kutuma taarifa nyeti; tuma tu taarifa ambazo uko tayari kushiriki kupitia barua pepe.",
    "giveEyebrow": "Toa sadaka kwa moyo wa furaha",
    "giveTitle": "Saidia huduma ya kanisa letu",
    "giveText": "Kila sadaka inasaidia kanisa letu na huduma zake.",
    "giveButton": "Jinsi ya kutoa sadaka",
    "footerWelcome": "Tunaleta watu kwa Yesu",
    "namePlaceholder": "Andika jina lako",
    "contactPlaceholder": "Tutawezaje kuwasiliana nawe?",
    "prayerPlaceholder": "Andika ombi lako la maombi hapa…",
    "mailLaunch": "Programu yako ya barua pepe inafunguka ikiwa na ujumbe tayari kutumwa.",
    "mailMissing": "Imeshindikana kufungua programu ya barua pepe. Tafadhali wasiliana na kanisa moja kwa moja.",
    "giveHeroEyebrow": "Toa sadaka",
    "giveHeroTitle": "Toa kwa moyo wa shukrani",
    "giveHeroText": "Asante kwa kuunga mkono kanisa letu na huduma zake.",
    "givePanelTitle": "Sadaka yako ina mchango mkubwa",
    "givePausedTitle": "Toa sadaka kupitia Cash App",
    "givePausedText": "Tumia kiungo cha Cash App cha New Jerusalem kutoa sadaka yako. Kabla ya kuthibitisha malipo, hakikisha jina la akaunti ni New Jerusalem.",
    "giveInPersonTitle": "Kutoa sadaka wakati wa ibada",
    "giveInPersonText": "Unaweza pia kuuliza kuhusu kutoa sadaka kwa pesa taslimu au kwa kutumia bahasha wakati wa ibada ya Jumapili.",
    "giveContactButton": "Wasiliana na kanisa kuhusu sadaka",
    "giveSafetyFootnote": "Cash App ni huduma ya kampuni nyingine. Kabla ya kutuma pesa, hakikisha ukurasa unaofunguka unaonyesha akaunti sahihi ya New Jerusalem na kiasi unachotaka kutoa.",
    "giveVerse": "“Mungu humpenda yeye atoaye kwa moyo wa furaha.” — 2 Wakorintho 9:7",
    "givePanelText": "Kila sadaka, iwe ndogo au kubwa, inasaidia huduma ya kanisa letu. Unaweza kutoa kupitia Cash App au wakati wa ibada ya Jumapili.",
    "giveChooseTitle": "Chagua kiasi",
    "giveFundTitle": "Sadaka yako ielekezwe wapi?",
    "giveFundGeneral": "Sadaka ya jumla",
    "giveNameTitle": "Jina lako (si lazima)",
    "giveNameHelp": "Jina hili hutumika tu kuweka dokezo kwenye Cash App na kwenye barua pepe ya uthibitisho. Halihifadhiwi kwenye tovuti.",
    "giveSummary": "Muhtasari wa sadaka yako",
    "giveSumAmount": "Kiasi",
    "giveSumFund": "Sadaka imeelekezwa kwa",
    "giveSumTotal": "Jumla",
    "giveZeffy": "Toa kwa kadi",
    "giveNoteTitle": "Weka dokezo hili kwenye Cash App",
    "giveCopyNote": "Nakili dokezo",
    "giveEmail": "Tuma barua pepe kwa kanisa kuhusu sadaka yako",
    "giveEmailSubject": "Sadaka yangu kwa kanisa",
    "giveEmailBody": "Jina: {name}\\nKiasi: {amount}\\nSadaka imeelekezwa kwa: {fund}\\n\\nNimetoa kupitia Cash App.",
    "giveOther": "Kiasi kingine",
    "giveCta": "Toa {amount} kupitia Cash App",
    "giveCtaNone": "Toa kupitia Cash App",
    "giveInvalid": "Weka kiasi cha dola 1 hadi dola 10,000.",
    "giveCashNote": "Utaelekezwa kwenye Cash App ili kukamilisha utoaji wa sadaka. Tovuti hii haioni wala kuhifadhi taarifa zako za malipo.",
    "giveDirect": "Au tuma moja kwa moja kwa",
    "giveCopy": "Nakili",
    "giveCopied": "Imenakiliwa",
    "giveStepsTitle": "Kutoa sadaka wakati wa ibada",
    "giveStep1": "Jiunge nasi katika ibada ya Jumapili saa 10:00 asubuhi.",
    "giveStep2": "Toa sadaka kwa pesa taslimu au kwa kutumia bahasha wakati wa ibada.",
    "giveStep3": "Wasiliana na kanisa ikiwa unahitaji taarifa ya sadaka ulizotoa.",
    "giveBack": "Rudi kwenye ukurasa wa mwanzo",
    "thankYou": "Asante. Mungu akubariki."
  },
  en: {
    skip:"Skip to content",navWorship:"Worship",navVisit:"Visit",navMinistries:"Ministries",navAbout:"About",navGive:"Give",
    aboutEyebrow:"Our story",aboutTitle:"Faith, worship and community in Dayton",aboutText:"New Jerusalem Free Methodist Church is a church family in Dayton. We gather each Sunday, primarily in Swahili, to worship, learn from the Word and grow together in faith.",aboutWorshipTitle:"Worship in Swahili",aboutWorshipText:"Our Sunday service begins at 10:00 AM. Visitors are welcome to join us.",aboutWordTitle:"Sermons and teaching",aboutWordText:"Our online archive shares messages and teaching from the church.",aboutChoirTitle:"Choir and praise",aboutChoirText:"Choir songs, praise and worship are part of our shared church life.",aboutConnectEyebrow:"Stay connected",aboutConnectTitle:"Follow church life online",aboutConnectText:"Watch sermons and worship on YouTube, or follow photos and updates on Instagram.",
    eyebrow:"New Jerusalem Church · Dayton, Ohio",heroTitle:"A church family in Dayton",heroText:"New Jerusalem Free Methodist Church gathers every Sunday at 10:00 AM. Worship is mainly in Swahili.",heroVideoKicker:"Latest message",heroVideoCta:"Watch on YouTube",heroPrimary:"Watch a service",heroSecondary:"Plan a visit",
    serviceLabel:"Sunday worship",serviceTime:"Sunday · 10:00 AM",languageLabel:"Language",serviceLanguage:"Mainly in Swahili",locationLabel:"Find us",
    worshipEyebrow:"Worship and the Word",worshipTitle:"Let’s worship together",worshipIntro:"Watch sermons, praise and worship, and choir recordings from our church.",playerLabel:"Messages and worship",youtubeLink:"Open YouTube",tabSermons:"Sermons",tabWorship:"Praise, Worship & Choir",recentVideos:"Latest videos",noteKicker:"You are welcome",noteQuote:"“Behold, I am making all things new.”",noteRef:"Revelation 21:5",noteText:"Recent videos appear here. Choose a playlist to watch sermons or praise and worship.",noteCta:"Come worship with us",
    visitEyebrow:"Your first visit",visitTitle:"We’d love to meet you",visitText:"Join us for Sunday worship at 10:00 AM. The service is mainly in Swahili. You’ll find our address and directions below.",visitWhen:"Sunday at 10:00 AM",visitWhenSub:"Worship together every week",directions:"Get directions",visitCardEyebrow:"Let’s connect",visitCardTitle:"Plan a visit",visitCardText:"Send a note before your visit. Your email app will open with a message addressed to the church.",nameLabel:"Your name",contactLabel:"Email or phone",dateLabel:"Date you plan to visit",sendVisit:"Send a message",mailNote:"This opens a message in your email app.",
    ministriesEyebrow:"Church life",ministriesTitle:"Find a way to connect",ministriesIntro:"Ask about choir, men’s and women’s fellowship, youth, and Bible study.",ministryChoir:"Choir",ministryChoirText:"Praise God together through song.",ministryMen:"Men’s Fellowship",ministryMenText:"Friendship, prayer, and encouragement.",ministryWomen:"Women’s Fellowship",ministryWomenText:"Connection and encouragement in faith.",ministryYouth:"Youth",ministryYouthText:"Helping the next generation grow in faith and purpose.",ministryBible:"Bible Study",ministryBibleText:"Learning the Word and walking together.",ministryFootnote:"Group schedules may change. Please ask during Sunday worship for current details.",
    prayerEyebrow:"You are not alone",prayerTitle:"May we pray with you?",prayerText:"Write a note for the church. Your email app will open with your request addressed to us.",prayerLabel:"Your prayer request",prayerPrivacyWarning:"Email is not a secure way to send sensitive information. Please do not include medical details, information about children, or other private matters.",sendPrayer:"Share a request",prayerMailNote:"The website does not store your request. Email is not a secure way to send sensitive information; share only what you are comfortable sending by email.",giveEyebrow:"Give with joy",giveTitle:"Help our ministry grow",giveText:"Every gift supports our church and its ministry.",giveButton:"Ways to give",footerWelcome:"Bringing hearts to Jesus",
    namePlaceholder:"Enter your name",contactPlaceholder:"How can we reach you?",prayerPlaceholder:"Write your prayer request…",mailLaunch:"Your email app is opening with a message ready to send.",mailMissing:"We couldn’t open your email app. Please contact the church directly.",
    giveHeroEyebrow:"Give with joy",giveHeroTitle:"Give with a grateful heart",giveHeroText:"Thank you for supporting our church and its ministry.",givePanelTitle:"Your generosity matters",givePausedTitle:"Give with Cash App",givePausedText:"Use New Jerusalem’s Cash App link to make your gift. Before confirming payment, check that the account name is New Jerusalem.",giveInPersonTitle:"Giving during worship",giveInPersonText:"You can also give by cash or envelope during Sunday worship.",giveContactButton:"Contact the church about giving",giveSafetyFootnote:"Cash App is an external service. Before sending, make sure the page shows the correct New Jerusalem account and the amount you intend to give.",giveVerse:"“God loves a cheerful giver.” — 2 Corinthians 9:7",givePanelText:"Every gift, large or small, supports our ministry. You can give online with Cash App or during Sunday worship.",giveChooseTitle:"Choose an amount",giveFundTitle:"Where should your gift go?",giveFundGeneral:"General offering",giveNameTitle:"Your name (optional)",giveNameHelp:"Only used to write your Cash App note and confirmation email. It isn’t stored.",giveSummary:"Your gift",giveSumAmount:"Amount",giveSumFund:"Designation",giveSumTotal:"Total",giveZeffy:"Give by card",giveNoteTitle:"Add this note in Cash App",giveCopyNote:"Copy note",giveEmail:"Email the church about your gift",giveEmailSubject:"My gift to the church",giveEmailBody:"Name: {name}\nAmount: {amount}\nDesignation: {fund}\n\nI gave through Cash App.",giveOther:"Other amount",giveCta:"Give {amount} with Cash App",giveCtaNone:"Give with Cash App",giveInvalid:"Enter an amount from $1 to $10,000.",giveCashNote:"You’ll be taken to Cash App to complete your gift. Cash App is an outside service, and this website never sees or stores your payment details.",giveDirect:"Or send directly to",giveCopy:"Copy",giveCopied:"Copied",giveStepsTitle:"Giving during worship",giveStep1:"Join us Sunday at 10:00 AM.",giveStep2:"Give by cash or envelope during worship.",giveStep3:"Contact the church if you need a giving statement.",giveBack:"Back home",thankYou:"Thank you. God bless you."
  }
};

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
let language = "sw";
let activePlaylist = "sermons";
let activeVideoId = "";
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

function renderPlaylist() {
  const player = $("#video-player");
  if (!player) return;
  player.replaceChildren();

  const playlistId = CONFIG.playlists[activePlaylist];
  const playlistVideos = getLatestVideos(activePlaylist);
  const latestVideo = playlistVideos.find(video => video.id === activeVideoId) || playlistVideos[0];
  activeVideoId = latestVideo ? latestVideo.id : "";
  renderLatestVideos(activeVideoId);
  const youtubeLink = $("#youtube-playlist-link");
  if (youtubeLink && playlistId) {
    youtubeLink.href = "https://www.youtube.com/playlist?list=" + encodeURIComponent(playlistId);
  }

  if (latestVideo && latestVideo.id) {
    // Embed the exact first video shown for this category. Using a playlist
    // iframe plus a separately calculated playlist index could show a
    // different thumbnail/video after switching categories.
    const poster = document.createElement("div");
    poster.className = "video-loading";
    poster.setAttribute("role", "status");
    poster.setAttribute("aria-live", "polite");
    const posterImage = document.createElement("img");
    posterImage.src = "https://i.ytimg.com/vi/" + encodeURIComponent(latestVideo.id) + "/hqdefault.jpg";
    posterImage.alt = "";
    posterImage.loading = "eager";
    const loadingText = document.createElement("span");
    loadingText.className = "video-loading-text";
    loadingText.textContent = language === "sw" ? "Video inafunguka…" : "Loading video…";
    const openLink = document.createElement("a");
    openLink.href = "https://www.youtube.com/watch?v=" + encodeURIComponent(latestVideo.id);
    openLink.target = "_blank";
    openLink.rel = "noopener noreferrer";
    openLink.textContent = language === "sw" ? "Haifunguki? Tazama YouTube" : "Taking too long? Watch on YouTube";
    openLink.hidden = true;
    poster.append(posterImage, loadingText, openLink);

    const frame = document.createElement("iframe");
    frame.title = latestVideo.title || (activePlaylist === "sermons"
      ? "New Jerusalem sermon on YouTube"
      : "New Jerusalem worship video on YouTube");
    frame.loading = "eager";
    frame.referrerPolicy = "strict-origin-when-cross-origin";
    frame.allow = "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    frame.allowFullscreen = true;
    frame.addEventListener("load", () => {
      poster.classList.add("is-loaded");
      window.setTimeout(() => poster.remove(), 220);
    }, { once: true });
    const fallbackTimer = window.setTimeout(() => { openLink.hidden = false; }, 12000);
    frame.addEventListener("load", () => window.clearTimeout(fallbackTimer), { once: true });
    frame.src = "https://www.youtube-nocookie.com/embed/" +
      encodeURIComponent(latestVideo.id) + "?rel=0";
    player.append(poster, frame);
  } else {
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
  }

  $$("[data-playlist]").forEach(button =>
    button.setAttribute("aria-pressed", String(button.dataset.playlist === activePlaylist))
  );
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

function renderLatestVideos(selectedId = activeVideoId) {
  const section = $("#recent-videos");
  const grid = $("#video-grid");
  if (!section || !grid) return;
  const items = getLatestVideos(activePlaylist).slice(0, 6);
  grid.replaceChildren();
  section.hidden = items.length === 0;
  items.forEach(video => {
    if (!video || !video.id) return;
    const card = document.createElement("button");
    card.type = "button";
    card.className = "video-card";
    card.setAttribute("aria-pressed", String(video.id === selectedId));
    card.setAttribute("aria-label", (language === "sw" ? "Cheza video: " : "Play video: ") + cleanTitle(video.title));
    const image = document.createElement("img");
    image.src = "https://i.ytimg.com/vi/" + encodeURIComponent(video.id) + "/hqdefault.jpg";
    image.alt = "";
    image.loading = "lazy";
    const title = document.createElement("span");
    title.textContent = cleanTitle(video.title) || (language === "sw" ? "Cheza video" : "Play video");
    const play = document.createElement("span");
    play.className = "video-card-state";
    play.setAttribute("aria-hidden", "true");
    play.textContent = video.id === selectedId ? (language === "sw" ? "Inacheza sasa" : "Now playing") : (language === "sw" ? "Cheza" : "Play");
    card.append(image, title, play);
    card.addEventListener("click", () => {
      activeVideoId = video.id;
      renderPlaylist();
      $("#video-player")?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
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
  activeVideoId = "";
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

// Keep the Cash App button and displayed cashtag in sync with one church setting.
function updateGive() {
  const button = $("[data-cashapp-link]");
  const handle = $("[data-cashapp-tag]");
  const rawCashTag = String(CONFIG.cashTag || "").trim();
  const cashTag = rawCashTag.startsWith("$") ? rawCashTag.slice(1) : rawCashTag;
  if (!cashTag) {
    if (button) button.hidden = true;
    if (handle) handle.hidden = true;
    return;
  }
  if (button) {
    button.href = "https://cash.app/$" + encodeURIComponent(cashTag);
    button.hidden = false;
  }
  if (handle) {
    handle.textContent = "$" + cashTag;
    handle.hidden = false;
  }
}

const year = $("#year");
if (year) year.textContent = String(new Date().getFullYear());
translatePage();
fetch("videos.json", { cache: "no-store" })
  .then(response => response.ok ? response.json() : {})
  .then(data => { videos = data && typeof data === "object" ? data : {}; renderPlaylist(); renderHeroVideo(); })
  .catch(() => {});
