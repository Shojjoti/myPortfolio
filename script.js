
const DATA = {
  stack: ['HTML','CSS','JavaScript','React','TypeScript','Tailwind CSS','Java','.NET','Arduino','Figma','Git & GitHub'],

  work: [
    ['2022 – 2023','Sales Executive · Tasty Treat','Hit sales targets and delivered customer service.'],
    ['2021 – 2022','Affiliate Manager · 10 Minute School','Ran affiliate campaigns and met monthly targets.'],
    ['2021 - 2021','Info-graphic Designer · 10 Minute School','Designed lecture slides for live classes.'],
    ['2020 – 2021','Intern · Cox Bazar Mall','Customer service, invoicing and digital sales.']
  ],
  lead: [
    ['2025 – 2026','General Member · AIUB Drama Club','Drama Acting, Workshops and event organizing.'],
    ['2023 – Present','General Member · AIUB Computer Club','Workshops, seminars and event organizing.'],
    ['2020 – 2024','District Coordinator · National Newspaper Olympiad','Registrations, schedules and logistics with schools.'],
    ['2020 – 2022','Voice Artist & Design Executive · Writers’ Club BD','Audio production and graphic design.']
  ],

  projects: [
    {t:'Wedding Management System', d:'Plan a wedding end to end through one agency platform.', tag:'Java', video:'images/Projects/WeddingM.mp4'},
    {t:'Fire & Smoke Detection', d:'Real-time detection with a flame sensor, buzzer and LCD display for safety alerts.', tag:'Arduino · IoT', video:'images/Projects/DLC Project.mp4'},
    {t:'Automated Car Parking', d:'Sensors and a microcontroller automate vehicle entry, exit and space detection.', tag:'Arduino · Embedded', video:'images/Projects/trafficControl .mp4'},
    {t:'DevelopersMeet Fontend', d:'Fully responsive website', tag:'HTML · CSS', img:'images/Projects/DevelopersMeet.png', gh:'https://github.com/Shojjoti/developerMeet_assignment1' , live:'https://shojjoti.github.io/developerMeet_assignment1/'},
    {t:'BloodBridge Website', d:'Fully responsive website among Donor and Blood Sceakers.', tag:'PHP · JavaScript · CSS', img:'images/Projects/BloodBridge.png', gh:'https://github.com/Shojjoti/BloodBridge' },
    {t:'Tea House Website', d:'Fully responsive website for a tea shop.', tag:'HTML · Tailwind CSS · DaisyUI', img:'images/Projects/treeHouse.png', gh:'https://github.com/Shojjoti/tea-shop-ad-page'},
    {t:'Penguin Fashion', d:'Winter collection e-commerce website.', tag:'HTML · CSS', img:'images/Projects/panguin.png', gh:'https://github.com/Shojjoti/Penguin-fashion-web', live:'https://shojjoti.github.io/Penguin-fashion-web/'},
    {t:'Rinterio', d:'Barn house interior website mixing rustic charm with a modern look.', tag:'HTML · CSS', img:'images/Projects/BarnHouse.png', gh:'https://github.com/Shojjoti/Barn_house_assignment03', live:'https://shojjoti.github.io/Barn_house_assignment03/'},
    {t:'Biker Zone', d:'Bike shop website to browse the available models.', tag:'HTML · CSS', img:'images/Projects/bike.png', gh:'https://github.com/Shojjoti/Biker_Zone_Web', live:'https://shojjoti.github.io/Biker_Zone_Web/'},
    {t:'Fitness Gym', d:'Fitness and health content site with recipes and transformation stories.', tag:'HTML · CSS', img:'images/Projects/fitness.png', gh:'https://github.com/Shojjoti/second-assignment', live:'https://shojjoti.github.io/second-assignment/'},
    {t:'Online Portfolio Demo', d:'A demo e-portfolio built with HTML and CSS.', tag:'HTML · CSS', img:'images/Projects/Assignment1.png', gh:'https://github.com/Shojjoti/First-assignment', live:'https://shojjoti.github.io/First-assignment/'}
  ],

  certs: [['images/EnviromentClub.jpg','Environment Club'],['images/StadiumRun.png', 'Stadium Run'], ['images/julyRun.jpeg', 'July Run'],['images/ADCNational.jpeg','ADCNational'] ,['images/CGF.jpeg', 'CGF'],['images/leaderShip.jpeg','Leadership'],['images/ParticipationSummit.jpeg','Leadership Summit participation']],

  illustrations: ['AmbigramShoshi','Face1','avro','body','body2','body3','body4','eye','eye2','face2','face3','face4','girl','humayuh','kodom','lip','people','people2','people3','sunset','typo'].map(n => 'images/Illustration/' + n + '.jpg'),

  reviews: [
    {t:'শব্দজাল', rate:'3.9 / 5', img:'images/book2.jpg', d:'A psychological thriller where a professor fights a bomber with words.', url:'https://www.instagram.com/p/COuESZFHZIV/'},
    {t:'জাদুঘর পাতা আছে এই এখানে', rate:'4.5 / 5', img:'images/book3.jpg', d:'Campus politics and the hills, joined into one sharp plot.', url:'https://www.instagram.com/p/CRExxxAHBkf/'},
    {t:'জলের দেশে স্থলপদ্ম', rate:'Short stories', img:'images/book1.jpg', d:'Stories on hunger, power and survival.', url:'https://www.instagram.com/p/COot53nH6Te/'},
    {t:'তেইল্যা চোরা', rate:'Novel', img:'images/book4.jpg', d:'A thief’s life that turns into a Liberation War story.', url:'https://www.instagram.com/p/CSUr2VrJDuY/'},
    {t:'অন্ধ জাদুকর', rate:'Biography', img:'images/book 6.jpg', d:'Manto’s portrait of Mirza Ghalib.', url:'https://www.instagram.com/p/CqLwedAyhXO/'}
  ],
  bookshots: ['book5.jpg','book6.jpg','book7.jpg','book8 .png','book9.jpg','book10.png','book11.png'].map(n => 'images/' + n),

  /* Travel page: cat is the filter group, cap is the hover caption */
  photos: [
    ['p1.jpg','Hills','Hill trek'],['p13.jpg','Hills','Camping above the clouds'],['Shaka.jpg','Hills','Hill trek'],['p12.jpg','Hills','Hill village'],['p3.jpg','Hills','Hammock break'],['p10.jpg','Hills','Rocky trail'],['p2.jpg','Hills','Night sky'],
    ['p6.jpg','Waterfalls','Waterfall'],['p7.jpg','Waterfalls','Waterfall'],['p8.jpg','Waterfalls','Waterfall'],['p9.jpg','Waterfalls','Waterfall trail'],['p14.jpg','Waterfalls','Waterfall'],['p15.jpg','Waterfalls','Waterfall'],['p16.jpg','Waterfalls','Waterfall'],
    ['images/kk1.jpg','Tea & plains','Kazi & Kazi Tea Estate'],['kk3.jpg','Tea & plains','Kazi & Kazi Tea Estate'],['kk4.jpg','Tea & plains','Kazi & Kazi Tea Estate'],['kk6.jpg','Tea & plains','Kazi & Kazi Tea Estate'],['kk7.jpg','Tea & plains','Kazi & Kazi Tea Estate'],['TZero.jpg','Tea & plains','Tetulia Zero Point']
  ].map(([f,cat,cap]) => ({src: f.startsWith('images/') ? f : 'images/traveling/' + f, cat, cap})),
  videos: [
    ['Sajek.mp4','Exploring Sajek Valley'],['Saree.mp4','Beauty of Bandarban'],['alikhadam.mp4','The cloudy road of Alikadam'],['hiddenJam.mp4','Hidden trail of Bandarban'],['jamrum.mp4','Jamrum Waterfall'],['waterfallLanglok.mp4','The mighty Langlok'],['thanci.mp4','Travel Bangladesh']
  ].map(([f,t]) => ({src:'images/traveling/' + f, t}))
};

