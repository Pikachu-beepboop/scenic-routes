// Zentrale Übersetzungs-Tabelle. Jeder Key hat einen englischen, deutschen
// und russischen Text. Neue Texte einfach hier ergänzen und im JSX mit
// t("mein.key") statt dem hartcodierten String verwenden.
//
// Konvention für Keys: bereich.unterbereich.name (z.B. "nav.explore")
//
// GEÄNDERT: Reihenfolge nach Seiten sortiert (Gemeinsam → Homepage → Explore →
// Route-Detail → Plan → Trip → My Trips → About → Login → Kontakt → Profil).
// Inhalt und Keys sind unverändert.

export const translations = {

  // ==================== Gemeinsam (alle Seiten): Navigation, Allgemein, Footer ====================

  // Navigation — auf allen Seiten identisch
  "nav.explore":    { en: "Explore Routes",  de: "Routen entdecken", ru: "Маршруты" },
  "nav.about":      { en: "About",           de: "Über uns",         ru: "О нас" },
  "nav.planTrip":   { en: "Plan Trip",       de: "Route planen",     ru: "Спланировать поездку" },
  "nav.myTrips":    { en: "My Trips",        de: "Meine Trips",      ru: "Мои поездки" },
  "nav.login":      { en: "Login",           de: "Anmelden",         ru: "Войти" },
  "nav.profile":    { en: "Profile",         de: "Profil",           ru: "Профиль" },
  "nav.signOut":    { en: "Sign Out",        de: "Abmelden",         ru: "Выйти" },
  "nav.adminPanel": { en: "Admin Panel",     de: "Admin-Bereich",    ru: "Панель администратора" },
  "nav.navigate":   { en: "Navigate",        de: "Navigation",       ru: "Навигация" },
  "nav.account":    { en: "Account",         de: "Konto",            ru: "Аккаунт" },
  "nav.openMenu":      { en: "Open menu",   de: "Menü öffnen",       ru: "Открыть меню" },
  "nav.scenicRoadAlt": { en: "Scenic road", de: "Malerische Straße", ru: "Живописная дорога" },

  // Allgemein
  "common.saveChanges":  { en: "Save Changes",              de: "Änderungen speichern",           ru: "Сохранить изменения" },
  "common.saving":       { en: "Saving...",                 de: "Wird gespeichert...",             ru: "Сохранение..." },
  "common.cancel":       { en: "Cancel",                    de: "Abbrechen",                        ru: "Отмена" },
  "common.theme":        { en: "Theme",                     de: "Design",                           ru: "Тема" },
  "common.roleExplorer": { en: "Scenic Route Explorer",     de: "Landschaftsrouten-Entdecker",       ru: "Исследователь живописных маршрутов" },
  "common.comingSoon":   { en: "Coming Soon",               de: "Demnächst verfügbar",              ru: "Скоро" },
  "common.of":               { en: "of",                                      de: "von",                                       ru: "из" },
  "common.routes":           { en: "routes",                                  de: "Routen",                                    ru: "маршрутов" },

  // Footer-Spalten
  "footer.col.explore": { en: "Explore", de: "Entdecken", ru: "Исследовать" },
  "footer.col.about":   { en: "About",   de: "Über uns",  ru: "О нас" },
  "footer.col.support": { en: "Support", de: "Support",   ru: "Поддержка" },
  "footer.col.legal":   { en: "Legal",   de: "Rechtliches", ru: "Правовая информация" },

 "footer.link.allRoutes":        { en: "All Routes",           de: "Alle Routen",              ru: "Все маршруты" },
"footer.link.myTrips":          { en: "My Trips",             de: "Meine Trips",              ru: "Мои поездки" },
"footer.link.profile":          { en: "Profile",              de: "Profil",                   ru: "Профиль" },
"footer.link.travellerPass":    { en: "Traveller Pass",       de: "Reisepass",                ru: "Пропуск путешественника" },
"footer.link.about":            { en: "About",                de: "Über uns",                 ru: "О нас" },
"footer.link.ourTeam":          { en: "Our Team",              de: "Unser Team",               ru: "Наша команда" },
"footer.link.faq":              { en: "FAQ",                   de: "Häufige Fragen",           ru: "Частые вопросы" },
"footer.link.contact":          { en: "Contact",               de: "Kontakt",                  ru: "Контакты" },
"footer.link.sendFeedback":     { en: "Send Feedback",         de: "Feedback senden",          ru: "Отправить отзыв" },
"footer.link.termsOfUse":       { en: "Terms of Use",          de: "Nutzungsbedingungen",      ru: "Условия использования" },
"footer.link.privacyPolicy":    { en: "Privacy Policy",        de: "Datenschutz",              ru: "Политика конфиденциальности" },
"footer.link.imprint":          { en: "Imprint",               de: "Impressum",                ru: "Выходные данные" },

  // NEU: Gemeinsamer Footer (SiteFooter) — Statement und Button
  "footer.headline.line1": { en: "The road is",          de: "Die Straße ist",            ru: "Дорога —" },
  "footer.headline.line2": { en: "the destination.",     de: "das Ziel.",                 ru: "это и есть цель." },
  "footer.cta":            { en: "Find your next route", de: "Finde deine nächste Route", ru: "Найти следующий маршрут" },


  // ==================== Homepage (/) ====================

  // Homepage — Hero
  "home.hero.line1":    { en: "Start",                                            de: "Starte",                                                  ru: "Начни" },
  "home.hero.line2":    { en: "your journey",                                     de: "deine Reise",                                             ru: "своё путешествие" },
  "home.hero.subtitle": { en: "Scenic drives. Hidden places. Stories worth the journey.", de: "Traumhafte Fahrten. Versteckte Orte. Geschichten, die die Reise wert sind.", ru: "Живописные дороги. Скрытые места. Истории, ради которых стоит отправиться в путь." },

  // Homepage — Popular Destinations
  "home.popular.eyebrow":      { en: "Popular Destinations",              de: "Beliebte Ziele",                    ru: "Популярные направления" },
  "home.popular.headLine1":    { en: "Roads made",                        de: "Straßen gemacht",                   ru: "Дороги, созданные" },
  "home.popular.headLine2":    { en: "for the journey",                   de: "für die Reise",                     ru: "для путешествия" },
  "home.popular.viewAll":      { en: "View all destinations",             de: "Alle Ziele ansehen",                ru: "Смотреть все направления" },
  "home.popular.fallbackType": { en: "Scenic Route",                      de: "Landschaftsroute",                  ru: "Живописный маршрут" },
  "home.popular.fallbackDesc": { en: "One of the world's most scenic driving routes", de: "Eine der schönsten Panoramastrecken der Welt", ru: "Один из самых живописных автомобильных маршрутов мира" },

  // Homepage — Route-Planner-Teaser
  "home.planTeaser.kicker":   { en: "Route Planner",   de: "Routenplaner",   ru: "Планировщик маршрутов" },
  "home.planTeaser.headline": { en: "From A to B — the scenic way", de: "Von A nach B — auf der schönen Strecke", ru: "Из A в B — живописной дорогой" },
  "home.planTeaser.subtext":  { en: "Tell us where you start and where you're heading, and we'll show you the curated scenic routes along the way.", de: "Sag uns, wo du startest und wohin du willst — wir zeigen dir die kuratierten Panoramastrecken auf dem Weg.", ru: "Укажите, откуда вы едете и куда направляетесь, — мы покажем живописные маршруты по пути." },
  "home.planTeaser.cta":      { en: "Plan your trip",  de: "Route planen",   ru: "Спланировать поездку" },

  // Homepage — Builder
  "home.builder.eyebrow":   { en: "Build your route",       de: "Route zusammenstellen",     ru: "Составь свой маршрут" },
  "home.builder.headLine1": { en: "Your journey,",          de: "Deine Reise,",              ru: "Твоё путешествие," },
  "home.builder.headLine2": { en: "your way",                de: "auf deine Art",             ru: "по-своему" },
  "home.builder.sub":       { en: "Discover handpicked scenic drives and find the route that fits your next adventure.", de: "Entdecke handverlesene Panoramastrecken und finde die Route für dein nächstes Abenteuer.", ru: "Открой для себя тщательно отобранные живописные маршруты и найди подходящий для следующего приключения." },
  "home.builder.findRoute": { en: "Find Route",              de: "Route finden",              ru: "Найти маршрут" },

  // Homepage — Destinations Map
  "home.dest.eyebrow": { en: "Destinations",                          de: "Reiseziele",                            ru: "Направления" },
  "home.dest.heading": { en: "Places that stay with you",             de: "Orte, die bleiben",                     ru: "Места, которые остаются с тобой" },
  "home.dest.sub":     { en: "Explore handpicked regions around the world", de: "Entdecke handverlesene Regionen weltweit", ru: "Исследуй тщательно отобранные регионы по всему миру" },

  // Homepage — Features
  "home.features.eyebrow":       { en: "Why travel with Scenic Routes", de: "Warum mit Scenic Routes reisen",  ru: "Почему путешествовать со Scenic Routes" },
  "home.features.headLine1":     { en: "Designed for",                  de: "Gemacht für",                       ru: "Создано для" },
  "home.features.headLine2":     { en: "the road ahead",                de: "die Straße vor dir",                ru: "дороги впереди" },
  "home.features.curated.title": { en: "Curated with care",             de: "Sorgfältig kuratiert",              ru: "Тщательно отобрано" },
  "home.features.curated.text":  { en: "Handpicked routes and places researched by real travelers.", de: "Handverlesene Routen und Orte, recherchiert von echten Reisenden.", ru: "Маршруты и места, отобранные и исследованные реальными путешественниками." },
  "home.features.detail.title":  { en: "Driven by detail",              de: "Detailverliebt",                    ru: "Внимание к деталям" },
  "home.features.detail.text":   { en: "Maps, tips, and insights that make every mile smoother.", de: "Karten, Tipps und Insights, die jede Meile angenehmer machen.", ru: "Карты, советы и инсайты, которые делают каждую милю приятнее." },
  "home.features.freedom.title": { en: "Built for freedom",             de: "Für Freiheit gemacht",              ru: "Создано для свободы" },
  "home.features.freedom.text":  { en: "Flexible plans that adapt to the way you travel.", de: "Flexible Pläne, die sich deiner Reiseweise anpassen.", ru: "Гибкие планы, которые подстраиваются под твой стиль путешествий." },
  "home.features.stories.title": { en: "Stories that inspire",          de: "Geschichten, die inspirieren",      ru: "Истории, которые вдохновляют" },
  "home.features.stories.text":  { en: "Journeys, guides, and journals to fuel your next adventure.", de: "Reisen, Guides und Journale für dein nächstes Abenteuer.", ru: "Путешествия, гиды и дневники для твоего следующего приключения." },

  // Homepage — Testimonials
  "home.testimonial.quote1": { en: "Every curve led to something unforgettable. Scenic Routes turned a trip into a story.", de: "Jede Kurve führte zu etwas Unvergesslichem. Scenic Routes hat aus einer Fahrt eine Geschichte gemacht.", ru: "Каждый поворот вёл к чему-то незабываемому. Scenic Routes превратил поездку в историю." },
  "home.testimonial.role1":  { en: "Traveler",              de: "Reisende",                          ru: "Путешественница" },
  "home.testimonial.quote2": { en: "I've driven roads all over the world. Scenic Routes showed me places I never would have found alone.", de: "Ich bin schon auf Straßen rund um die Welt gefahren. Scenic Routes hat mir Orte gezeigt, die ich allein nie gefunden hätte.", ru: "Я проехал по дорогам всего мира. Scenic Routes показал мне места, которые я никогда бы не нашёл сам." },
  "home.testimonial.role2":  { en: "Automotive Journalist", de: "Automobil-Journalist",              ru: "Автомобильный журналист" },
  "home.testimonial.quote3": { en: "The routes, the timing, the hidden gems along the way — absolutely flawless.", de: "Die Routen, das Timing, die versteckten Perlen unterwegs — absolut makellos.", ru: "Маршруты, тайминг, скрытые жемчужины по пути — всё было безупречно." },
  "home.testimonial.role3":  { en: "World Traveler",        de: "Weltenbummlerin",                   ru: "Путешественница по миру" },

  // Homepage — Footer
  "home.footer.tagline": { en: "Thoughtfully curated road trips for people who value the journey as much as the destination", de: "Sorgfältig kuratierte Roadtrips für Menschen, denen die Reise genauso wichtig ist wie das Ziel", ru: "Продуманные автопутешествия для тех, кому дорога важна так же, как и пункт назначения" },
  "home.footer.rights":  { en: "All Rights Reserved.",      de: "Alle Rechte vorbehalten.",           ru: "Все права защищены." },


  // ==================== Explore-Seite (/explore) ====================

  // Explore-Seite — Hero & Suche
  "explore.hero.eyebrow":     { en: "Discover · Explore · Drive",              de: "Entdecken · Erkunden · Fahren",             ru: "Открывай · Исследуй · Езжай" },
  "explore.hero.titleLine1":  { en: "Find your",                               de: "Finde deine",                               ru: "Найди свой" },
  "explore.hero.titleLine2":  { en: "perfect route",                          de: "perfekte Route",                            ru: "идеальный маршрут" },
  "explore.hero.sub":         { en: "Search through hundreds of handpicked scenic drives — filtered by country, duration.", de: "Durchsuche Hunderte handverlesener Panoramastrecken — gefiltert nach Land und Dauer.", ru: "Ищи среди сотен отобранных живописных маршрутов — с фильтрами по стране и продолжительности." },
  "explore.search.country":       { en: "Country",              de: "Land",                       ru: "Страна" },
  "explore.search.duration":      { en: "Duration",             de: "Dauer",                      ru: "Продолжительность" },
  "explore.search.chooseDest":    { en: "Choose destination",   de: "Reiseziel wählen",           ru: "Выбери направление" },
  "explore.search.chooseDur":     { en: "Choose duration",      de: "Dauer wählen",               ru: "Выбери продолжительность" },
  "explore.search.allCountries":  { en: "All countries",        de: "Alle Länder",                ru: "Все страны" },
  "explore.search.anyDuration":   { en: "Any duration",         de: "Beliebige Dauer",            ru: "Любая продолжительность" },
  "explore.search.destAvailable": { en: "destinations available", de: "Reiseziele verfügbar",     ru: "направлений доступно" },
  "explore.search.durAvailable":  { en: "durations available",  de: "Dauern verfügbar",           ru: "вариантов продолжительности" },
  "explore.search.findRoute":     { en: "Find Route",           de: "Route finden",               ru: "Найти маршрут" },
  "explore.search.searchCountries": { en: "Search for countries", de: "Länder suchen",            ru: "Поиск стран" },

  // Explore-Seite — Ergebnisse & Filter
  "explore.loading":         { en: "Loading routes…",           de: "Routen werden geladen…",     ru: "Загрузка маршрутов…" },
  "explore.routesFound":     { en: "routes found",              de: "Routen gefunden",            ru: "маршрутов найдено" },
  "explore.filters":         { en: "Filters",                   de: "Filter",                     ru: "Фильтры" },
  "explore.resetAll":        { en: "Reset all",                 de: "Alles zurücksetzen",         ru: "Сбросить всё" },
  "explore.terrain":         { en: "Terrain",                   de: "Gelände",                    ru: "Местность" },
  "explore.minRating":       { en: "Minimum Rating",             de: "Mindestbewertung",           ru: "Минимальный рейтинг" },
  "explore.country":         { en: "Country",                   de: "Land",                       ru: "Страна" },
  "explore.clearAll":        { en: "Clear all",                 de: "Alle löschen",               ru: "Очистить всё" },
  "explore.clearFilters":    { en: "Clear Filters",              de: "Filter löschen",             ru: "Очистить фильтры" },
  "explore.noRoutesFound":   { en: "No routes found.",           de: "Keine Routen gefunden.",     ru: "Маршруты не найдены." },
  "explore.tryAdjusting":    { en: "Try adjusting your filters or search for a different destination.", de: "Versuche, deine Filter anzupassen oder nach einem anderen Reiseziel zu suchen.", ru: "Попробуй изменить фильтры или поискать другое направление." },
  "explore.viewRoute":       { en: "View Route",                 de: "Route ansehen",              ru: "Смотреть маршрут" },
  "explore.loadMore":        { en: "Load more routes",           de: "Weitere Routen laden",       ru: "Загрузить ещё маршруты" },

  // NEU: Explore-Seite (neues Design, Präfix xp) – vorher direkt in app/explore/page.tsx
  // Platzhalter wie {n}, {q}, {a}, {b}, {t} werden in der Seite ersetzt. "months" = 12 Kürzel, durch Komma getrennt.
  "explore.xp.eyebrow": { en: "Explore", de: "Entdecken", ru: "Маршруты" },
  "explore.xp.title1": { en: "Roads worth", de: "Straßen, die den", ru: "Дороги, ради" },
  "explore.xp.title2": { en: "the detour", de: "Umweg wert sind", ru: "которых стоит свернуть" },
  "explore.xp.sub": { en: "Hand-picked drives across the Alps and beyond, chosen for the view from behind the wheel.", de: "Handverlesene Panoramastraßen in den Alpen und darüber hinaus, ausgewählt für den Blick hinter dem Steuer.", ru: "Отобранные вручную панорамные дороги в Альпах и не только — ради вида из-за руля." },
  "explore.xp.searchPlaceholder": { en: "Search a road, pass or region", de: "Straße, Pass oder Region suchen", ru: "Дорога, перевал или регион" },
  "explore.xp.searchLabel": { en: "Search routes", de: "Routen suchen", ru: "Поиск маршрутов" },
  "explore.xp.where": { en: "Where", de: "Wo", ru: "Где" },
  "explore.xp.anyCountry": { en: "Any country", de: "Alle Länder", ru: "Любая страна" },
  "explore.xp.countriesN": { en: "{n} countries", de: "{n} Länder", ru: "Стран: {n}" },
  "explore.xp.howLong": { en: "How long", de: "Wie lange", ru: "Сколько" },
  "explore.xp.driveTimeTitle": { en: "Driving time", de: "Fahrzeit", ru: "Время в пути" },
  "explore.xp.driveTimeHint": { en: "Estimated time behind the wheel, without stops.", de: "Geschätzte Zeit hinter dem Steuer, ohne Pausen.", ru: "Примерное время за рулём, без остановок." },
  "explore.xp.timeAny": { en: "Any length", de: "Beliebig", ru: "Любое" },
  "explore.xp.timeUnder": { en: "Under {b}", de: "Unter {b}", ru: "До {b}" },
  "explore.xp.timeOver": { en: "{a}+", de: "{a}+", ru: "{a}+" },
  "explore.xp.timeRange": { en: "{a} – {b}", de: "{a} – {b}", ru: "{a} – {b}" },
  "explore.xp.est": { en: "≈ {t}", de: "≈ {t}", ru: "≈ {t}" },
  "explore.xp.qShort": { en: "< 1 h", de: "< 1 Std.", ru: "< 1 ч" },
  "explore.xp.qMorning": { en: "1–2 h", de: "1–2 Std.", ru: "1–2 ч" },
  "explore.xp.qHalf": { en: "2–4 h", de: "2–4 Std.", ru: "2–4 ч" },
  "explore.xp.qLong": { en: "4 h +", de: "4 Std. +", ru: "4 ч +" },
  "explore.xp.unitH": { en: "h", de: "Std.", ru: "ч" },
  "explore.xp.unitMin": { en: "min", de: "Min.", ru: "мин" },
  "explore.xp.anyLength": { en: "Any length", de: "Beliebig", ru: "Любая длина" },
  "explore.xp.find": { en: "Find routes", de: "Routen finden", ru: "Найти маршруты" },
  "explore.xp.hint": { en: "Type a name to jump straight to a route, or narrow it down by country and length.", de: "Tippe einen Namen, um direkt zur Route zu springen, oder grenze nach Land und Dauer ein.", ru: "Введите название, чтобы сразу перейти к маршруту, или сузьте поиск по стране и длительности." },
  "explore.xp.statRoutes": { en: "routes", de: "Routen", ru: "маршрутов" },
  "explore.xp.statCountries": { en: "countries", de: "Länder", ru: "стран" },
  "explore.xp.statOpen": { en: "open this month", de: "diesen Monat offen", ru: "открыто в этом месяце" },
  "explore.xp.nowShowing": { en: "Now showing", de: "Im Bild", ru: "На фото" },
  "explore.xp.sugRoutes": { en: "Routes", de: "Routen", ru: "Маршруты" },
  "explore.xp.sugRegions": { en: "Regions", de: "Regionen", ru: "Регионы" },
  "explore.xp.sugRoutesCount": { en: "{n} routes", de: "{n} Routen", ru: "Маршрутов: {n}" },
  "explore.xp.sugAll": { en: "See all results for “{q}”", de: "Alle Ergebnisse für „{q}“", ru: "Все результаты для «{q}»" },
  "explore.xp.sugNone": { en: "No route or region matches “{q}”.", de: "Keine Route oder Region passt zu „{q}“.", ru: "Нет маршрута или региона для «{q}»." },
  "explore.xp.findCountry": { en: "Find a country", de: "Land suchen", ru: "Найти страну" },
  "explore.xp.clear": { en: "Clear", de: "Zurücksetzen", ru: "Сбросить" },
  "explore.xp.showN": { en: "Show {n} routes", de: "{n} Routen anzeigen", ru: "Показать ({n})" },
  "explore.xp.allRoutes": { en: "All routes", de: "Alle Routen", ru: "Все маршруты" },
  "explore.xp.allRoutesSub": { en: "Narrow it down on the left, or search for a road by name above.", de: "Links eingrenzen oder oben direkt nach einer Straße suchen.", ru: "Сузьте выбор слева или найдите дорогу по названию выше." },
  "explore.xp.sortBy": { en: "Sort by", de: "Sortieren", ru: "Сортировка" },
  "explore.xp.sortPopular": { en: "Most popular", de: "Beliebteste", ru: "Популярные" },
  "explore.xp.sortName": { en: "Name A–Z", de: "Name A–Z", ru: "По названию" },
  "explore.xp.sortShort": { en: "Shortest first", de: "Kürzeste zuerst", ru: "Сначала короткие" },
  "explore.xp.sortLong": { en: "Longest first", de: "Längste zuerst", ru: "Сначала длинные" },
  "explore.xp.list": { en: "List", de: "Liste", ru: "Список" },
  "explore.xp.grid": { en: "Grid", de: "Raster", ru: "Сетка" },
  "explore.xp.filters": { en: "Filters", de: "Filter", ru: "Фильтры" },
  "explore.xp.country": { en: "Country", de: "Land", ru: "Страна" },
  "explore.xp.moreN": { en: "{n} more", de: "{n} weitere", ru: "Ещё {n}" },
  "explore.xp.showLess": { en: "Show less", de: "Weniger", ru: "Свернуть" },
  "explore.xp.driveTime": { en: "Drive time", de: "Fahrzeit", ru: "Время в пути" },
  "explore.xp.anyTime": { en: "Any", de: "Alle", ru: "Любое" },
  "explore.xp.month": { en: "Choose the month", de: "Monat wählen", ru: "Выберите месяц" },
  "explore.xp.anyMonth": { en: "Any month", de: "Alle Monate", ru: "Любой месяц" },
  "explore.xp.character": { en: "Character", de: "Charakter", ru: "Характер" },
  "explore.xp.resetAll": { en: "Reset all", de: "Alles zurücksetzen", ru: "Сбросить всё" },
  "explore.xp.nRoutes": { en: "{n} routes", de: "{n} Routen", ru: "Маршрутов: {n}" },
  "explore.xp.oneRoute": { en: "1 route", de: "1 Route", ru: "1 маршрут" },
  "explore.xp.query": { en: "“{q}”", de: "„{q}“", ru: "«{q}»" },
  "explore.xp.glance": { en: "At a glance", de: "Auf einen Blick", ru: "Коротко" },
  "explore.xp.length": { en: "Length", de: "Länge", ru: "Длина" },
  "explore.xp.drive": { en: "Drive time", de: "Fahrzeit", ru: "Время в пути" },
  "explore.xp.elevation": { en: "Elevation gain", de: "Höhenmeter", ru: "Набор высоты" },
  "explore.xp.season": { en: "Best season", de: "Beste Saison", ru: "Лучший сезон" },
  "explore.xp.viewRoute": { en: "View route", de: "Route ansehen", ru: "Смотреть маршрут" },
  "explore.xp.save": { en: "Save", de: "Merken", ru: "Сохранить" },
  "explore.xp.unsave": { en: "Remove from saved", de: "Nicht mehr merken", ru: "Убрать из сохранённых" },
  "explore.xp.showing": { en: "Showing {a} of {b}", de: "{a} von {b}", ru: "{a} из {b}" },
  "explore.xp.showMore": { en: "Show more routes", de: "Mehr Routen anzeigen", ru: "Показать ещё" },
  "explore.xp.loading": { en: "Loading routes …", de: "Routen werden geladen …", ru: "Загрузка маршрутов …" },
  "explore.xp.empty": { en: "No routes match these filters.", de: "Keine Route passt zu diesen Filtern.", ru: "Нет маршрутов с такими фильтрами." },
  "explore.xp.emptySub": { en: "Remove a filter or try a different name.", de: "Entferne einen Filter oder versuche einen anderen Namen.", ru: "Уберите фильтр или попробуйте другое название." },
  "explore.xp.close": { en: "Close", de: "Schließen", ru: "Закрыть" },
  "explore.xp.months": { en: "Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec", de: "Jan,Feb,Mär,Apr,Mai,Jun,Jul,Aug,Sep,Okt,Nov,Dez", ru: "Янв,Фев,Мар,Апр,Май,Июн,Июл,Авг,Сен,Окт,Ноя,Дек" },


  // ==================== Route-Detail-Seite (/routedetail/[id]) ====================

  // Quick Facts Bar
  "routeDetail.driveTime":   { en: "Drive Time",   de: "Fahrzeit",       ru: "Время в пути" },
  "routeDetail.distance":    { en: "Distance",     de: "Distanz",        ru: "Расстояние" },
  "routeDetail.country":     { en: "Country",      de: "Land",           ru: "Страна" },
  "routeDetail.bestSeason":  { en: "Best Season",  de: "Beste Saison",   ru: "Лучший сезон" },
  "routeDetail.scenicScore": { en: "Scenic Score", de: "Scenic Score",   ru: "Живописность" },
  "routeDetail.viewMap":     { en: "View Map",     de: "Karte ansehen",  ru: "Показать карту" },
  "routeDetail.rating":      { en: "Rating",       de: "Bewertung",      ru: "Рейтинг" },

  // Hero
  "routeDetail.scroll": { en: "Scroll", de: "Scrollen", ru: "Прокрутите" },
  "routeDetail.back":   { en: "Back",   de: "Zurück",   ru: "Назад" },

  // About the Route
  "routeDetail.aboutRoute":              { en: "About the Route",                     de: "Über die Route",                        ru: "О маршруте" },
  // {route} wird client-seitig durch den (bereits sprachabhängigen) Routennamen ersetzt
  // (siehe route-detail-page.tsx). So kann die Wortstellung pro Sprache frei gewählt werden.
  "routeDetail.aboutHeadingWithName": { en: "An Iconic {route} Journey",   de: "Eine legendäre Reise: {route}",         ru: "Незабываемое путешествие: {route}" },
  "routeDetail.aboutHeadingNoName":   { en: "An Iconic Journey",           de: "Eine legendäre Reise",                  ru: "Незабываемое путешествие" },

  // Access & Fees / Driving Notes / Route Insights — Kartentitel
  "routeDetail.accessFeesTitle":     { en: "Access & Fees",   de: "Zugang & Gebühren",     ru: "Доступ и сборы" },
  "routeDetail.drivingNotesTitle":   { en: "Driving Notes",   de: "Fahrhinweise",          ru: "Заметки о вождении" },
  "routeDetail.routeInsightsTitle":  { en: "Route Insights",  de: "Routen-Einblicke",      ru: "Информация о маршруте" },

  // Access & Fees — Feldbezeichnungen
  "routeDetail.tollFeeLabel":             { en: "Toll / Fee",           de: "Maut / Gebühr",              ru: "Плата / Сбор" },
  "routeDetail.accessSeasonLabel":        { en: "Season",               de: "Saison",                     ru: "Сезон" },
  "routeDetail.openingAccessLabel":       { en: "Opening / Access",     de: "Öffnung / Zugang",           ru: "Доступ / Часы" },
  "routeDetail.vehicleRestrictionsLabel": { en: "Vehicle Restrictions", de: "Fahrzeugbeschränkungen",     ru: "Ограничения для транспорта" },
  "routeDetail.closurePeriodLabel":       { en: "Closure Period",       de: "Sperrzeitraum",              ru: "Период закрытия" },

  // Driving Notes / Route Insights — Feldbezeichnungen
  "routeDetail.roadSurfaceLabel":    { en: "Road Surface",    de: "Straßenbelag",      ru: "Дорожное покрытие" },
  "routeDetail.difficultyLabel":     { en: "Difficulty",      de: "Schwierigkeit",     ru: "Сложность" },
  "routeDetail.trafficLabel":        { en: "Traffic",         de: "Verkehr",           ru: "Трафик" },
  "routeDetail.fuelServicesLabel":   { en: "Fuel / Services", de: "Tanken / Service",  ru: "Заправки / Сервис" },
  "routeDetail.elevationGainLabel":  { en: "Elevation Gain",  de: "Höhenmeter",        ru: "Набор высоты" },
  "routeDetail.weatherAdviceLabel":  { en: "Weather Advice",  de: "Wetterhinweis",     ru: "Погодные рекомендации" },

  // Must-See Stops
  "routeDetail.mustSeeStops": { en: "Must-See Stops", de: "Sehenswerte Stopps", ru: "Обязательные остановки" },

  // Route Overview / Karte
  "routeDetail.routeWord":       { en: "Route",      de: "Route",             ru: "Маршрут" },
  "routeDetail.overviewWord":    { en: "Overview",   de: "Übersicht",         ru: "Обзор" },
  "routeDetail.oneWay":          { en: "One way",    de: "Einfache Strecke",  ru: "В одну сторону" },
  "routeDetail.viewRoute":       { en: "View Route", de: "Route ansehen",     ru: "Смотреть маршрут" },
  "routeDetail.navigationLabel": { en: "Navigation", de: "Navigation",        ru: "Навигация" },


  // ==================== Plan-Seite (/plan) ====================

  "plan.eyebrow": { en: "Route Planner",  de: "Routenplaner",   ru: "Планировщик маршрутов" },
  "plan.title":   { en: "Plan Trip",      de: "Route planen",   ru: "Спланировать поездку" },
  "plan.sub":     { en: "Enter your start and destination — we'll show you the curated scenic routes that lie along the way and turn your selection into a trip.", de: "Gib Start und Ziel ein — wir zeigen dir die kuratierten Panoramastrecken, die auf dem Weg liegen, und machen aus deiner Auswahl einen Trip.", ru: "Укажите начало и конец пути — мы покажем живописные маршруты по дороге и превратим ваш выбор в поездку." },
  "plan.back":    { en: "Back to home",   de: "Zurück zur Startseite", ru: "На главную" },

  // Eingabeformular
  "plan.form.title":            { en: "Where are you going?",   de: "Wohin geht die Reise?",      ru: "Куда вы едете?" },
  "plan.form.start":            { en: "Start",                  de: "Start",                      ru: "Начало" },
  "plan.form.end":              { en: "Destination",            de: "Ziel",                       ru: "Пункт назначения" },
  "plan.form.startPlaceholder": { en: "e.g. Munich, Germany",   de: "z.B. München, Deutschland",  ru: "напр. Мюнхен, Германия" },
  "plan.form.endPlaceholder":   { en: "e.g. Venice, Italy",     de: "z.B. Venedig, Italien",      ru: "напр. Венеция, Италия" },
  "plan.form.calculate":        { en: "Calculate route",        de: "Route berechnen",            ru: "Рассчитать маршрут" },
  "plan.form.calculating":      { en: "Calculating...",         de: "Wird berechnet...",          ru: "Расчёт..." },
  "plan.consentHint":           { en: "Enable Google Maps below to search places and calculate routes.", de: "Aktiviere Google Maps weiter unten, um Orte zu suchen und Routen zu berechnen.", ru: "Включите Google Maps ниже, чтобы искать места и строить маршруты." },

  // Karte & Zusammenfassung
  "plan.map.title":      { en: "Your route",             de: "Deine Route",              ru: "Ваш маршрут" },
  "plan.map.empty":      { en: "Enter a start and a destination to see your route on the map.", de: "Gib Start und Ziel ein, um deine Route auf der Karte zu sehen.", ru: "Укажите начало и конец, чтобы увидеть маршрут на карте." },
  "plan.map.distance":   { en: "Total distance",         de: "Gesamtstrecke",            ru: "Общее расстояние" },
  "plan.map.duration":   { en: "Driving time",           de: "Fahrzeit",                 ru: "Время в пути" },

  // Treffer-Liste
  "plan.matches.title":    { en: "Scenic routes along the way", de: "Panoramastrecken auf dem Weg", ru: "Живописные маршруты по пути" },
  "plan.matches.subtitle": { en: "Curated routes worth a detour, sorted by the extra driving time they actually cost.", de: "Kuratierte Routen, für die sich ein Umweg lohnt — sortiert nach der Fahrzeit, die er tatsächlich kostet.", ru: "Маршруты, ради которых стоит сделать крюк, — по фактическому дополнительному времени в пути." },
  "plan.matches.count":    { en: "{n} found",             de: "{n} gefunden",             ru: "найдено: {n}" },
  "plan.matches.selected": { en: "{n} selected",          de: "{n} ausgewählt",           ru: "выбрано: {n}" },
  "plan.matches.none":     { en: "No curated routes found along this route. Try a different start or destination.", de: "Auf dieser Strecke liegen keine kuratierten Routen. Probiere einen anderen Start oder ein anderes Ziel.", ru: "На этом пути нет подходящих маршрутов. Попробуйте изменить начало или конец." },
  "plan.matches.noneWithin": { en: "No scenic route fits within +{pct}% extra driving time. Move the slider to allow a bigger detour.", de: "Keine Panoramastrecke passt in +{pct}% zusätzliche Fahrzeit. Schieb den Regler weiter, um einen grösseren Umweg zuzulassen.", ru: "Ни один маршрут не укладывается в +{pct}% времени. Сдвиньте ползунок, чтобы разрешить больший крюк." },
  "plan.matches.skipped":  { en: "{n} curated routes have no coordinates yet and are not part of the match.", de: "{n} kuratierte Routen haben noch keine Koordinaten und nehmen am Abgleich nicht teil.", ru: "У {n} маршрутов пока нет координат, они не участвуют в подборе." },
  "plan.matches.scoring":  { en: "Measuring the detour for {n} candidates...", de: "Umweg für {n} Kandidaten wird gemessen...", ru: "Считаем крюк для {n} вариантов..." },

  // Umweg-Regler
  "plan.detour.label": { en: "Extra driving time you'd accept", de: "Zusätzliche Fahrzeit, die du in Kauf nimmst", ru: "Допустимое дополнительное время в пути" },
  "plan.detour.hint":  { en: "The detour times are measured once per calculated route — moving the slider only re-filters them and sends no new requests.", de: "Die Umweg-Zeiten werden einmal pro berechneter Strecke gemessen — der Regler filtert nur neu und schickt keine neuen Anfragen.", ru: "Время крюка считается один раз на маршрут — ползунок только заново фильтрует и не шлёт новых запросов." },
  "plan.detour.badge": { en: "Detour +{time} (+{pct}%)", de: "Umweg +{time} (+{pct}%)", ru: "Крюк +{time} (+{pct}%)" },
  "plan.detour.none":  { en: "Almost on the way", de: "Fast ohne Umweg", ru: "Почти по пути" },
  "plan.detour.unknown": { en: "Detour unknown", de: "Umweg unbekannt", ru: "Крюк неизвестен" },
  "plan.select":           { en: "Add",                   de: "Hinzufügen",               ru: "Добавить" },
  "plan.selected":         { en: "Added",                 de: "Hinzugefügt",              ru: "Добавлено" },

  // Speichern
  "plan.save":        { en: "Save as trip",   de: "Als Trip speichern",   ru: "Сохранить как поездку" },
  "plan.saving":      { en: "Saving...",      de: "Wird gespeichert...",  ru: "Сохранение..." },
  "plan.saveHint":    { en: "Select at least one scenic route to save a trip.", de: "Wähle mindestens eine Panoramastrecke aus, um einen Trip zu speichern.", ru: "Выберите хотя бы один маршрут, чтобы сохранить поездку." },

  // Fehler
  "plan.error.missingInput": { en: "Please enter both a start and a destination.", de: "Bitte gib Start und Ziel ein.", ru: "Пожалуйста, укажите начало и конец пути." },
  "plan.error.directions":   { en: "We couldn't calculate a route between these two places.", de: "Zwischen diesen beiden Orten konnten wir keine Route berechnen.", ru: "Не удалось проложить маршрут между этими точками." },
  "plan.error.maps":         { en: "The map service is currently unavailable. Please try again later.", de: "Der Kartendienst ist gerade nicht erreichbar. Bitte versuche es später erneut.", ru: "Картографический сервис сейчас недоступен. Попробуйте позже." },
  "plan.error.save":         { en: "The trip couldn't be saved. Please try again.", de: "Der Trip konnte nicht gespeichert werden. Bitte versuche es erneut.", ru: "Не удалось сохранить поездку. Попробуйте ещё раз." },


  // ==================== Trip Builder (/trip) ====================

  "trip.eyebrow":        { en: "Trip Builder",   de: "Trip Builder",      ru: "Конструктор поездки" },
  "trip.titlePlaceholder": { en: "Name your trip", de: "Gib deinem Trip einen Namen", ru: "Назовите поездку" },
  "trip.day":            { en: "Day",            de: "Tag",               ru: "День" },
  "trip.addDay":         { en: "Add day",        de: "Tag hinzufügen",    ru: "Добавить день" },
  "trip.removeDay":      { en: "Remove day",     de: "Tag entfernen",     ru: "Удалить день" },
  "trip.removeStop":     { en: "Remove route",   de: "Route entfernen",   ru: "Удалить маршрут" },
  "trip.moveUp":         { en: "Move up",        de: "Nach oben",         ru: "Вверх" },
  "trip.moveDown":       { en: "Move down",      de: "Nach unten",        ru: "Вниз" },
  "trip.emptyDay":       { en: "No routes on this day yet — drag one here.", de: "Noch keine Routen an diesem Tag — zieh eine hierher.", ru: "На этот день пока нет маршрутов — перетащите сюда." },
  "trip.stats.days":     { en: "Days",           de: "Tage",              ru: "Дней" },
  "trip.stats.routes":   { en: "Routes",         de: "Routen",            ru: "Маршрутов" },
  "trip.backToTrips":    { en: "Back to my trips", de: "Zurück zu meinen Trips", ru: "Назад к моим поездкам" },
  "trip.addMoreRoutes":  { en: "Add more routes", de: "Weitere Routen hinzufügen", ru: "Добавить ещё маршруты" },

  // Autosave-Hinweis
  "trip.saved.saving":     { en: "Saving...",             de: "Wird gespeichert...",      ru: "Сохранение..." },
  "trip.saved.justNow":    { en: "Saved just now",        de: "Gerade gespeichert",       ru: "Сохранено только что" },
  "trip.saved.minutesAgo": { en: "Last saved {n} min ago", de: "Zuletzt gespeichert vor {n} Min.", ru: "Сохранено {n} мин назад" },
  "trip.saved.hoursAgo":   { en: "Last saved {n} h ago",   de: "Zuletzt gespeichert vor {n} Std.", ru: "Сохранено {n} ч назад" },
  "trip.saved.error":      { en: "Couldn't save — retrying on the next change", de: "Speichern fehlgeschlagen — nächste Änderung versucht es erneut", ru: "Не удалось сохранить — повторим при следующем изменении" },

  // Lade-/Fehlerzustände
  "trip.loading":       { en: "Loading trip...",  de: "Trip wird geladen...", ru: "Загрузка поездки..." },
  "trip.notFound":      { en: "This trip doesn't exist or doesn't belong to you.", de: "Diesen Trip gibt es nicht oder er gehört nicht zu deinem Konto.", ru: "Такой поездки нет или она принадлежит другому аккаунту." },
  "trip.signInTitle":   { en: "Sign in to open your trip", de: "Melde dich an, um deinen Trip zu öffnen", ru: "Войдите, чтобы открыть поездку" },

  // Ganzen Trip löschen (Issue #32) — Builder und /my-trips
  "trip.delete":             { en: "Delete trip",       de: "Trip löschen",       ru: "Удалить поездку" },
  "trip.deleteConfirmTitle": { en: "Delete this trip?", de: "Trip wirklich löschen?", ru: "Удалить эту поездку?" },
  "trip.deleteConfirmText":  { en: "“{title}” will be permanently removed together with all its days and routes. This can't be undone.", de: "„{title}“ wird mit allen Tagen und Routen endgültig entfernt. Das lässt sich nicht rückgängig machen.", ru: "«{title}» будет удалена навсегда вместе со всеми днями и маршрутами. Это действие нельзя отменить." },
  "trip.deleteConfirm":      { en: "Delete",            de: "Löschen",            ru: "Удалить" },
  "trip.deleteCancel":       { en: "Cancel",            de: "Abbrechen",          ru: "Отмена" },
  "trip.deleting":           { en: "Deleting...",       de: "Wird gelöscht...",   ru: "Удаление..." },
  "trip.deleteError":        { en: "The trip couldn't be deleted. Please try again.", de: "Der Trip konnte nicht gelöscht werden. Bitte versuch es erneut.", ru: "Не удалось удалить поездку. Попробуйте ещё раз." },


  // ==================== My Trips (/my-trips) ====================

  // My-Trips-Seite
  "mytrips.eyebrow":         { en: "Your Collection",                         de: "Deine Sammlung",                            ru: "Твоя коллекция" },
  "mytrips.h1":              { en: "My Trips",                                de: "Meine Trips",                               ru: "Мои поездки" },
  "mytrips.subtitle":        { en: "The journeys you've chosen to remember. Revisit your favorite scenic routes and plan your next adventure.", de: "Die Reisen, die du dir merken wolltest. Besuche deine liebsten Panoramastrecken erneut und plane dein nächstes Abenteuer.", ru: "Путешествия, которые ты решил(а) сохранить. Возвращайся к любимым живописным маршрутам и планируй следующее приключение." },
  "mytrips.stats.saved":     { en: "Saved Routes",                            de: "Gespeicherte Routen",                       ru: "Сохранённые маршруты" },
  "mytrips.stats.countries": { en: "Countries",                               de: "Länder",                                    ru: "Стран" },
  "mytrips.savedTitle":      { en: "Your saved scenic routes",                de: "Deine gespeicherten Panoramastrecken",      ru: "Твои сохранённые живописные маршруты" },
  "mytrips.savedSuffix":     { en: "saved",                                   de: "gespeichert",                               ru: "сохранено" },

  "mytrips.empty.signInTitle": { en: "Sign in to build your collection.",     de: "Melde dich an, um deine Sammlung aufzubauen.", ru: "Войди, чтобы создать свою коллекцию." },
  "mytrips.empty.signInText":  { en: "Create an account and save the scenic routes you want to drive later.", de: "Erstelle ein Konto und speichere die Panoramastrecken, die du später fahren möchtest.", ru: "Создай аккаунт и сохраняй живописные маршруты, которые хочешь проехать позже." },
  "mytrips.empty.loginBtn":    { en: "Login →",                               de: "Anmelden →",                                ru: "Войти →" },
  "mytrips.empty.noRoutesTitle": { en: "No saved routes yet.",                de: "Noch keine gespeicherten Routen.",          ru: "Пока нет сохранённых маршрутов." },
  "mytrips.empty.noRoutesText":  { en: "Explore the collection and save the routes that speak to you.", de: "Durchstöbere die Sammlung und speichere die Routen, die dich ansprechen.", ru: "Просмотри коллекцию и сохрани маршруты, которые тебя вдохновляют." },
  "mytrips.empty.exploreBtn":    { en: "Explore Routes →",                    de: "Routen entdecken →",                        ru: "Смотреть маршруты →" },

  "mytrips.openRoute":       { en: "Open route",                              de: "Route öffnen",                              ru: "Открыть маршрут" },
  "mytrips.removeFromSaved": { en: "Remove from saved",                       de: "Aus Gespeicherten entfernen",               ru: "Удалить из сохранённых" },
  "mytrips.remove":          { en: "Remove",                                  de: "Entfernen",                                 ru: "Удалить" },
  "mytrips.loadMore":        { en: "Load more routes",                        de: "Weitere Routen laden",                      ru: "Загрузить ещё маршруты" },
  "mytrips.showing":         { en: "Showing",                                 de: "Zeige",                                     ru: "Показано" },

  // Geplante Trips
  "mytrips.planned.title":     { en: "Your planned trips",  de: "Deine geplanten Trips",  ru: "Ваши запланированные поездки" },
  "mytrips.planned.empty":     { en: "You haven't planned a trip yet.", de: "Du hast noch keinen Trip geplant.", ru: "Вы ещё не спланировали поездку." },
  "mytrips.planned.emptyText": { en: "Enter a start and a destination in the route planner and turn the scenic routes along the way into a trip.", de: "Gib im Routenplaner Start und Ziel ein und mach aus den Panoramastrecken auf dem Weg einen Trip.", ru: "Укажите начало и конец в планировщике и превратите живописные маршруты по пути в поездку." },
  "mytrips.planned.cta":       { en: "Plan a trip →",       de: "Trip planen →",          ru: "Спланировать поездку →" },
  "mytrips.planned.days":      { en: "days",                de: "Tage",                   ru: "дн." },
  "mytrips.planned.routes":    { en: "routes",              de: "Routen",                 ru: "маршр." },
  "mytrips.planned.open":      { en: "Open trip",           de: "Trip öffnen",            ru: "Открыть поездку" },
  "mytrips.planned.error":     { en: "Your trips couldn't be loaded.", de: "Deine Trips konnten nicht geladen werden.", ru: "Не удалось загрузить поездки." },
  "mytrips.planned.errorText": { en: "Your saved trips are safe — this is only a loading problem. Please try again.", de: "Deine gespeicherten Trips sind nicht verloren — nur das Laden hat nicht geklappt. Bitte versuch es erneut.", ru: "Сохранённые поездки не потеряны — это лишь ошибка загрузки. Попробуйте ещё раз." },
  "mytrips.planned.retry":     { en: "Try again",           de: "Erneut versuchen",       ru: "Повторить" },
  // Umschalter in der Hero-Karte (Issue #32) — sie ist die einzige Trip-Liste
  "mytrips.tabs.saved":        { en: "Saved routes",        de: "Gemerkte Routen",        ru: "Сохранённые маршруты" },
  "mytrips.tabs.trips":        { en: "Planned trips",       de: "Geplante Trips",         ru: "Поездки" },


  // ==================== About-Seite (/about) ====================

  // About-Seite — Hero
  "about.eyebrow":     { en: "About Us",                                              de: "Über uns",                                                ru: "О нас" },
  "about.h1.line1":    { en: "Built by road lovers,",                                 de: "Gebaut von Straßenliebhabern,",                           ru: "Создано любителями дорог," },
  "about.h1.emphasis": { en: "for road lovers.",                                      de: "für Straßenliebhaber.",                                   ru: "для любителей дорог." },
  "about.hero.sub":    { en: "We started Scenic Routes because we were tired of GPS apps routing us through motorways. Every trip should feel like an adventure — we map the roads that make you pull over and stare.", de: "Wir haben Scenic Routes gestartet, weil wir es leid waren, dass GPS-Apps uns über Autobahnen leiten. Jede Fahrt sollte sich wie ein Abenteuer anfühlen — wir kartieren die Straßen, bei denen man anhalten und staunen muss.", ru: "Мы создали Scenic Routes, потому что устали от GPS-приложений, ведущих нас по автомагистралям. Каждая поездка должна ощущаться как приключение — мы наносим на карту дороги, ради которых хочется остановиться и просто смотреть." },
  "about.hero.explore":  { en: "Explore Routes", de: "Routen entdecken", ru: "Смотреть маршруты" },
  "about.hero.sayHello": { en: "Say Hello",       de: "Hallo sagen",     ru: "Написать нам" },

  // About-Seite — Stats
  "about.stats.routes":      { en: "Curated Routes", de: "Kuratierte Routen", ru: "Отобранных маршрутов" },
  "about.stats.countries":   { en: "Countries",       de: "Länder",            ru: "Стран" },
  "about.stats.travellers":  { en: "Travellers",      de: "Reisende",          ru: "Путешественников" },
  "about.stats.continents":  { en: "Continents",      de: "Kontinente",        ru: "Континентов" },

  // About-Seite — Values
  "about.values.eyebrow":    { en: "What we believe",                     de: "Woran wir glauben",                      ru: "Во что мы верим" },
  "about.values.heading1":   { en: "Three principles",                    de: "Drei Prinzipien",                        ru: "Три принципа" },
  "about.values.heading2":   { en: "that guide us.",                      de: "die uns leiten.",                        ru: "которые нас направляют." },
  "about.values.v1.title":   { en: "Slow Down",                           de: "Verlangsamen",                           ru: "Притормози" },
  "about.values.v1.text":    { en: "The fastest route is rarely the best one. We celebrate roads that make you pull over, breathe deep, and stay a little longer.", de: "Die schnellste Route ist selten die beste. Wir feiern Straßen, bei denen man anhält, durchatmet und ein bisschen länger bleibt.", ru: "Самый быстрый маршрут редко бывает лучшим. Мы ценим дороги, на которых хочется остановиться, вдохнуть полной грудью и задержаться подольше." },
  "about.values.v2.title":   { en: "Go Off-Script",                       de: "Vom Plan abweichen",                     ru: "Отклонись от плана" },
  "about.values.v2.text":    { en: "Every great road trip has an unplanned detour. We build tools that help you discover those moments — not avoid them.", de: "Jeder großartige Roadtrip hat einen ungeplanten Umweg. Wir bauen Tools, die dir helfen, diese Momente zu entdecken — nicht zu vermeiden.", ru: "В каждом отличном автопутешествии есть незапланированный крюк. Мы создаём инструменты, которые помогают находить такие моменты, а не избегать их." },
  "about.values.v3.title":   { en: "Leave It Better",                     de: "Es besser hinterlassen",                 ru: "Оставь место лучше" },
  "about.values.v3.text":    { en: "We only feature routes where travellers are welcome and nature is respected. Beautiful roads deserve careful guests.", de: "Wir zeigen nur Routen, auf denen Reisende willkommen sind und die Natur respektiert wird. Schöne Straßen verdienen rücksichtsvolle Gäste.", ru: "Мы показываем только маршруты, где путешественникам рады, а природу уважают. Красивые дороги заслуживают бережных гостей." },

  // About-Seite — Mission
  "about.mission.eyebrow":  { en: "Our Mission",              de: "Unsere Mission",                     ru: "Наша миссия" },
  "about.mission.heading1": { en: "Every road tells",          de: "Jede Straße erzählt",                ru: "Каждая дорога рассказывает" },
  "about.mission.heading2": { en: "a story.",                  de: "eine Geschichte.",                   ru: "свою историю." },
  "about.mission.p1":       { en: "We believe the best journeys happen on roads that haven't been optimised for speed.", de: "Wir glauben, dass die besten Reisen auf Straßen stattfinden, die nicht auf Geschwindigkeit optimiert wurden.", ru: "Мы верим, что лучшие путешествия случаются на дорогах, которые не оптимизированы под скорость." },
  "about.mission.p2":       { en: "is a curated collection of the world's most breathtaking drives — each one handpicked by people who understand that the journey is the destination.", de: "ist eine kuratierte Sammlung der atemberaubendsten Fahrten der Welt — jede handverlesen von Menschen, die verstehen, dass die Reise das Ziel ist.", ru: "— это подобранная коллекция самых захватывающих дорог мира: каждая выбрана людьми, которые понимают, что путь и есть цель." },
  "about.mission.p3":       { en: "From alpine passes to coastal curves, we map the roads that reward the curious traveller with moments that GPS will never understand.", de: "Von Alpenpässen bis zu Küstenkurven kartieren wir die Straßen, die neugierige Reisende mit Momenten belohnen, die kein GPS je verstehen wird.", ru: "От альпийских перевалов до прибрежных серпантинов — мы наносим на карту дороги, которые дарят любопытным путешественникам моменты, непостижимые для навигатора." },

  // About-Seite — Team
  "about.team.eyebrow":    { en: "The Team",                          de: "Das Team",                          ru: "Команда" },
  "about.team.heading1":   { en: "The people behind",                  de: "Die Menschen hinter",               ru: "Люди, стоящие" },
  "about.team.heading2":   { en: "the roads.",                         de: "den Straßen.",                      ru: "за этими дорогами." },
  "about.team.sub":        { en: "A small crew of passionate drivers, designers and engineers building the tool we always wished existed.", de: "Ein kleines Team aus leidenschaftlichen Fahrer:innen, Designer:innen und Ingenieur:innen, das das Tool baut, das wir uns schon immer gewünscht haben.", ru: "Небольшая команда увлечённых водителей, дизайнеров и инженеров, создающих инструмент, о котором мы всегда мечтали." },
  "about.team.role1":      { en: "Co-Founder & Product",               de: "Mitgründer & Produkt",              ru: "Сооснователь и продукт" },
  "about.team.bio1":       { en: "Road tripper at heart. Built Scenic Routes because every great drive deserves to be discovered.", de: "Roadtripper mit Herz und Seele. Hat Scenic Routes gebaut, weil jede großartige Fahrt entdeckt werden sollte.", ru: "Автопутешественник в душе. Создал Scenic Routes, потому что каждая отличная дорога заслуживает быть открытой." },
  "about.team.role2":      { en: "Co-Founder & Engineering",           de: "Mitgründer & Engineering",          ru: "Сооснователь и разработка" },
  "about.team.bio2":       { en: "The brain behind the tech. Builds every feature from the ground up and keeps everything running smoothly.", de: "Der Kopf hinter der Technik. Baut jedes Feature von Grund auf und hält alles am Laufen.", ru: "Технический мозг проекта. Создаёт каждую функцию с нуля и следит, чтобы всё работало без сбоев." },
  "about.team.role3":      { en: "Design Manager",                     de: "Design Manager",                    ru: "Руководитель дизайна" },
  "about.team.bio3":       { en: "Makes sure every pixel is in its right place. Turns complex ideas into clean, beautiful interfaces.", de: "Sorgt dafür, dass jedes Pixel am richtigen Platz sitzt. Verwandelt komplexe Ideen in klare, schöne Interfaces.", ru: "Следит, чтобы каждый пиксель был на своём месте. Превращает сложные идеи в чистые, красивые интерфейсы." },
  "about.team.smallTeam":  { en: "A small team, big passion for the road.", de: "Ein kleines Team, große Leidenschaft für die Straße.", ru: "Маленькая команда с большой страстью к дороге." },
  "about.team.joinTeam":   { en: "Join the team",                      de: "Werde Teil des Teams",              ru: "Присоединиться к команде" },

  // About-Seite — CTA
  "about.cta.eyebrow":       { en: "Ready to explore?",                     de: "Bereit zu entdecken?",                   ru: "Готовы исследовать?" },
  "about.cta.heading1":      { en: "Your next great",                      de: "Dein nächster großer",                   ru: "Твоё следующее большое" },
  "about.cta.heading2":      { en: "road trip starts here.",               de: "Roadtrip beginnt hier.",                 ru: "автопутешествие начинается здесь." },
  "about.cta.sub":           { en: "Hundreds of handpicked routes. Endless open road.", de: "Hunderte handverlesene Routen. Endlos offene Straße.", ru: "Сотни отобранных маршрутов. Бескрайняя открытая дорога." },
  "about.cta.browseRoutes":  { en: "Browse Routes",                        de: "Routen durchsuchen",                     ru: "Смотреть маршруты" },
  "about.cta.createAccount": { en: "Create Account",                       de: "Konto erstellen",                        ru: "Создать аккаунт" },


  // ==================== Login-Seite (/login) ====================

  // Back-Link (abhängig vom redirect-Ziel)
  "login.back.explore":  { en: "← Back to explore",  de: "← Zurück zu Entdecken",  ru: "← Назад к маршрутам" },
  "login.back.myTrips":  { en: "← Back to my trips", de: "← Zurück zu meinen Trips", ru: "← Назад к моим поездкам" },
  "login.back.route":    { en: "← Back to route",    de: "← Zurück zur Route",     ru: "← Назад к маршруту" },
  "login.back.about":    { en: "← Back to about",    de: "← Zurück zu Über uns",   ru: "← Назад к разделу «О нас»" },
  "login.back.home":     { en: "← Back to home",     de: "← Zurück zur Startseite", ru: "← Назад на главную" },
  "login.back.default":  { en: "← Go back",          de: "← Zurück",               ru: "← Назад" },

  // Eyebrow & Hero-Text
  "login.eyebrow":    { en: "Member Access",   de: "Mitgliederbereich",  ru: "Доступ для участников" },
  "login.h1.line1":   { en: "Roads worth",     de: "Straßen,",  ru: "Дороги, которые" },
  "login.h1.line2":   { en: "remembering",     de: "an die man sich gerne erinnert", ru: "стоит запомнить" },
  "login.sub":        { en: "Sign in to save your favourite routes, build custom journeys, and unlock hidden destinations around the world", de: "Melde dich an, um deine Lieblingsrouten zu speichern, individuelle Reisen zu planen und versteckte Ziele weltweit freizuschalten", ru: "Войди, чтобы сохранять любимые маршруты, создавать индивидуальные путешествия и открывать скрытые направления по всему миру" },

  // Features (linke Spalte)
  "login.feat1.title": { en: "Save your routes",  de: "Speichere deine Routen",     ru: "Сохраняй маршруты" },
  "login.feat1.text":  { en: "Bookmark any route and access it anytime, anywhere", de: "Speichere jede Route als Lesezeichen und greife jederzeit und überall darauf zu", ru: "Добавляй любой маршрут в закладки и получай к нему доступ в любое время и в любом месте" },
  "login.feat2.title": { en: "Build custom trips", de: "Individuelle Trips planen",  ru: "Создавай собственные поездки" },
  "login.feat2.text":  { en: "Plan and personalise multi-day road trips with ease", de: "Plane und personalisiere mehrtägige Roadtrips ganz einfach", ru: "Легко планируй и настраивай многодневные автопутешествия" },
  "login.feat3.title": { en: "Discover hidden gems", de: "Entdecke versteckte Perlen", ru: "Находи скрытые жемчужины" },
  "login.feat3.text":  { en: "Exclusive spots and insider tips for members only", de: "Exklusive Orte und Insider-Tipps nur für Mitglieder", ru: "Эксклюзивные места и советы инсайдеров только для участников" },

  // Tabs
  "login.tab.signIn":       { en: "Sign In",        de: "Anmelden",           ru: "Войти" },
  "login.tab.createAccount": { en: "Create Account", de: "Konto erstellen",   ru: "Создать аккаунт" },

  // Formulartitel
  "login.form.welcomeTitle": { en: "Welcome back",              de: "Willkommen zurück",         ru: "С возвращением" },
  "login.form.welcomeSub":   { en: "Sign in to continue your journey", de: "Melde dich an, um deine Reise fortzusetzen", ru: "Войди, чтобы продолжить своё путешествие" },
  "login.form.joinTitle":    { en: "Join the road",             de: "Werde Teil der Reise",      ru: "Присоединяйся к путешествию" },
  "login.form.joinSub":      { en: "Create your free account today", de: "Erstelle noch heute dein kostenloses Konto", ru: "Создай бесплатный аккаунт уже сегодня" },
  "login.form.resetTitle":   { en: "Reset password.",           de: "Passwort zurücksetzen.",    ru: "Сброс пароля." },
  "login.form.resetSub":     { en: "Enter your email and we'll send you a reset link", de: "Gib deine E-Mail-Adresse ein und wir senden dir einen Link zum Zurücksetzen", ru: "Введи свой email, и мы отправим тебе ссылку для сброса пароля" },

  // Google-Button
  "login.google.continue": { en: "Continue with Google",           de: "Mit Google fortfahren",         ru: "Продолжить с Google" },
  "login.google.loading":  { en: "Loading Google Sign-In...",      de: "Google-Anmeldung wird geladen...", ru: "Загрузка входа через Google..." },
  "login.google.notReady": { en: "Google sign-in isn't ready yet, please try again in a second.", de: "Die Google-Anmeldung ist noch nicht bereit, versuche es gleich noch einmal.", ru: "Вход через Google ещё не готов, попробуй ещё раз через секунду." },

  // Divider
  "login.divider.or": { en: "or", de: "oder", ru: "или" },

  // Platzhalter
  "login.placeholder.fullName": { en: "Full Name",      de: "Vollständiger Name", ru: "Полное имя" },
  "login.placeholder.email":    { en: "Email Address",  de: "E-Mail-Adresse",     ru: "Адрес электронной почты" },
  "login.placeholder.password": { en: "Password",       de: "Passwort",           ru: "Пароль" },

  // Passwort vergessen
  "login.forgotPassword": { en: "Forgot your password?", de: "Passwort vergessen?", ru: "Забыл(а) пароль?" },
  "login.error.enterEmailFirst": { en: "Please enter your email address first.", de: "Bitte gib zuerst deine E-Mail-Adresse ein.", ru: "Сначала введи свой адрес электронной почты." },

  // Submit-Buttons
  "login.submit.signIn":        { en: "Sign In",         de: "Anmelden",              ru: "Войти" },
  "login.submit.createAccount": { en: "Create Account",  de: "Konto erstellen",       ru: "Создать аккаунт" },
  "login.submit.loading":       { en: "Loading...",      de: "Wird geladen...",       ru: "Загрузка..." },
  "login.submit.sendResetLink": { en: "Send Reset Link", de: "Reset-Link senden",     ru: "Отправить ссылку для сброса" },
  "login.submit.sending":       { en: "Sending...",      de: "Wird gesendet...",      ru: "Отправка..." },

  // Wechsel-Links
  "login.switch.noAccount":    { en: "Don't have an account?",   de: "Noch kein Konto?",            ru: "Нет аккаунта?" },
  "login.switch.signUp":       { en: "Sign Up",                   de: "Registrieren",                ru: "Зарегистрироваться" },
  "login.switch.haveAccount":  { en: "Already have an account?", de: "Bereits ein Konto?",           ru: "Уже есть аккаунт?" },
  "login.switch.signIn":       { en: "Sign In",                   de: "Anmelden",                    ru: "Войти" },
  "login.switch.backToSignIn": { en: "← Back to Sign In",         de: "← Zurück zur Anmeldung",       ru: "← Назад ко входу" },

  // Erfolgsmeldungen
  "login.success.welcomeBack": { en: "Welcome back!", de: "Willkommen zurück!", ru: "С возвращением!" },
  "login.error.emailInUse":    { en: "This email is already in use. Please sign in instead.", de: "Diese E-Mail-Adresse wird bereits verwendet. Bitte melde dich stattdessen an.", ru: "Этот email уже используется. Пожалуйста, войди в систему." },
  // NEU: Pflichtfelder und verständliche Fehlermeldungen (statt Supabase-Originaltext)
  "login.error.nameRequired":     { en: "Please enter your name.",                 de: "Bitte gib deinen Namen ein.",                    ru: "Пожалуйста, введи своё имя." },
  "login.error.emailRequired":    { en: "Please enter your email address.",        de: "Bitte gib deine E-Mail-Adresse ein.",            ru: "Пожалуйста, введи адрес электронной почты." },
  "login.error.emailInvalid":     { en: "This email address doesn't look right.",  de: "Diese E-Mail-Adresse sieht nicht richtig aus.",  ru: "Похоже, адрес электронной почты указан неверно." },
  "login.error.passwordRequired": { en: "Please enter a password.",                de: "Bitte gib ein Passwort ein.",                    ru: "Пожалуйста, введи пароль." },
  "login.error.passwordTooShort": { en: "Your password needs at least 6 characters.", de: "Dein Passwort braucht mindestens 6 Zeichen.", ru: "Пароль должен содержать не менее 6 символов." },
  "login.error.invalidCredentials": { en: "Email or password is incorrect.",       de: "E-Mail-Adresse oder Passwort ist falsch.",       ru: "Неверный email или пароль." },
  "login.error.emailNotConfirmed": { en: "Please confirm your email first. We sent you a link.", de: "Bitte bestätige zuerst deine E-Mail-Adresse. Wir haben dir einen Link geschickt.", ru: "Сначала подтверди email — мы отправили тебе ссылку." },
  "login.error.rateLimited":      { en: "Too many attempts. Please wait a moment and try again.", de: "Zu viele Versuche. Bitte warte kurz und versuch es erneut.", ru: "Слишком много попыток. Подожди немного и попробуй снова." },
  "login.error.generic":          { en: "Something went wrong. Please try again.", de: "Da ist etwas schiefgelaufen. Bitte versuch es erneut.", ru: "Что-то пошло не так. Попробуй ещё раз." },
  "login.passwordHint":           { en: "At least 6 characters",                   de: "Mindestens 6 Zeichen",                           ru: "Не менее 6 символов" },

  // Bestätigungs-/Reset-Screen nach Registrierung
  "login.confirm.checkEmailTitle":   { en: "Check your email",       de: "Überprüfe deine E-Mails", ru: "Проверь свою почту" },
  "login.confirm.confirmEmailTitle": { en: "Confirm your email",     de: "Bestätige deine E-Mail",  ru: "Подтверди свою почту" },
  "login.confirm.resetSentText":     { en: "We've sent a password reset link to", de: "Wir haben einen Link zum Zurücksetzen des Passworts gesendet an", ru: "Мы отправили ссылку для сброса пароля на" },
  "login.confirm.confirmSentText":   { en: "We've sent a confirmation link to",   de: "Wir haben einen Bestätigungslink gesendet an", ru: "Мы отправили ссылку для подтверждения на" },
  "login.confirm.checkInbox":        { en: "Please check your inbox to proceed.", de: "Bitte überprüfe dein Postfach, um fortzufahren.", ru: "Пожалуйста, проверь почту, чтобы продолжить." },
  "login.confirm.backToSignIn":      { en: "Back to Sign In",        de: "Zurück zur Anmeldung",    ru: "Назад ко входу" },

  // NEU: Zustimmung zu den Nutzungsbedingungen bei der Registrierung
  "login.terms.before":      { en: "I accept the ",                de: "Ich akzeptiere die ",                 ru: "Я принимаю " },
  "login.terms.termsLink":   { en: "Terms of Use",                 de: "Nutzungsbedingungen",                  ru: "Условия использования" },
  "login.terms.middle":      { en: " and have read the ",          de: " und habe die ",                      ru: " и ознакомился(-ась) с " },
  "login.terms.privacyLink": { en: "Privacy Policy",               de: "Datenschutzerklärung",                ru: "Политикой конфиденциальности" },
  "login.terms.after":       { en: ".",                            de: " zur Kenntnis genommen.",             ru: "." },
  "login.terms.required":    { en: "Please accept the Terms of Use to create an account.", de: "Bitte akzeptiere die Nutzungsbedingungen, um ein Konto zu erstellen.", ru: "Пожалуйста, прими Условия использования, чтобы создать аккаунт." },
  // GEÄNDERT: ohne "Neu hier?" – der Hinweis steht jetzt bei Anmelden und Registrieren unter dem Google-Button
  "login.terms.googleBefore": { en: "By continuing with Google you accept the ", de: "Mit der Anmeldung über Google akzeptierst du die ", ru: "Продолжая через Google, ты принимаешь " },
  "login.terms.googleMiddle": { en: " and acknowledge the ",       de: " und nimmst die ",                    ru: " и подтверждаешь, что ознакомился(-ась) с " },
  "login.terms.googleAfter":  { en: ".",                           de: " zur Kenntnis.",                      ru: "." },


  // ==================== Kontaktseite (/contact) ====================

  // NEU: Kontaktseite (/contact)
  "contact.title":          { en: "Contact",                        de: "Kontakt",                              ru: "Контакты" },
  "contact.intro":          { en: "Questions, feedback or a legal concern? Write to us — we usually reply within 1–2 working days.", de: "Fragen, Feedback oder ein rechtliches Anliegen? Schreib uns – wir antworten in der Regel innerhalb von 1–2 Werktagen.", ru: "Вопросы, отзывы или юридический вопрос? Напиши нам — обычно мы отвечаем в течение 1–2 рабочих дней." },
  "contact.emailAlt":       { en: "You can also email us directly at", de: "Du erreichst uns auch direkt per E-Mail unter", ru: "Также можно написать нам напрямую на" },
  "contact.field.name":     { en: "Name",                           de: "Name",                                 ru: "Имя" },
  "contact.field.email":    { en: "Email",                          de: "E-Mail",                               ru: "Email" },
  "contact.field.topic":    { en: "Topic",                          de: "Thema",                                ru: "Тема" },
  "contact.field.message":  { en: "Message",                        de: "Nachricht",                            ru: "Сообщение" },
  "contact.topic.general":  { en: "General question",               de: "Allgemeine Frage",                     ru: "Общий вопрос" },
  "contact.topic.feedback": { en: "Feedback & ideas",               de: "Feedback & Ideen",                     ru: "Отзывы и идеи" },
  "contact.topic.privacy":  { en: "Privacy / my data",              de: "Datenschutz / meine Daten",            ru: "Конфиденциальность / мои данные" },
  "contact.topic.legal":    { en: "Legal notice / report content",  de: "Rechtliches / Inhalt melden",          ru: "Правовой вопрос / пожаловаться на контент" },
  "contact.placeholder.message": { en: "How can we help?",          de: "Wie können wir helfen?",               ru: "Чем мы можем помочь?" },
  "contact.privacyNote.before": { en: "We use your details only to answer your request. More in our ", de: "Wir verwenden deine Angaben nur, um deine Anfrage zu beantworten. Mehr dazu in unserer ", ru: "Мы используем твои данные только для ответа на запрос. Подробнее — в нашей " },
  "contact.privacyNote.link":   { en: "Privacy Policy",             de: "Datenschutzerklärung",                 ru: "Политике конфиденциальности" },
  "contact.submit":         { en: "Send message",                   de: "Nachricht senden",                     ru: "Отправить сообщение" },
  "contact.sending":        { en: "Sending…",                       de: "Wird gesendet…",                       ru: "Отправка…" },
  "contact.success.title":  { en: "Thank you!",                     de: "Danke dir!",                           ru: "Спасибо!" },
  "contact.success.text":   { en: "Your message has arrived. We'll get back to you by email as soon as possible.", de: "Deine Nachricht ist angekommen. Wir melden uns so schnell wie möglich per E-Mail.", ru: "Сообщение получено. Мы ответим по email как можно скорее." },
  "contact.success.again":  { en: "Send another message",           de: "Weitere Nachricht senden",             ru: "Отправить ещё одно сообщение" },
  "contact.error.name":     { en: "Please enter your name.",        de: "Bitte gib deinen Namen ein.",          ru: "Пожалуйста, укажи имя." },
  "contact.error.email":    { en: "Please enter a valid email address.", de: "Bitte gib eine gültige E-Mail-Adresse ein.", ru: "Пожалуйста, укажи корректный email." },
  "contact.error.message":  { en: "Please write at least 10 characters.", de: "Bitte schreib mindestens 10 Zeichen.", ru: "Пожалуйста, напиши не менее 10 символов." },
  "contact.error.rateLimited": { en: "You've sent several messages in a short time. Please try again later or email us directly.", de: "Du hast in kurzer Zeit mehrere Nachrichten gesendet. Bitte versuch es später erneut oder schreib uns direkt per E-Mail.", ru: "Ты отправил(-а) несколько сообщений за короткое время. Попробуй позже или напиши нам на email." },
  "contact.error.generic":  { en: "Sending failed. Please try again or email us directly.", de: "Senden hat nicht geklappt. Bitte versuch es erneut oder schreib uns direkt per E-Mail.", ru: "Не удалось отправить. Попробуй ещё раз или напиши нам на email." },
  "contact.dsa.title":      { en: "Central contact point (DSA)",    de: "Zentrale Kontaktstelle (DSA)",         ru: "Единая контактная точка (DSA)" },
  "contact.dsa.text":       { en: "This form and the email address above are our central contact point for users and authorities under Art. 11 and 12 of the Digital Services Act. Languages: German, English.", de: "Dieses Formular und die oben genannte E-Mail-Adresse sind unsere zentrale Kontaktstelle für Nutzer und Behörden nach Art. 11 und 12 des Digital Services Act. Sprachen: Deutsch, Englisch.", ru: "Эта форма и указанный выше email — наша единая контактная точка для пользователей и органов власти согласно ст. 11 и 12 Digital Services Act. Языки: немецкий, английский." },


  // ==================== Profil-Seite (/profile) inkl. Einstellungen ====================

  // Preferences-Seite / Preferences-Tab im Profil
  "prefs.title":        { en: "Preferences",                              de: "Einstellungen",                                ru: "Настройки" },
  "prefs.subtitle":     { en: "Units, language, map style and recommendations.", de: "Einheiten, Sprache, Kartenstil und Empfehlungen.", ru: "Единицы измерения, язык, стиль карты и рекомендации." },
  "prefs.distanceUnit": { en: "Distance Unit",                             de: "Entfernungseinheit",                           ru: "Единица расстояния" },
  "prefs.language":     { en: "Language",                                  de: "Sprache",                                      ru: "Язык" },
  "prefs.startPage":    { en: "Start Page",                                de: "Startseite",                                   ru: "Начальная страница" },
  "prefs.mapStyle":     { en: "Default Map Style",                         de: "Standard-Kartenstil",                          ru: "Стиль карты по умолчанию" },
  "prefs.km":           { en: "Kilometers",                                de: "Kilometer",                                    ru: "Километры" },
  "prefs.mi":           { en: "Miles",                                     de: "Meilen",                                       ru: "Мили" },
  "prefs.scenic":       { en: "Scenic",                                    de: "Landschaftlich",                               ru: "Живописный" },
  "prefs.satellite":    { en: "Satellite",                                 de: "Satellit",                                     ru: "Спутник" },

  // Subtab-Überschriften (Titel + Untertitel im Header der Megacard)
  "profile.subtab.profile.title":         { en: "Profile",                    de: "Profil",                          ru: "Профиль" },
  "profile.subtab.profile.subtitle":      { en: "Manage your personal information.", de: "Verwalte deine persönlichen Informationen.", ru: "Управляй своей личной информацией." },
  "profile.subtab.pass.title":            { en: "Traveller Pass",             de: "Reisepass",                       ru: "Паспорт Путешественника" },
  "profile.subtab.pass.subtitle":         { en: "Your digital passport — stamps, routes and identity.", de: "Dein digitaler Reisepass — Stempel, Routen und Identität.", ru: "Твой цифровой паспорт — штампы, маршруты и личность." },
  "profile.subtab.email.title":           { en: "Email Address",              de: "E-Mail-Adresse",                  ru: "Адрес электронной почты" },
  "profile.subtab.email.subtitle":        { en: "Manage your email address associated with your account.", de: "Verwalte die E-Mail-Adresse deines Kontos.", ru: "Управляй адресом электронной почты своего аккаунта." },
  "profile.subtab.password.title":        { en: "Password",                   de: "Passwort",                        ru: "Пароль" },
  "profile.subtab.password.subtitle":     { en: "Change the password used to sign in.", de: "Ändere das Passwort für die Anmeldung.", ru: "Измени пароль для входа." },
  "profile.subtab.twofa.title":           { en: "Two-Factor Authentication",  de: "Zwei-Faktor-Authentifizierung",   ru: "Двухфакторная аутентификация" },
  "profile.subtab.twofa.subtitle":        { en: "Add an extra layer of security to your account.", de: "Füge deinem Konto eine zusätzliche Sicherheitsebene hinzu.", ru: "Добавь дополнительный уровень безопасности своему аккаунту." },
  "profile.subtab.sessions.title":        { en: "Sessions",                   de: "Sitzungen",                       ru: "Сеансы" },
  "profile.subtab.sessions.subtitle":     { en: "See where you're signed in and manage active sessions.", de: "Sieh, wo du angemeldet bist, und verwalte aktive Sitzungen.", ru: "Смотри, где ты вошёл(а) в систему, и управляй активными сеансами." },
  "profile.subtab.notifications.title":   { en: "Notifications",              de: "Benachrichtigungen",              ru: "Уведомления" },
  "profile.subtab.notifications.subtitle": { en: "Choose what you want to be notified about.", de: "Wähle aus, worüber du benachrichtigt werden möchtest.", ru: "Выбери, о чём ты хочешь получать уведомления." },
  "profile.subtab.privacy.title":         { en: "Privacy",                    de: "Datenschutz",                     ru: "Конфиденциальность" },
  "profile.subtab.privacy.subtitle":      { en: "Control your visibility and data.", de: "Kontrolliere deine Sichtbarkeit und Daten.", ru: "Управляй своей видимостью и данными." },
  "profile.subtab.support.title":         { en: "Support & Feedback",         de: "Support & Feedback",              ru: "Поддержка и отзывы" },
  "profile.subtab.support.subtitle":      { en: "Get help or send us your feedback.", de: "Hole dir Hilfe oder sende uns dein Feedback.", ru: "Получи помощь или отправь нам отзыв." },
  "profile.subtab.about.title":           { en: "About",                      de: "Über die App",                    ru: "О приложении" },
  "profile.subtab.about.subtitle":        { en: "Version, legal and app information.", de: "Version, rechtliche und App-Informationen.", ru: "Версия, правовая информация и сведения о приложении." },

  // Profile-Avatar
  "profile.avatar.change": { en: "Change photo", de: "Foto ändern", ru: "Изменить фото" },
  "profile.avatar.upload": { en: "Upload photo", de: "Foto hochladen", ru: "Загрузить фото" },
  "profile.avatar.remove": { en: "Remove photo", de: "Foto entfernen", ru: "Удалить фото" },
  "profile.avatar.confirmRemove": { en: "Remove your current photo?", de: "Aktuelles Foto entfernen?", ru: "Удалить текущее фото?" },
  "profile.avatar.cancel": { en: "Cancel", de: "Abbrechen", ru: "Отмена" },
  "profile.avatar.save": { en: "Save", de: "Speichern", ru: "Сохранить" },
  "profile.avatar.adjust": { en: "Adjust photo", de: "Foto anpassen", ru: "Настройте фото" },
  "profile.avatar.uploadError": { en: "Couldn't upload photo", de: "Foto konnte nicht hochgeladen werden", ru: "Не удалось загрузить фото" },
  "profile.avatar.removeError": { en: "Couldn't remove photo", de: "Foto konnte nicht entfernt werden", ru: "Не удалось удалить фото" },


  // Sub-Navigation (Sidebar / mobile Tab-Leiste)
  "profile.nav.settings":     { en: "Settings",  de: "Einstellungen", ru: "Настройки" },
  "profile.nav.account":      { en: "Account",   de: "Konto",         ru: "Аккаунт" },
  "profile.nav.security":     { en: "Security",  de: "Sicherheit",    ru: "Безопасность" },
  "profile.nav.more":         { en: "More",      de: "Mehr",          ru: "Ещё" },
  "profile.nav.emailShort":   { en: "Email",     de: "E-Mail",        ru: "Почта" },
  "profile.nav.passwordShort": { en: "Password", de: "Passwort",     ru: "Пароль" },
  "profile.nav.twofaShort":   { en: "2FA",       de: "2FA",           ru: "2FA" },
  "profile.nav.sessionsShort": { en: "Sessions", de: "Sitzungen",    ru: "Сеансы" },
  "profile.nav.passShort":    { en: "Pass",      de: "Pass",          ru: "Паспорт" },
  "profile.nav.notificationsShort": { en: "Notifications", de: "Benachrichtigungen", ru: "Уведомления" },
  "profile.nav.privacyShort": { en: "Privacy",   de: "Datenschutz",   ru: "Конфиденциальность" },
  "profile.nav.supportShort": { en: "Support",   de: "Support",       ru: "Поддержка" },
  "profile.nav.aboutShort":   { en: "About",     de: "Über",          ru: "О нас" },
  "profile.nav.myTrips":      { en: "My Trips",  de: "Meine Trips",   ru: "Мои поездки" },

  // Mobile-Menü-Abschnitte
  "profile.mobile.navigate": { en: "Navigate", de: "Navigation", ru: "Навигация" },
  "profile.mobile.account":  { en: "Account",  de: "Konto",       ru: "Аккаунт" },
  "profile.mobile.security": { en: "Security", de: "Sicherheit",  ru: "Безопасность" },
  "profile.mobile.more":     { en: "More",     de: "Mehr",        ru: "Ещё" },

  // Save-Button
  "profile.save.saving": { en: "Saving...",     de: "Wird gespeichert...", ru: "Сохранение..." },

  // Profile-Info-Karte
  "profile.info.title":         { en: "Profile Information",  de: "Profilinformationen",     ru: "Информация профиля" },
  "profile.info.displayName":   { en: "Display Name",          de: "Anzeigename",              ru: "Отображаемое имя" },
  "profile.info.displayNamePh": { en: "Your display name",     de: "Dein Anzeigename",         ru: "Твоё отображаемое имя" },
  "profile.info.username":      { en: "Username",               de: "Benutzername",             ru: "Имя пользователя" },
  "profile.info.usernamePh":    { en: "Your username",          de: "Dein Benutzername",        ru: "Твоё имя пользователя" },
  "profile.info.country":       { en: "Country",                 de: "Land",                     ru: "Страна" },
  "profile.info.selectCountry": { en: "Select country",          de: "Land auswählen",           ru: "Выбери страну" },
  // NEU: Land-Auswahl im Profil – „keine Angabe“ statt „Alle Länder“ und übersetzte Leer-Meldung
  "profile.info.noCountry":         { en: "Not specified",        de: "Keine Angabe",             ru: "Не указано" },
  "profile.info.noCountriesFound":  { en: "No countries found",   de: "Keine Länder gefunden",    ru: "Страны не найдены" },
  "profile.info.city":          { en: "Your City",                de: "Dein Stadt",                 ru: "Твой Город" },
  "profile.info.aboutYou":      { en: "About You",                de: "Über dich",                ru: "О Cебе" },
  "profile.info.aboutYouPh":    { en: "Mountain lover. Scenic roads enthusiast.", de: "Bergliebhaber. Fan von Panoramastraßen.", ru: "Люблю горы. Увлекаюсь живописными дорогами." },
  "profile.info.memberSince":   { en: "Member since",             de: "Mitglied seit",            ru: "Участник с" },

  // Traveller-Stats-Karte
  "profile.stats.title":     { en: "Traveller Stats", de: "Reise-Statistik", ru: "Статистика путешественника" },
  "profile.stats.trips":     { en: "Trips",            de: "Trips",            ru: "Поездки" },
  "profile.stats.countries": { en: "Countries",        de: "Länder",           ru: "Страны" },
  "profile.stats.saved":     { en: "Saved Routes",     de: "Gespeicherte Routen", ru: "Сохранённые маршруты" },
  "profile.stats.distance":  { en: "Distance Traveled", de: "Zurückgelegte Distanz", ru: "Пройденное расстояние" },

  // Profile-Completion-Karte
  "profile.completion.title":       { en: "Profile Completion", de: "Profil-Vollständigkeit", ru: "Заполненность профиля" },
  "profile.completion.hint":        { en: "Complete your profile to unlock badges and personalize your experience.", de: "Vervollständige dein Profil, um Abzeichen freizuschalten und dein Erlebnis zu personalisieren.", ru: "Заполни профиль, чтобы открыть значки и персонализировать свой опыт." },
  "profile.completion.addPhoto":    { en: "Add profile picture", de: "Profilbild hinzufügen",   ru: "Добавить фото профиля" },
  "profile.completion.addAbout":    { en: "Add about you",       de: "Über dich hinzufügen",    ru: "Добавить информацию о себе" },
  "profile.completion.addCountry":  { en: "Add country",         de: "Land hinzufügen",         ru: "Добавить страну" },
  "profile.completion.connectEmail": { en: "Connect your email", de: "E-Mail bestätigen",       ru: "Подтвердить email" },
  "profile.completion.setPreferences": { en: "Set preferences",  de: "Einstellungen festlegen", ru: "Настроить параметры" },

  // Traveller-Pass-Mini-Karte
  "profile.passMini.title": { en: "Traveller Pass",                   de: "Reisepass",                    ru: "Паспорт Путешественника" },
  "profile.passMini.sub":   { en: "Your passport to explore the world.", de: "Dein Pass, um die Welt zu entdecken.", ru: "Твой паспорт для путешествий по миру." },
  "profile.passMini.active": { en: "Active",                          de: "Aktiv",                        ru: "Активен" },
  "profile.passMini.view":  { en: "View My Passport",                 de: "Meinen Pass ansehen",          ru: "Посмотреть мой паспорт" },

  // Traveller Pass — Coming-Soon-Overlay (Feature noch nicht fertig, siehe TravellerPass.tsx)
  "profile.pass.comingSoonTitle": { en: "Traveller Pass is on its way", de: "Der Reisepass ist bald verfügbar", ru: "Пропуск путешественника скоро появится" },
  "profile.pass.comingSoonText":  { en: "We're putting the finishing touches on your digital passport. Check back soon.", de: "Wir legen letzte Hand an deinen digitalen Reisepass. Schau bald wieder vorbei.", ru: "Мы вносим последние штрихи в ваш цифровой паспорт. Загляните позже." },

  // Danger Zone
  "profile.danger.title":  { en: "Danger Zone",     de: "Gefahrenzone",       ru: "Опасная зона" },
  "profile.danger.text":   { en: "Permanently delete your account and all of your data. This action cannot be undone.", de: "Lösche dein Konto und alle deine Daten dauerhaft. Diese Aktion kann nicht rückgängig gemacht werden.", ru: "Безвозвратно удали свой аккаунт и все данные. Это действие невозможно отменить." },
  "profile.danger.delete": { en: "Delete Account",  de: "Konto löschen",      ru: "Удалить аккаунт" },

  // Email-Tab
  "profile.email.current":    { en: "Current Email Address",  de: "Aktuelle E-Mail-Adresse", ru: "Текущий адрес электронной почты" },
  "profile.email.verified":   { en: "Verified",                de: "Bestätigt",               ru: "Подтверждён" },
  "profile.email.unverified": { en: "Unverified",              de: "Nicht bestätigt",         ru: "Не подтверждён" },
  "profile.email.newTitle":   { en: "New Email Address",       de: "Neue E-Mail-Adresse",     ru: "Новый адрес электронной почты" },
  "profile.email.newPh":      { en: "Enter new email address", de: "Neue E-Mail-Adresse eingeben", ru: "Введи новый адрес электронной почты" },
  "profile.email.confirmTitle": { en: "Confirm With Password", de: "Mit Passwort bestätigen", ru: "Подтверди паролем" },
  "profile.email.confirmPh":  { en: "Enter your current password", de: "Aktuelles Passwort eingeben", ru: "Введи текущий пароль" },
  "profile.email.info":       { en: "We will send a verification link to your new email address.", de: "Wir senden einen Bestätigungslink an deine neue E-Mail-Adresse.", ru: "Мы отправим ссылку для подтверждения на твой новый адрес электронной почты." },
  "profile.email.change":     { en: "Change Email",            de: "E-Mail ändern",           ru: "Изменить почту" },
  "profile.email.sending":    { en: "Sending...",               de: "Wird gesendet...",        ru: "Отправка..." },
  "profile.email.currentPasswordRequired": { en: "Please enter your current password to confirm.", de: "Bitte gib zur Bestätigung dein aktuelles Passwort ein.", ru: "Введите текущий пароль для подтверждения." },
  "profile.email.newEmailRequired":        { en: "Please enter a new email address.",              de: "Bitte gib eine neue E-Mail-Adresse ein.",                ru: "Введите новый адрес электронной почты." },
  "profile.email.incorrectPassword":       { en: "Incorrect password.",                            de: "Falsches Passwort.",                                     ru: "Неверный пароль." },
  "profile.email.verificationSent":        { en: "A verification link has been sent to your new email address.", de: "Ein Bestätigungslink wurde an deine neue E-Mail-Adresse gesendet.", ru: "Ссылка для подтверждения отправлена на ваш новый адрес электронной почты." },

  // Password-Tab
  "profile.password.title":     { en: "Change Password",          de: "Passwort ändern",          ru: "Изменить пароль" },
  "profile.password.new":       { en: "New Password",              de: "Neues Passwort",           ru: "Новый пароль" },
  "profile.password.newPh":     { en: "Enter a new password",      de: "Neues Passwort eingeben",  ru: "Введи новый пароль" },
  "profile.password.confirm":   { en: "Confirm New Password",      de: "Neues Passwort bestätigen", ru: "Подтверди новый пароль" },
  "profile.password.confirmPh": { en: "Confirm new password",      de: "Neues Passwort bestätigen", ru: "Подтверди новый пароль" },
  "profile.password.change":    { en: "Change Password",           de: "Passwort ändern",          ru: "Изменить пароль" },
  "profile.password.saving":    { en: "Saving...",                  de: "Wird gespeichert...",      ru: "Сохранение..." },
  "profile.password.fillBothFields": { en: "Please fill in both fields.",             de: "Bitte fülle beide Felder aus.",                ru: "Заполните оба поля." },
  "profile.password.mismatch":       { en: "Passwords do not match.",                 de: "Die Passwörter stimmen nicht überein.",        ru: "Пароли не совпадают." },
  "profile.password.tooShort":       { en: "Password must be at least 6 characters.", de: "Das Passwort muss mindestens 6 Zeichen lang sein.", ru: "Пароль должен содержать не менее 6 символов." },
  "profile.password.updateSuccess":  { en: "Password updated successfully.",          de: "Passwort erfolgreich aktualisiert.",           ru: "Пароль успешно обновлён." },

  // 2FA-Tab
  "profile.twofa.title":      { en: "Two-Factor Authentication", de: "Zwei-Faktor-Authentifizierung", ru: "Двухфакторная аутентификация" },
  "profile.twofa.app":        { en: "Authenticator App",         de: "Authenticator-App",             ru: "Приложение-аутентификатор" },
  "profile.twofa.comingSoon": { en: "Coming soon — we're working on adding two-factor authentication.", de: "Demnächst verfügbar — wir arbeiten an der Zwei-Faktor-Authentifizierung.", ru: "Скоро — мы работаем над добавлением двухфакторной аутентификации." },

  // Sessions-Tab
  "profile.sessions.title":          { en: "Active Sessions",              de: "Aktive Sitzungen",          ru: "Активные сеансы" },
  "profile.sessions.thisDevice":     { en: "This device",                  de: "Dieses Gerät",              ru: "Это устройство" },
  "profile.sessions.currentSession": { en: "Current session · Active now", de: "Aktuelle Sitzung · Jetzt aktiv", ru: "Текущий сеанс · Активен сейчас" },
  "profile.sessions.active":         { en: "Active",                        de: "Aktiv",                     ru: "Активен" },
  "profile.sessions.signOutOthers":  { en: "Sign Out Of All Other Sessions", de: "Von allen anderen Sitzungen abmelden", ru: "Выйти из всех других сеансов" },
  "profile.sessions.signingOut":     { en: "Signing out...",                de: "Wird abgemeldet...",        ru: "Выход..." },
  "profile.sessions.signedOutOthers": { en: "Signed out of all other sessions.", de: "Aus allen anderen Sitzungen abgemeldet.", ru: "Выполнен выход из всех остальных сеансов." },

  // Notifications-Tab
  "profile.notif.title":          { en: "Notifications",       de: "Benachrichtigungen",       ru: "Уведомления" },
  "profile.notif.nearby":         { en: "New Routes Nearby",   de: "Neue Routen in der Nähe",   ru: "Новые маршруты рядом" },
  "profile.notif.nearbyText":     { en: "Get notified about newly recommended routes near you.", de: "Erhalte Benachrichtigungen über neu empfohlene Routen in deiner Nähe.", ru: "Получай уведомления о новых рекомендованных маршрутах поблизости." },
  "profile.notif.reminders":      { en: "Trip Reminders",      de: "Trip-Erinnerungen",        ru: "Напоминания о поездках" },
  "profile.notif.remindersText":  { en: "Get reminders for upcoming planned trips.", de: "Erhalte Erinnerungen für bevorstehende geplante Trips.", ru: "Получай напоминания о предстоящих запланированных поездках." },
  "profile.notif.community":      { en: "Community Updates",   de: "Community-Updates",        ru: "Обновления сообщества" },
  "profile.notif.communityText":  { en: "News and updates from Scenic Routes.", de: "Neuigkeiten und Updates von Scenic Routes.", ru: "Новости и обновления от Scenic Routes." },
  "profile.notif.emailSettings":  { en: "Email Settings",      de: "E-Mail-Einstellungen",     ru: "Настройки почты" },

  // Privacy-Tab
  "profile.privacy.title":     { en: "Privacy & Security", de: "Datenschutz & Sicherheit", ru: "Конфиденциальность и безопасность" },
  "profile.privacy.maps":      { en: "Google Maps",        de: "Google Maps",              ru: "Google Карты" },
  "profile.privacy.mapsText":  { en: "Load maps from Google Maps on route pages. Google may process your IP address and device information.", de: "Lädt Karten von Google Maps auf Routenseiten. Google kann deine IP-Adresse und Geräteinformationen verarbeiten.", ru: "Загружает карты Google Maps на страницах маршрутов. Google может обрабатывать твой IP-адрес и информацию об устройстве." },
  "profile.privacy.track":     { en: "Track Activity",     de: "Aktivität verfolgen",       ru: "Отслеживать активность" },
  "profile.privacy.trackText": { en: "Save your activity for personal statistics.", de: "Speichere deine Aktivität für persönliche Statistiken.", ru: "Сохраняй свою активность для личной статистики." },

  // Support-Tab
  "profile.support.title":     { en: "Support & Feedback",           de: "Support & Feedback",         ru: "Поддержка и отзывы" },
  "profile.support.faq":       { en: "FAQ",                           de: "Häufige Fragen",              ru: "Частые вопросы" },
  "profile.support.contact":   { en: "Contact Us",                    de: "Kontaktiere uns",              ru: "Связаться с нами" },
  "profile.support.tutorials": { en: "Tutorials & Help Articles",     de: "Anleitungen & Hilfeartikel",  ru: "Руководства и справочные статьи" },
  "profile.support.feedback":  { en: "Send Feedback",                 de: "Feedback senden",              ru: "Отправить отзыв" },

  // Support-Tab — Contact/Feedback-Einleitungstexte
  // GEÄNDERT: Verweis auf das Kontaktformular statt nur E-Mail
  "profile.support.contact.intro":  { en: "Have a question or need help? Use our contact form — or email us directly.", de: "Hast du eine Frage oder brauchst Unterstützung? Schreib uns über das Kontaktformular – oder direkt per E-Mail.", ru: "Есть вопрос или нужна помощь? Воспользуйся формой обратной связи — или напиши нам на почту." },
  "profile.support.feedback.intro": { en: "We'd love to hear your feedback, ideas, or bug reports — send them via the form or by email.", de: "Wir freuen uns über dein Feedback, Ideen oder Fehlermeldungen – über das Formular oder per E-Mail.", ru: "Будем рады отзывам, идеям или сообщениям об ошибках — через форму или по email." },
  // NEU: Buttons zum Kontaktformular
  "profile.support.contact.formButton":  { en: "Open contact form",  de: "Zum Kontaktformular", ru: "Открыть форму" },
  "profile.support.feedback.formButton": { en: "Send feedback",      de: "Feedback senden",     ru: "Отправить отзыв" },

  // Support-Tab — FAQ-Einträge (Fragen & Antworten)
  "profile.support.faq.q1": { en: "How do I save a route to “My Trips”?", de: "Wie speichere ich eine Route in „My Trips“?", ru: "Как сохранить маршрут в «My Trips»?" },
  "profile.support.faq.a1": { en: "Open a route and tap the bookmark icon. It will then appear in your “My Trips” section.", de: "Öffne eine Route und tippe auf das Lesezeichen-Symbol. Sie erscheint danach in deinem Bereich „My Trips“.", ru: "Откройте маршрут и нажмите на значок закладки. После этого он появится в разделе «My Trips»." },
  "profile.support.faq.q2": { en: "How do I change my account details?", de: "Wie ändere ich meine Kontodaten?", ru: "Как изменить данные своего аккаунта?" },
  "profile.support.faq.a2": { en: "Go to Settings → Account → Profile, where you can edit your display name, country, and more.", de: "Gehe zu Settings → Account → Profile, dort kannst du deinen Anzeigenamen, dein Land und weitere Angaben bearbeiten.", ru: "Перейдите в Settings → Account → Profile — там можно изменить имя профиля, страну и другие данные." },
  "profile.support.faq.q3": { en: "How do I delete my account?", de: "Wie lösche ich mein Konto?", ru: "Как удалить свой аккаунт?" },
  "profile.support.faq.a3": { en: "In Settings → Account → Profile, you'll find the “Danger Zone” with the option to permanently delete your account.", de: "Unter Settings → Account → Profile findest du im Bereich „Danger Zone“ die Option, dein Konto dauerhaft zu löschen.", ru: "В разделе Settings → Account → Profile, в блоке «Danger Zone», есть опция окончательного удаления аккаунта." },

  // About-Tab
  "profile.about.title":   { en: "About",           de: "Über die App",     ru: "О приложении" },
  "profile.about.version": { en: "Version",         de: "Version",           ru: "Версия" },
  "profile.about.terms":   { en: "Terms of Use",    de: "Nutzungsbedingungen", ru: "Условия использования" },
  "profile.about.privacy": { en: "Privacy Policy",  de: "Datenschutz",       ru: "Политика конфиденциальности" },
  "profile.about.imprint": { en: "Impressum",       de: "Impressum",         ru: "Выходные данные" },

  // Konto-Löschen-Dialog
  "profile.delete.title":        { en: "Delete your account?", de: "Konto löschen?",           ru: "Удалить аккаунт?" },
  "profile.delete.text":         { en: "This will permanently delete your account, saved routes, and profile data. This action cannot be undone.", de: "Dadurch werden dein Konto, deine gespeicherten Routen und Profildaten dauerhaft gelöscht. Diese Aktion kann nicht rückgängig gemacht werden.", ru: "Это безвозвратно удалит твой аккаунт, сохранённые маршруты и данные профиля. Это действие невозможно отменить." },
  "profile.delete.typeConfirm":  { en: "Type DELETE to confirm", de: "Gib DELETE ein, um zu bestätigen", ru: "Введи DELETE для подтверждения" },
  "profile.delete.deleting":     { en: "Deleting…",              de: "Wird gelöscht…",           ru: "Удаление…" },
  "profile.delete.sessionExpired": { en: "Your session has expired. Please log in again.",    de: "Deine Sitzung ist abgelaufen. Bitte melde dich erneut an.", ru: "Сессия истекла. Пожалуйста, войдите снова." },
  "profile.delete.genericError":   { en: "Something went wrong while deleting your account.", de: "Beim Löschen deines Kontos ist ein Fehler aufgetreten.",    ru: "Произошла ошибка при удалении аккаунта." },

  // Profile-Tab — allgemeine Fehler-/Erfolgsmeldungen beim Speichern
  "profile.avatarUploadError": { en: "Error uploading avatar:",       de: "Fehler beim Hochladen des Avatars:", ru: "Ошибка загрузки аватара:" },
  "profile.updateSuccess":     { en: "Profile updated successfully!", de: "Profil erfolgreich aktualisiert!",   ru: "Профиль успешно обновлён!" },

} as const;

export type TranslationKey = keyof typeof translations;