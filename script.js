const resources = [
  [
    "Безкоштовні інструменти",
    "Claude",
    "claude.ai",
    "Найкращий для довгих текстів та копірайтингу. Точний стиль і глибокий аналіз."
  ],
  [
    "Безкоштовні інструменти",
    "NanoBanana в Flow",
    "labs.google",
    "Фотореалістичні зображення через Google Flow."
  ],
  [
    "Безкоштовні інструменти",
    "Gemini",
    "gemini.google.com",
    "AI від Google: аналітика, мультимодальність та екосистема Google."
  ],
  [
    "Безкоштовні інструменти",
    "ChatGPT",
    "chatgpt.com",
    "Тексти, ідеї, код, аналіз зображень та багато іншого."
  ],
  [
    "Безкоштовні інструменти",
    "Google AI Studio",
    "aistudio.google.com",
    "Playground для Gemini та мультимодального аналізу."
  ],
  [
    "Безкоштовні інструменти",
    "Google Labs FX",
    "labs.google",
    "Експериментальні AI-інструменти від Google."
  ],
  [
    "Скріншоти",
    "macOS — гарячі клавіші",
    "support.apple.com",
    "Знімок екрана: ⌘⇧3; область: ⌘⇧4; вікно: ⌘⇧4, потім пробіл."
  ],
  [
    "Скріншоти",
    "Greenshot",
    "getgreenshot.org",
    "Безкоштовна програма для скріншотів та анотацій у Windows."
  ],
  [
    "AI-інструменти",
    "Lovable",
    "lovable.dev",
    "Генерує сайти та вебзастосунки за текстовим описом."
  ],
  [
    "AI-інструменти",
    "Stitch",
    "stitch.withgoogle.com",
    "AI від Google для генерації дизайну інтерфейсів."
  ],
  [
    "AI-інструменти",
    "Aura Build",
    "aura.build",
    "AI-дизайнер для інтерфейсів, лендінгів та UI."
  ],
  [
    "AI-інструменти",
    "Relume",
    "relume.io",
    "Структура сайту, sitemap та вайрфрейми за брифом."
  ],
  [
    "AI-інструменти",
    "Canva",
    "canva.com",
    "Дизайн, відео, презентації, соцмережі та AI-генерація."
  ],
  [
    "AI-інструменти",
    "Kittl",
    "kittl.com",
    "Брендинг, логотипи, постери та графічний дизайн."
  ],
  [
    "AI-інструменти",
    "Lovart",
    "lovart.ai",
    "Презентації, лендінги та маркетингові креативи."
  ],
  [
    "AI-інструменти",
    "NotebookLM",
    "notebooklm.google.com",
    "Питання та відповіді за власними PDF і документами."
  ],
  [
    "AI-інструменти",
    "Notion AI",
    "notion.com",
    "AI для написання, редагування, підсумків та перекладу."
  ],
  [
    "AI-інструменти",
    "Microsoft Copilot",
    "copilot.microsoft.com",
    "AI-пошук, дослідження та брейнштормінг."
  ],
  [
    "AI-інструменти",
    "Perplexity",
    "perplexity.ai",
    "AI-пошуковик із відповідями та посиланнями на джерела."
  ],
  [
    "AI-інструменти",
    "Magnific",
    "magnific.ai",
    "Генерація та апскейл зображень."
  ],
  [
    "AI-інструменти",
    "Midjourney",
    "midjourney.com",
    "Художня генерація зображень, концепт-артів та ілюстрацій."
  ],
  [
    "AI-інструменти",
    "Ideogram",
    "ideogram.ai",
    "Генерація зображень із точним текстом і типографікою."
  ],
  [
    "AI-інструменти",
    "Leonardo AI",
    "leonardo.ai",
    "Генерація зображень, стилі та моделі для концепт-арту."
  ],
  [
    "AI-інструменти",
    "PhotoRoom",
    "photoroom.com",
    "Обробка товарних фото, видалення фону та студійні сцени."
  ],
  [
    "AI-інструменти",
    "Flair",
    "flair.ai",
    "Створення рекламних візуалів із фото продукту."
  ],
  [
    "AI-інструменти",
    "WeShop",
    "weshop.ai",
    "Студійні фото одягу й товарів за допомогою AI."
  ],
  [
    "AI-відео та анімації",
    "Weave",
    "weave.figma.com",
    "Нодові AI-воркфлоу для зображень і відео."
  ],
  [
    "AI-відео та анімації",
    "Higgsfield",
    "higgsfield.ai",
    "AI-відео та сторітелінг для рекламного контенту."
  ],
  [
    "AI-відео та анімації",
    "Kling AI",
    "klingai.com",
    "Фотореалістична генерація відео та плавні рухи."
  ],
  [
    "AI-відео та анімації",
    "Veo у Flow",
    "labs.google",
    "Генерація відео від Google DeepMind."
  ],
  [
    "AI-відео та анімації",
    "Pika",
    "pika.art",
    "Перетворення тексту або зображення на анімацію."
  ],
  [
    "AI-відео та анімації",
    "Hailuo AI",
    "hailuoai.video",
    "Швидка AI-генерація відео."
  ],
  [
    "AI-відео та анімації",
    "Runway",
    "runwayml.com",
    "Генерація відео, ротоскопія та AI-відеоредагування."
  ],
  [
    "AI-відео та анімації",
    "Kaiber",
    "kaiber.ai",
    "Художня стилізація відео та анімація."
  ],
  [
    "AI-відео та анімації",
    "Luma Dream Machine",
    "lumalabs.ai",
    "Генерація відео та кінематографічні рухи камери."
  ],
  [
    "AI-відео та анімації",
    "Autodesk Flow Studio",
    "autodesk.com",
    "3D-персонажі, інтеграція у відео та VFX."
  ],
  [
    "UI-компоненти та анімації",
    "GSAP",
    "gsap.com",
    "Бібліотека анімацій, ScrollTrigger та SVG-ефекти."
  ],
  [
    "UI-компоненти та анімації",
    "React Bits",
    "reactbits.dev",
    "Анімовані React-компоненти з готовим кодом."
  ],
  [
    "UI-компоненти та анімації",
    "21st.dev",
    "21st.dev",
    "Спільнотні React-компоненти для швидкої розробки."
  ],
  [
    "UI-компоненти та анімації",
    "Aceternity UI",
    "ui.aceternity.com",
    "Анімовані компоненти, ефекти та UI-блоки."
  ],
  [
    "UI-компоненти та анімації",
    "HyperUI",
    "hyperui.dev",
    "Безкоштовні Tailwind CSS компоненти."
  ],
  [
    "UI-компоненти та анімації",
    "Uibits",
    "uibits.co",
    "Бібліотека UI-елементів та готових секцій."
  ],
  [
    "UI-компоненти та анімації",
    "Figma Community",
    "figma.com/community",
    "UI-кіти, шаблони та компоненти від спільноти."
  ],
  [
    "UI-компоненти та анімації",
    "Siteforge",
    "siteforge.io",
    "Генерація sitemap, каркасів та контент-структур."
  ],
  [
    "UI-компоненти та анімації",
    "Jitter",
    "jitter.video",
    "Motion та UI-анімації, інтеграція з Figma."
  ],
  [
    "UI-компоненти та анімації",
    "Spline",
    "spline.design",
    "Інтерактивна 3D-графіка прямо у браузері."
  ],
  [
    "UI-компоненти та анімації",
    "VN Video Editor",
    "apps.apple.com",
    "Мобільний відеоредактор із багатошаровою шкалою."
  ],
  [
    "UI-компоненти та анімації",
    "CapCut",
    "capcut.com",
    "Відеомонтаж, AI-субтитри, шаблони та ефекти."
  ],
  [
    "UI-компоненти та анімації",
    "HeyGen",
    "heygen.com",
    "AI-аватари, відео та синтез мовлення."
  ],
  [
    "UI-компоненти та анімації",
    "ElevenLabs",
    "elevenlabs.io",
    "Синтез голосу та аудіо за допомогою AI."
  ],
  [
    "UI-компоненти та анімації",
    "Suno",
    "suno.com",
    "Генерація музики та пісень за текстовим описом."
  ],
  [
    "UI-компоненти та анімації",
    "Make",
    "make.com",
    "Візуальна автоматизація сервісів та робочих процесів."
  ],
  [
    "UI-компоненти та анімації",
    "v0",
    "v0.app",
    "Генерація UI та React-коду від Vercel."
  ],
  [
    "Фото, відео та стоки",
    "Unsplash",
    "unsplash.com",
    "Велика добірка фотографій."
  ],
  [
    "Фото, відео та стоки",
    "Pexels",
    "pexels.com",
    "Фото та відео для творчих проєктів."
  ],
  [
    "Фото, відео та стоки",
    "Pixabay",
    "pixabay.com",
    "Фото, відео, вектори та ілюстрації."
  ],
  [
    "Фото, відео та стоки",
    "StockSnap",
    "stocksnap.io",
    "Безкоштовні стокові фотографії."
  ],
  [
    "Фото, відео та стоки",
    "Kaboompics",
    "kaboompics.com",
    "Lifestyle та інтер'єрні фото з палітрами кольорів."
  ],
  [
    "Фото, відео та стоки",
    "Burst",
    "burst.shopify.com",
    "Фото для e-commerce та бізнесу."
  ],
  [
    "Фото, відео та стоки",
    "FoodiesFeed",
    "foodiesfeed.com",
    "Фотографії їжі та напоїв."
  ],
  [
    "Фото, відео та стоки",
    "Stockvault",
    "stockvault.net",
    "Фото, текстури та графіка."
  ],
  [
    "Фото, відео та стоки",
    "Magdeleine",
    "magdeleine.co",
    "Кураторські художні фотографії."
  ],
  [
    "Фото, відео та стоки",
    "FreePhotos.cc",
    "freephotos.cc",
    "Агрегатор пошуку за кількома фотостоками."
  ],
  [
    "Фото, відео та стоки",
    "Icons8 Photos",
    "icons8.com/photos",
    "Фото та візуали для інтерфейсів."
  ],
  [
    "Фото, відео та стоки",
    "Coverr",
    "coverr.co",
    "Безкоштовні HD та 4K відео."
  ],
  [
    "Фото, відео та стоки",
    "Mixkit",
    "mixkit.co",
    "Відео, музика, звуки та шаблони."
  ],
  [
    "Фото, відео та стоки",
    "Videezy",
    "videezy.com",
    "HD/4K відео, шаблони та motion-графіка."
  ],
  [
    "Фото, відео та стоки",
    "Dareful",
    "dareful.com",
    "4K відео та пейзажі."
  ],
  [
    "Фото, відео та стоки",
    "Splitshire",
    "splitshire.com",
    "Авторська добірка фото та відео."
  ],
  [
    "Фото, відео та стоки",
    "Motion Places",
    "motionplaces.com",
    "Відео міст та локацій."
  ],
  [
    "Фото, відео та стоки",
    "Pexels Videos",
    "pexels.com/videos",
    "Відеостоки від Pexels."
  ],
  [
    "Фото, відео та стоки",
    "Pixabay Videos",
    "pixabay.com/videos",
    "Безкоштовні відео."
  ],
  [
    "Натхнення і референси",
    "Land-book",
    "land-book.com",
    "Галерея сайтів та лендінгів із пошуком за нішами."
  ],
  [
    "Натхнення і референси",
    "Awwwards",
    "awwwards.com",
    "Добірка сайтів із виразним вебдизайном."
  ],
  [
    "Натхнення і референси",
    "Minimal Gallery",
    "minimal.gallery",
    "Галерея мінімалістичних сайтів."
  ],
  [
    "Натхнення і референси",
    "Recent Design",
    "recent.design",
    "Свіжі вебдизайн-референси."
  ],
  [
    "Натхнення і референси",
    "MotionSites",
    "motionsites.ai",
    "Сайти з анімаціями та ідеями для промптів."
  ],
  [
    "Натхнення і референси",
    "Dribbble",
    "dribbble.com",
    "UI-концепти, окремі блоки та дизайн-ідеї."
  ],
  [
    "Натхнення і референси",
    "Hero Gallery",
    "hero.gallery",
    "Колекція перших екранів сайтів."
  ],
  [
    "Натхнення і референси",
    "Supahero",
    "supahero.io",
    "Референси hero-секцій та лендінгів."
  ],
  [
    "Натхнення і референси",
    "Navbar Gallery",
    "navbar.gallery",
    "Галерея меню та навігацій."
  ],
  [
    "Натхнення і референси",
    "Pricing Pages",
    "pricingpages.design",
    "Референси сторінок із тарифами."
  ],
  [
    "Натхнення і референси",
    "CTA Gallery",
    "cta.gallery",
    "Галерея блоків із закликом до дії."
  ],
  [
    "Натхнення і референси",
    "Footer Design",
    "footer.design",
    "Ідеї та приклади футерів."
  ],
  [
    "Натхнення і референси",
    "Deck Gallery",
    "deck.gallery",
    "Галерея презентацій."
  ],
  [
    "Натхнення і референси",
    "Behance",
    "behance.net",
    "Портфоліо, кейси та презентації."
  ],
  [
    "Натхнення і референси",
    "Cosmos",
    "cosmos.so",
    "Візуальні добірки та пошук натхнення."
  ],
  [
    "Натхнення і референси",
    "Pinterest",
    "pinterest.com",
    "Зображення, деталі, мудборди та настрій."
  ],
  [
    "Іконки, шрифти і асети",
    "Ionicons",
    "ionic.io/ionicons",
    "Відкриті іконки для вебу та мобайлу."
  ],
  [
    "Іконки, шрифти і асети",
    "Flaticon",
    "flaticon.com",
    "Велика бібліотека іконок."
  ],
  [
    "Іконки, шрифти і асети",
    "Feather Icons",
    "feathericons.com",
    "Мінімалістичні open-source іконки."
  ],
  [
    "Іконки, шрифти і асети",
    "Noun Project",
    "thenounproject.com",
    "Символи та піктограми на різні теми."
  ],
  [
    "Іконки, шрифти і асети",
    "Icons8",
    "icons8.com",
    "Іконки, фото, ілюстрації та музика."
  ],
  [
    "Іконки, шрифти і асети",
    "Font Awesome",
    "fontawesome.com",
    "Популярна бібліотека веб-іконок."
  ],
  [
    "Іконки, шрифти і асети",
    "CSS.gg",
    "css.gg",
    "Колекція CSS-іконок."
  ],
  [
    "Іконки, шрифти і асети",
    "Iconscout",
    "iconscout.com",
    "Іконки, 3D-асети та Lottie."
  ],
  [
    "Іконки, шрифти і асети",
    "unDraw",
    "undraw.co",
    "SVG-ілюстрації з налаштуванням кольору."
  ],
  [
    "Іконки, шрифти і асети",
    "Open Peeps",
    "openpeeps.com",
    "Бібліотека персонажів для ілюстрацій."
  ],
  [
    "Іконки, шрифти і асети",
    "Absurd Design",
    "absurd.design",
    "Незвичайні сюрреалістичні ілюстрації."
  ],
  [
    "Іконки, шрифти і асети",
    "Shapefest",
    "shapefest.com",
    "3D-форми та PNG-асети."
  ],
  [
    "Іконки, шрифти і асети",
    "Humaaans",
    "humaaans.com",
    "Ілюстрації людей у mix-and-match стилі."
  ],
  [
    "Іконки, шрифти і асети",
    "DrawKit",
    "drawkit.com",
    "Ілюстрації та графічні набори."
  ],
  [
    "Іконки, шрифти і асети",
    "Pixcap",
    "pixcap.com",
    "3D-мокапи та ілюстрації."
  ],
  [
    "Іконки, шрифти і асети",
    "Streamline",
    "streamlinehq.com",
    "Бібліотека іконок та ілюстрацій."
  ],
  [
    "Іконки, шрифти і асети",
    "Google Fonts",
    "fonts.google.com",
    "Каталог шрифтів для вебу."
  ],
  [
    "Іконки, шрифти і асети",
    "Font Squirrel",
    "fontsquirrel.com",
    "Шрифти та інструменти для вебшрифтів."
  ],
  [
    "Іконки, шрифти і асети",
    "Befonts",
    "befonts.com",
    "Добірка безкоштовних шрифтів."
  ],
  [
    "Іконки, шрифти і асети",
    "FontSpace",
    "fontspace.com",
    "Шрифти з пошуком за категоріями."
  ],
  [
    "Іконки, шрифти і асети",
    "DaFont",
    "dafont.com",
    "Декоративні та display-шрифти."
  ],
  [
    "Іконки, шрифти і асети",
    "Fonts Arena",
    "fontsarena.com",
    "Кураторські шрифти та пари."
  ],
  [
    "Іконки, шрифти і асети",
    "Coolors",
    "coolors.co",
    "Генератор колірних палітр."
  ],
  [
    "Іконки, шрифти і асети",
    "Noise & Gradient",
    "noiseandgradient.com",
    "Градієнти з текстурою та зернистістю."
  ],
  [
    "Іконки, шрифти і асети",
    "WebGradients",
    "webgradients.com",
    "Колекція готових CSS-градієнтів."
  ],
  [
    "Іконки, шрифти і асети",
    "Picular",
    "picular.co",
    "Пошук кольорів за словами."
  ],
  [
    "Іконки, шрифти і асети",
    "CSS Gradient",
    "cssgradient.io",
    "Генератор градієнтів із CSS-кодом."
  ]
];
const icons=["✳","▣","✦","▶","⌘","▧","↗","◈"];
const nav=document.querySelector("#categoryNav"), sections=document.querySelector("#resourceSections");
const search=document.querySelector("#searchInput"), info=document.querySelector("#activeInfo");
let selected="all", favorites=JSON.parse(localStorage.getItem("resource-room-favorites")||"[]"), sortAZ=true;
const categories=[...new Set(resources.map(r=>r[0]))];
const categoryIcons={"Безкоштовні інструменти":"✳","Скріншоти":"▣","AI-інструменти":"✦","AI-відео та анімації":"▶","UI-компоненти та анімації":"⌘","Фото, відео та стоки":"▧","Натхнення і референси":"↗","Іконки, шрифти і асети":"◈"};
const slug=s=>s.toLowerCase().replaceAll(" ","-");
function renderNav(){nav.innerHTML=`<button class="nav-item ${selected==="all"?"active":""}" data-filter="all"><span class="nav-icon">▦</span> Усі ресурси <span class="nav-count">${resources.length}</span></button>`+categories.map(c=>`<button class="nav-item ${selected===c?"active":""}" data-filter="${c}"><span class="nav-icon">${categoryIcons[c]}</span>${c}<span class="nav-count">${resources.filter(r=>r[0]===c).length}</span></button>`).join("");nav.querySelectorAll("button").forEach(b=>b.onclick=()=>setFilter(b.dataset.filter));}
function render(){const q=search.value.trim().toLowerCase();let list=resources.filter(r=>(selected==="all"||selected==="favorites"||r[0]===selected)&&(selected!=="favorites"||favorites.includes(r[1]))&&(!q||r.join(" ").toLowerCase().includes(q)));if(sortAZ)list.sort((a,b)=>a[1].localeCompare(b[1],"uk"));else list.sort((a,b)=>resources.indexOf(a)-resources.indexOf(b));document.querySelector("#totalCount").textContent=resources.length;document.querySelector("#categoryCount").textContent=categories.length;document.querySelector("#favCount").textContent=favorites.length;document.querySelector("#favoritesFilter").classList.toggle("active",selected==="favorites");document.querySelector("#allFilter").classList.toggle("active",selected!=="favorites");info.textContent=q?`${list.length} результатів за запитом «${search.value}»`:selected==="favorites"?"Ваші збережені ресурси":selected!=="all"?selected:"";
let groups=selected==="all"&&!q?categories:[...new Set(list.map(r=>r[0]))];let html="";groups.forEach((cat,i)=>{let items=list.filter(r=>r[0]===cat);if(!items.length)return;html+=`<section class="resource-section" id="${slug(cat)}"><div class="section-head"><div><div class="section-kicker">0${categories.indexOf(cat)+1} / CATEGORY</div><h2 class="section-title">${cat}</h2></div><span class="section-count">${String(items.length).padStart(2,"0")} RESOURCES</span></div><div class="resource-grid">${items.map(r=>card(r)).join("")}</div></section>`});sections.innerHTML=html||`<div class="empty"><strong>Нічого не знайдено</strong>Спробуй інший запит або обери іншу категорію.</div>`;sections.querySelectorAll("[data-fav]").forEach(b=>b.onclick=()=>toggleFav(b.dataset.fav));}
function card(r){
  const [cat,name,domain,desc]=r;
  const saved=favorites.includes(name);
  const host=String(domain).replace('https://','').replace('http://','').replace('www.','').split('/')[0];
  const url='https://'+host;
  const logo='https://www.google.com/s2/favicons?domain='+encodeURIComponent(host)+'&sz=128';
  const categoryIcon=categoryIcons[cat]||'✳';
  const isScreenshot=cat==='Скріншоти';
  const screenshotDetails=name.includes('macOS')
    ? '<div class="shortcut-preview"><span>⌘</span><span>⇧</span><span>3</span><small>Весь екран</small><span>⌘</span><span>⇧</span><span>4</span><small>Область</small></div>'
    : (isScreenshot ? '<div class="shortcut-preview"><span>⊞</span><span>⇧</span><span>S</span><small>Виділена область</small><span>Alt</span><span>PrtSc</span><small>Поточне вікно</small></div>' : '');
  return `<article class="resource-card ${isScreenshot?'shortcut-card':''}">
    <div class="card-top"><div class="resource-identity"><span class="favicon-wrap"><img class="favicon-img" src="${logo}" alt="${name} logo" loading="lazy" onerror="this.hidden=true;this.parentElement.classList.add('no-logo')"><span class="favicon-fallback">${name.slice(0,1)}</span></span><span class="card-category"><span class="category-symbol">${categoryIcon}</span>${cat}</span></div>
    <div class="card-actions"><button class="card-action ${saved?'saved':''}" data-fav="${name}" title="${saved?'Прибрати з обраного':'В обране'}">${saved?'♥':'♡'}</button></div></div>
    <h3>${name}</h3><p>${desc}</p>${screenshotDetails}
    <div class="card-foot"><span class="domain">${host}</span><a class="visit" href="${url}" target="_blank" rel="noopener">Відкрити ↗</a></div>
  </article>`;
}
function toggleFav(name){favorites=favorites.includes(name)?favorites.filter(x=>x!==name):[...favorites,name];localStorage.setItem("resource-room-favorites",JSON.stringify(favorites));render();}
function setFilter(f){selected=f;renderNav();render();}
document.querySelector("#allFilter").onclick=()=>setFilter("all");document.querySelector("#favoritesFilter").onclick=()=>setFilter("favorites");document.querySelector(".sidebar-bottom [data-filter=\"favorites\"]").onclick=()=>setFilter("favorites");search.addEventListener("input",render);document.querySelector("#sortButton").onclick=()=>{sortAZ=!sortAZ;document.querySelector("#sortButton").innerHTML=sortAZ?"A–Z <span>↕</span>":"Original <span>↕</span>";render();};
document.querySelector("#themeToggle").onclick=()=>{let dark=document.documentElement.dataset.theme!=="dark";document.documentElement.dataset.theme=dark?"dark":"light";localStorage.setItem("resource-room-theme",dark?"dark":"light");};if(localStorage.getItem("resource-room-theme")==="dark")document.documentElement.dataset.theme="dark";
document.addEventListener("keydown",e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==="k"){e.preventDefault();search.focus();}if(e.key==="Escape"){search.value="";search.blur();render();}});
renderNav();render();