/* ============ helpers ============ */
const $ = (s, r = document) => r.querySelector(s);
const u = p => encodeURI(p);
const html = (el, s) => { if (el) el.innerHTML = s; };
const store = (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} };
const zoomImg = (src, alt = '') => `<button class="zoom" aria-label="Open image"><img src="${u(src)}" alt="${alt}" loading="lazy"></button>`;

/* ============ sidebar ============ */
const isTravel = document.body.dataset.page === 'travel';
const NAV = [
  ['home','Home','M3 10.5 12 3l9 7.5V21H3z'],
  ['about','About','M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6'],
  ['education','Education','M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5'],
  ['experience','Experience','M12 3l9 5-9 5-9-5zM3 13l9 5 9-5'],
  ['projects','Projects','M8 7l-5 5 5 5M16 7l5 5-5 5'],
  ['certificates','Certificates','M12 14a5 5 0 100-10 5 5 0 000 10zM8.5 13.5 7 21l5-3 5 3-1.5-7.5'],
  ['design','Design','M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4z'],
  ['books','Books','M4 4h6a3 3 0 013 3v13a2 2 0 00-2-2H4zM20 4h-6a3 3 0 00-3 3v13a2 2 0 012-2h7z'],
  ['travel','Travel','M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11zM12 12a2 2 0 100-4 2 2 0 000 4z'],
  ['contact','Contact me','M3 5h18v14H3zM3 6l9 7 9-7']
];
const side = $('#side');
const mobile = () => window.matchMedia('(max-width: 900px)').matches;
const themeLabel = () => document.documentElement.dataset.theme === 'dark' ? '☀ Light' : '☾ Dark';

