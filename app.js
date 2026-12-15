// Church details are kept here so they can be updated without changing the page layout.
const CONFIG = {
  email: "newjerusalemfmc@gmail.com",
  giveUrl: "",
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
    skip:"Ruka hadi yaliyomo",navWorship:"Ibada",navVisit:"Tembelea",navMinistries:"Huduma",navGive:"Toa",
    eyebrow:"KANISA LA NEW JERUSALEM · DAYTON, OHIO",heroTitle:"Karibu katika familia ya kanisa.",heroText:"New Jerusalem Free Methodist Church hukutana kila Jumapili saa 10:00 asubuhi. Ibada hufanyika hasa kwa Kiswahili.",heroPrimary:"Tazama ibada",heroSecondary:"Panga ziara",heroWelcome:"Wageni wote wanakaribishwa.",markCaption:"IMANI · TUMAINI · UPENDO",featureKicker:"KARIBU KANISANI",featureName:"New Jerusalem",featureDay:"KILA JUMAPILI",featureAm:"ASUBUHI",featureLanguage:"Ibada hasa kwa Kiswahili",featureDirections:"3661 Evansville Ave · Pata maelekezo",heroVerse:"“Tunaleta mioyo kwa Yesu.”",
    serviceLabel:"IBADA YA JUMAPILI",serviceTime:"Jumapili · 10:00 asubuhi",languageLabel:"LUGHA",serviceLanguage:"Hasa kwa Kiswahili",locationLabel:"TUPATE",
    worshipEyebrow:"IBADA NA NENO",worshipTitle:"Tushiriki pamoja.",worshipIntro:"Tazama mahubiri, sifa na maabudu, pamoja na nyimbo za kwaya kutoka kanisani kwetu.",playerLabel:"UJUMBE NA IBADA",youtubeLink:"Fungua YouTube ↗",tabSermons:"Mahubiri",tabWorship:"Sifa, Maabudu na Kwaya",recentVideos:"Video mpya",noteKicker:"KARIBU KUABUDU",noteQuote:"“Tazama, nalifanya vitu vyote kuwa vipya.”",noteText:"Video za hivi karibuni zinaonekana hapa. Chagua orodha ya mahubiri au sifa na maabudu.",noteCta:"Njoo uabudu nasi",
    visitEyebrow:"ZIARA YAKO YA KWANZA",visitTitle:"Tutafurahi kukuona.",visitText:"Karibu kuabudu nasi Jumapili saa 10:00 asubuhi. Ibada hufanyika hasa kwa Kiswahili. Anwani na maelekezo yako hapa chini.",visitWhen:"Jumapili saa 10:00 asubuhi",visitWhenSub:"Ibada ya pamoja kila wiki",directions:"Pata maelekezo",visitCardEyebrow:"TUNAKUSIKILIZA",visitCardTitle:"Panga ziara",visitCardText:"Tuma ujumbe kabla ya ziara yako. Programu yako ya barua pepe itafunguka ili ututumie ujumbe.",nameLabel:"Jina lako",contactLabel:"Barua pepe au simu",dateLabel:"Tarehe unayotarajia kutembelea",sendVisit:"Tuma ujumbe",mailNote:"Ujumbe utafunguka kwenye programu yako ya barua pepe.",
    ministriesEyebrow:"MAISHA YA KANISA",ministriesTitle:"Ungana nasi katika maisha ya kanisa.",ministriesIntro:"Uliza kuhusu kwaya, vikundi vya wanaume na wanawake, vijana, na funzo la Biblia.",ministryChoir:"Kwaya",ministryChoirText:"Tumsifu Mungu kwa sauti na nyimbo.",ministryMen:"Ushirika wa Wanaume",ministryMenText:"Urafiki, maombi, na kutiana moyo.",ministryWomen:"Ushirika wa Wanawake",ministryWomenText:"Ushirika na kujengana katika imani.",ministryYouth:"Vijana",ministryYouthText:"Kizazi kipya kikue katika imani na kusudi.",ministryBible:"Funzo la Biblia",ministryBibleText:"Kujifunza Neno na kutembea pamoja.",ministryFootnote:"Ratiba za vikundi zinaweza kubadilika. Tafadhali uliza wakati wa ibada ya Jumapili.",
    prayerEyebrow:"TUKO PAMOJA",prayerTitle:"Tunaweza kukuombea?",prayerText:"Andika ujumbe wako. Programu yako ya barua pepe itafunguka ikiwa na ombi lako tayari kutumwa kwa kanisa.",prayerLabel:"Ombi lako la maombi",confidential:"Ningependa kanisa lishughulikie ombi hili kwa faragha.",sendPrayer:"Shiriki ombi",prayerMailNote:"Tovuti haihifadhi ombi lako. Barua pepe yako itafunguka; tuma tu taarifa unazojisikia huru kushiriki kwa barua pepe.",giveEyebrow:"TOA KWA FURAHA",giveTitle:"Saidia huduma yetu ikue.",giveText:"Kila mchango unaunga mkono kanisa letu na huduma yake.",giveButton:"Jinsi ya kutoa",footerWelcome:"Tunaleta mioyo kwa Yesu.",
    namePlaceholder:"Andika jina lako",contactPlaceholder:"Jinsi ya kukufikia",prayerPlaceholder:"Andika ombi lako hapa…",mailLaunch:"Barua pepe yako inafunguka ikiwa tayari imewekwa.",mailMissing:"Hatujaweza kufungua barua pepe. Wasiliana na kanisa moja kwa moja.",
    giveHeroEyebrow:"KARIBU KUTOA",giveHeroTitle:"Toa kwa moyo wa shukrani.",giveHeroText:"Asante kwa kuunga mkono kanisa na huduma yake.",givePanelTitle:"Ukarimu wako una maana.",giveVerse:"“Mungu humpenda mtoaji mwenye furaha.” — 2 Wakorintho 9:7",givePanelText:"Kila mchango, mdogo au mkubwa, husaidia huduma yetu. Kwa sasa, unaweza kutoa wakati wa ibada ya Jumapili.",giveOnline:"Toa mtandaoni",giveComing:"Kwa sasa, unaweza kutoa wakati wa ibada ya Jumapili kwa pesa taslimu au bahasha. Tutasasisha ukurasa huu ikiwa njia nyingine iliyothibitishwa itapatikana.",giveStepsTitle:"Kutoa wakati wa ibada",giveStep1:"Jiunge nasi Jumapili saa 10:00 asubuhi.",giveStep2:"Toa kwa pesa taslimu au bahasha wakati wa ibada.",giveStep3:"Kwa taarifa ya michango, wasiliana na kanisa.",giveBack:"Rudi nyumbani",thankYou:"Asante. Mungu akubariki."
  },
  en: {
    skip:"Skip to content",navWorship:"Worship",navVisit:"Visit",navMinistries:"Ministries",navGive:"Give",
    eyebrow:"NEW JERUSALEM CHURCH · DAYTON, OHIO",heroTitle:"A church family in Dayton.",heroText:"New Jerusalem Free Methodist Church gathers every Sunday at 10:00 AM. Worship is mainly in Swahili.",heroPrimary:"Watch a service",heroSecondary:"Plan a visit",heroWelcome:"Visitors are welcome.",markCaption:"FAITH · HOPE · LOVE",featureKicker:"YOU ARE WELCOME",featureName:"New Jerusalem",featureDay:"EVERY SUNDAY",featureAm:"AM",featureLanguage:"Worship is mainly in Swahili",featureDirections:"3661 Evansville Ave · Get directions",heroVerse:"“Bringing hearts to Jesus.”",
    serviceLabel:"SUNDAY WORSHIP",serviceTime:"Sunday · 10:00 AM",languageLabel:"LANGUAGE",serviceLanguage:"Mainly in Swahili",locationLabel:"FIND US",
    worshipEyebrow:"WORSHIP & THE WORD",worshipTitle:"Let’s worship together.",worshipIntro:"Watch sermons, praise and worship, and choir recordings from our church.",playerLabel:"MESSAGES & WORSHIP",youtubeLink:"Open YouTube ↗",tabSermons:"Sermons",tabWorship:"Praise, Worship & Choir",recentVideos:"Latest videos",noteKicker:"YOU ARE WELCOME",noteQuote:"“Behold, I am making all things new.”",noteText:"Recent videos appear here. Choose a playlist to watch sermons or praise and worship.",noteCta:"Come worship with us",
    visitEyebrow:"YOUR FIRST VISIT",visitTitle:"We’d love to meet you.",visitText:"Join us for Sunday worship at 10:00 AM. The service is mainly in Swahili. You’ll find our address and directions below.",visitWhen:"Sunday at 10:00 AM",visitWhenSub:"Worship together every week",directions:"Get directions",visitCardEyebrow:"LET’S CONNECT",visitCardTitle:"Plan a visit",visitCardText:"Send a note before your visit. Your email app will open with a message addressed to the church.",nameLabel:"Your name",contactLabel:"Email or phone",dateLabel:"Date you plan to visit",sendVisit:"Send a message",mailNote:"This opens a message in your email app.",
    ministriesEyebrow:"CHURCH LIFE",ministriesTitle:"Find a way to connect.",ministriesIntro:"Ask about choir, men’s and women’s fellowship, youth, and Bible study.",ministryChoir:"Choir",ministryChoirText:"Praise God together through song.",ministryMen:"Men’s Fellowship",ministryMenText:"Friendship, prayer, and encouragement.",ministryWomen:"Women’s Fellowship",ministryWomenText:"Connection and encouragement in faith.",ministryYouth:"Youth",ministryYouthText:"Helping the next generation grow in faith and purpose.",ministryBible:"Bible Study",ministryBibleText:"Learning the Word and walking together.",ministryFootnote:"Group schedules may change. Please ask during Sunday worship for current details.",
    prayerEyebrow:"YOU ARE NOT ALONE",prayerTitle:"May we pray with you?",prayerText:"Write a note for the church. Your email app will open with your request addressed to us.",prayerLabel:"Your prayer request",confidential:"I would prefer the church to handle this request privately.",sendPrayer:"Share a request",prayerMailNote:"The website does not store your request. Your email app will open; share only what you’re comfortable sending by email.",giveEyebrow:"GIVE WITH JOY",giveTitle:"Help our ministry grow.",giveText:"Every gift supports our church and its ministry.",giveButton:"Ways to give",footerWelcome:"Bringing hearts to Jesus.",
    namePlaceholder:"Enter your name",contactPlaceholder:"How can we reach you?",prayerPlaceholder:"Write your prayer request…",mailLaunch:"Your email app is opening with a message ready to send.",mailMissing:"We couldn’t open your email app. Please contact the church directly.",
    giveHeroEyebrow:"GIVE WITH JOY",giveHeroTitle:"Give with a grateful heart.",giveHeroText:"Thank you for supporting our church and its ministry.",givePanelTitle:"Your generosity matters.",giveVerse:"“God loves a cheerful giver.” — 2 Corinthians 9:7",givePanelText:"Every gift, large or small, supports our ministry. For now, you can give during Sunday worship.",giveOnline:"Give online",giveComing:"For now, giving is available during Sunday worship by cash or envelope. We’ll update this page if another verified option becomes available.",giveStepsTitle:"Giving during worship",giveStep1:"Join us Sunday at 10:00 AM.",giveStep2:"Give by cash or envelope during worship.",giveStep3:"Contact the church if you need a giving statement.",giveBack:"Back home",thankYou:"Thank you. God bless you."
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
    title.textContent = video.title || "Watch on YouTube";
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

const giveButton = $("#give-online");
if (giveButton && CONFIG.giveUrl) {
  giveButton.href = CONFIG.giveUrl;
  giveButton.target = "_blank";
  giveButton.rel = "noopener noreferrer";
  giveButton.hidden = false;
  const givingNote = $("#give-coming");
  if (givingNote) givingNote.hidden = true;
}

const year = $("#year");
if (year) year.textContent = String(new Date().getFullYear());
translatePage();
fetch("videos.json", { cache: "no-store" })
  .then(response => response.ok ? response.json() : {})
  .then(data => { videos = data && typeof data === "object" ? data : {}; renderPlaylist(); })
  .catch(() => {});