function href(id) {
  if (id === 'travel') return 'travel.html';
  return (isTravel ? 'index.html' : '') + '#' + id;
}
html(side, `
  <div class="side-top"><a class="logo" href="index.html" aria-label="Home">S<i>.</i></a>
  <button class="side-btn" id="collapse" aria-label="Collapse or expand sidebar">‹</button></div>
  <nav class="nav">${NAV.map(([id, name, d]) => `<a href="${href(id)}" data-id="${id}" aria-label="${name}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${d}"/></svg><span class="lbl">${name}</span></a>`).join('')}</nav>
  <div class="side-bottom"><button class="theme" id="theme">${themeLabel()}</button><div class="pill">shojjoti.github.io</div></div>`);

const setActive = id => side.querySelectorAll('.nav a').forEach(a => a.classList.toggle('on', a.dataset.id === id));
setActive(isTravel ? 'travel' : 'home');

$('#collapse').onclick = () => {
  if (mobile()) return side.classList.remove('open');
  const min = document.documentElement.classList.toggle('min');
  store('side', min ? 'min' : 'full');
};
$('#theme').onclick = e => {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  document.documentElement.dataset.theme = next;
  store('theme', next);
  e.currentTarget.textContent = themeLabel();
};
$('#menu').onclick = () => side.classList.add('open');
side.addEventListener('click', e => { if (mobile() && e.target.closest('.nav a')) side.classList.remove('open'); });
document.addEventListener('click', e => { if (mobile() && side.classList.contains('open') && !e.target.closest('#side, #menu')) side.classList.remove('open'); });

/* highlight the section in view (home page only) */
if (!isTravel && 'IntersectionObserver' in window) {
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) setActive(en.target.id); }), { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('main section[id]').forEach(s => io.observe(s));
}

/* ============ lightbox ============ */
const lb = $('#lb');
document.addEventListener('click', e => {
  const z = e.target.closest('.zoom');
  if (z && lb) { $('img', lb).src = $('img', z).src; lb.showModal(); }
  else if (e.target === lb) lb.close();
});

//$('#yr') && ($('#yr').textContent = new Date().getFullYear());
$('#lbx') && ($('#lbx').onclick = () => lb.close());

/* ============ home page ============ */
if (!isTravel) {
  html($('#stack'), DATA.stack.map(k => `<li>${k}</li>`).join(''));

  const tabs = $('#expTabs'), list = $('#expList');
  const drawExp = key => {
    html(tabs, [['work','Work'],['lead','Leadership']].map(([k, l]) => `<button role="tab" aria-selected="${k === key}" data-k="${k}">${l}</button>`).join(''));
    html(list, DATA[key].map(r => `<div class="t-row"><span class="tag">${r[0]}</span><div><h3>${r[1]}</h3><p class="sub">${r[2]}</p></div></div>`).join(''));
  };
  tabs.addEventListener('click', e => { const b = e.target.closest('button'); if (b) drawExp(b.dataset.k); });
  drawExp('work');

  html($('#projects-grid'), DATA.projects.map(p => `
    <article class="panel card">
      ${p.video ? `<video class="media" src="${u(p.video)}" controls preload="metadata" playsinline></video>` : `<div class="media">${zoomImg(p.img, p.t + ' screenshot')}</div>`}
      <div class="body"><span class="tag">${p.tag}</span><h3>${p.t}</h3><p>${p.d}</p>
      <div class="links">${p.gh ? `<a href="${p.gh}" target="_blank" rel="noopener">GitHub →</a>` : ''}${p.live ? `<a href="${p.live}" target="_blank" rel="noopener">Live demo →</a>` : ''}</div></div>
    </article>`).join(''));

  html($('#certs'), DATA.certs.map(([src, cap]) => `<div class="cert">${zoomImg(src, cap + ' certificate')}</div>`).join(''));
  html($('#illustrations'), DATA.illustrations.map(s => `<div class="item">${zoomImg(s, 'Illustration')}</div>`).join(''));
  html($('#bookshots'), DATA.bookshots.map(s => `<div class="item">${zoomImg(s, 'Book photography')}</div>`).join(''));
  html($('#reviews'), DATA.reviews.map(b => `
    <a class="panel card" href="${b.url}" target="_blank" rel="noopener">
      <div class="media" style="aspect-ratio:16/9"><img src="${u(b.img)}" alt="${b.t}" loading="lazy" style="width:100%;height:100%;object-fit:cover"></div>
      <div class="body"><span class="rating">${b.rate}</span><h3>${b.t}</h3><p>${b.d}</p><div class="links">Read review →</div></div>
    </a>`).join(''));

  $('#mail').addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(e.target), n = f.get('name'), em = f.get('email');
    const body = f.get('msg') + '\n\n' + n + ' <' + em + '>';
    location.href = 'mailto:shojjotihhossenbd30@gmail.com?subject=' + encodeURIComponent('Portfolio message from ' + n) + '&body=' + encodeURIComponent(body);
  });
}

/* ============ travel page ============ */
if (isTravel) {
  const cats = ['All', ...new Set(DATA.photos.map(p => p.cat))];
  const draw = c => {
    html($('#photoTabs'), cats.map(k => `<button aria-selected="${k === c}" data-c="${k}">${k}</button>`).join(''));
    html($('#gallery'), DATA.photos.filter(p => c === 'All' || p.cat === c).map(p => `<figure>${zoomImg(p.src, p.cap)}<figcaption>${p.cap}</figcaption></figure>`).join(''));
  };
  $('#photoTabs').addEventListener('click', e => { const b = e.target.closest('button'); if (b) draw(b.dataset.c); });
  draw('All');
  html($('#videos'), DATA.videos.map(v => `<div class="panel vid"><video src="${u(v.src)}" controls preload="metadata" playsinline></video><p>${v.t}</p></div>`).join(''));
}

/* only one video plays at a time + pause when scrolled out of view */
document.addEventListener('play', e => {
  if (e.target.tagName === 'VIDEO')
    document.querySelectorAll('video').forEach(v => { if (v !== e.target) v.pause(); });
}, true);

if ('IntersectionObserver' in window) {
  const vo = new IntersectionObserver(es => es.forEach(en => { if (!en.isIntersecting) en.target.pause(); }), { threshold: 0.25 });
  document.querySelectorAll('video').forEach(v => vo.observe(v));
}
