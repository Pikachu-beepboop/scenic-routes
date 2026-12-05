// Russische Texte. Gleiche Keys, Reihenfolge und Abschnitte wie en.ts.
// TypeScript meldet einen Fehler, wenn ein Key fehlt oder zu viel ist.
// Anleitung: siehe lib/i18n/index.ts

import type { Dictionary } from "./index";

export const ru = {

  // ==================== Gemeinsam (alle Seiten): Navigation, Allgemein, Footer ====================

  // Navigation — auf allen Seiten identisch
  "nav.explore":    "Маршруты",
  "nav.about":      "О нас",
  "nav.planTrip":   "Спланировать поездку",
  "nav.myTrips":    "Мои поездки",
  "nav.login":      "Войти",
  "nav.profile":    "Профиль",
  "nav.signOut":    "Выйти",
  "nav.adminPanel": "Панель администратора",
  "nav.navigate":   "Навигация",
  "nav.account":    "Аккаунт",
  "nav.openMenu":      "Открыть меню",
  "nav.scenicRoadAlt": "Живописная дорога",

  // Allgemein
  "common.saveChanges":  "Сохранить изменения",
  "common.saving":       "Сохранение...",
  "common.cancel":       "Отмена",
  "common.theme":        "Тема",
  "common.roleExplorer": "Исследователь живописных маршрутов",
  "common.comingSoon":   "Скоро",
  "common.of":               "из",
  "common.routes":           "маршрутов",

  // Footer-Spalten
  "footer.col.explore": "Исследовать",
  "footer.col.about":   "О нас",
  "footer.col.support": "Поддержка",
  "footer.col.legal":   "Правовая информация",

 "footer.link.allRoutes":        "Все маршруты",
"footer.link.myTrips":          "Мои поездки",
"footer.link.profile":          "Профиль",
"footer.link.travellerPass":    "Пропуск путешественника",
"footer.link.about":            "О нас",
"footer.link.ourTeam":          "Наша команда",
"footer.link.faq":              "Частые вопросы",
"footer.link.contact":          "Контакты",
"footer.link.sendFeedback":     "Отправить отзыв",
"footer.link.termsOfUse":       "Условия использования",
"footer.link.privacyPolicy":    "Политика конфиденциальности",
"footer.link.imprint":          "Выходные данные",

  // NEU: Gemeinsamer Footer (SiteFooter) — Statement und Button
  "footer.headline.line1": "Дорога —",
  "footer.headline.line2": "это и есть цель.",
  "footer.cta":            "Найти следующий маршрут",


  // ==================== Homepage (/) ====================

  // Homepage — Hero
  "home.hero.line1":    "Начни",
  "home.hero.line2":    "своё путешествие",
  "home.hero.subtitle": "Живописные дороги. Скрытые места. Истории, ради которых стоит отправиться в путь.",

  // Homepage — Popular Destinations
  "home.popular.eyebrow":      "Популярные направления",
  "home.popular.headLine1":    "Дороги, созданные",
  "home.popular.headLine2":    "для путешествия",
  "home.popular.viewAll":      "Смотреть все направления",
  "home.popular.fallbackType": "Живописный маршрут",
  "home.popular.fallbackDesc": "Один из самых живописных автомобильных маршрутов мира",

  // Homepage — Route-Planner-Teaser
  "home.planTeaser.kicker":   "Планировщик маршрутов",
  "home.planTeaser.headline": "Из A в B — живописной дорогой",
  "home.planTeaser.subtext":  "Укажите, откуда вы едете и куда направляетесь, — мы покажем живописные маршруты по пути.",
  "home.planTeaser.cta":      "Спланировать поездку",

  // Homepage — Builder
  "home.builder.eyebrow":   "Составь свой маршрут",
  "home.builder.headLine1": "Твоё путешествие,",
  "home.builder.headLine2": "по-своему",
  "home.builder.sub":       "Открой для себя тщательно отобранные живописные маршруты и найди подходящий для следующего приключения.",
  "home.builder.findRoute": "Найти маршрут",

  // Homepage — Destinations Map
  "home.dest.eyebrow": "Направления",
  "home.dest.heading": "Места, которые остаются с тобой",
  "home.dest.sub":     "Исследуй тщательно отобранные регионы по всему миру",

  // Homepage — Features
  "home.features.eyebrow":       "Почему путешествовать со Scenic Routes",
  "home.features.headLine1":     "Создано для",
  "home.features.headLine2":     "дороги впереди",
  "home.features.curated.title": "Тщательно отобрано",
  "home.features.curated.text":  "Маршруты и места, отобранные и исследованные реальными путешественниками.",
  "home.features.detail.title":  "Внимание к деталям",
  "home.features.detail.text":   "Карты, советы и инсайты, которые делают каждую милю приятнее.",
  "home.features.freedom.title": "Создано для свободы",
  "home.features.freedom.text":  "Гибкие планы, которые подстраиваются под твой стиль путешествий.",
  "home.features.stories.title": "Истории, которые вдохновляют",
  "home.features.stories.text":  "Путешествия, гиды и дневники для твоего следующего приключения.",

  // Homepage — Testimonials
  "home.testimonial.quote1": "Каждый поворот вёл к чему-то незабываемому. Scenic Routes превратил поездку в историю.",
  "home.testimonial.role1":  "Путешественница",
  "home.testimonial.quote2": "Я проехал по дорогам всего мира. Scenic Routes показал мне места, которые я никогда бы не нашёл сам.",
  "home.testimonial.role2":  "Автомобильный журналист",
  "home.testimonial.quote3": "Маршруты, тайминг, скрытые жемчужины по пути — всё было безупречно.",
  "home.testimonial.role3":  "Путешественница по миру",

  // Homepage — Footer
  "home.footer.tagline": "Продуманные автопутешествия для тех, кому дорога важна так же, как и пункт назначения",
  "home.footer.rights":  "Все права защищены.",


  // ==================== Explore-Seite (/explore) ====================

  // Explore-Seite — Hero & Suche
  "explore.hero.eyebrow":     "Открывай · Исследуй · Езжай",
  "explore.hero.titleLine1":  "Найди свой",
  "explore.hero.titleLine2":  "идеальный маршрут",
  "explore.hero.sub":         "Ищи среди сотен отобранных живописных маршрутов — с фильтрами по стране и продолжительности.",
  "explore.search.country":       "Страна",
  "explore.search.duration":      "Продолжительность",
  "explore.search.chooseDest":    "Выбери направление",
  "explore.search.chooseDur":     "Выбери продолжительность",
  "explore.search.allCountries":  "Все страны",
  "explore.search.anyDuration":   "Любая продолжительность",
  "explore.search.destAvailable": "направлений доступно",
  "explore.search.durAvailable":  "вариантов продолжительности",
  "explore.search.findRoute":     "Найти маршрут",
  "explore.search.searchCountries": "Поиск стран",

  // Explore-Seite — Ergebnisse & Filter
  "explore.loading":         "Загрузка маршрутов…",
  "explore.routesFound":     "маршрутов найдено",
  "explore.filters":         "Фильтры",
  "explore.resetAll":        "Сбросить всё",
  "explore.terrain":         "Местность",
  "explore.minRating":       "Минимальный рейтинг",
  "explore.country":         "Страна",
  "explore.clearAll":        "Очистить всё",
  "explore.clearFilters":    "Очистить фильтры",
  "explore.noRoutesFound":   "Маршруты не найдены.",
  "explore.tryAdjusting":    "Попробуй изменить фильтры или поискать другое направление.",
  "explore.viewRoute":       "Смотреть маршрут",
  "explore.loadMore":        "Загрузить ещё маршруты",

  // NEU: Explore-Seite (neues Design, Präfix xp) – vorher direkt in app/explore/page.tsx
  // Platzhalter wie {n}, {q}, {a}, {b}, {t} werden in der Seite ersetzt. "months" = 12 Kürzel, durch Komma getrennt.
  "explore.xp.eyebrow": "Маршруты",
  "explore.xp.title1": "Дороги, ради",
  "explore.xp.title2": "которых стоит свернуть",
  "explore.xp.sub": "Отобранные вручную панорамные дороги в Альпах и не только — ради вида из-за руля.",
  "explore.xp.searchPlaceholder": "Дорога, перевал или регион",
  "explore.xp.searchLabel": "Поиск маршрутов",
  "explore.xp.where": "Где",
  "explore.xp.anyCountry": "Любая страна",
  "explore.xp.countriesN": "Стран: {n}",
  "explore.xp.howLong": "Сколько",
  "explore.xp.driveTimeTitle": "Время в пути",
  "explore.xp.driveTimeHint": "Примерное время за рулём, без остановок.",
  "explore.xp.timeAny": "Любое",
  "explore.xp.timeUnder": "До {b}",
  "explore.xp.timeOver": "{a}+",
  "explore.xp.timeRange": "{a} – {b}",
  "explore.xp.est": "≈ {t}",
  "explore.xp.qShort": "< 1 ч",
  "explore.xp.qMorning": "1–2 ч",
  "explore.xp.qHalf": "2–4 ч",
  "explore.xp.qLong": "4 ч +",
  "explore.xp.unitH": "ч",
  "explore.xp.unitMin": "мин",
  "explore.xp.anyLength": "Любая длина",
  "explore.xp.find": "Найти маршруты",
  "explore.xp.hint": "Введите название, чтобы сразу перейти к маршруту, или сузьте поиск по стране и длительности.",
  "explore.xp.statRoutes": "маршрутов",
  "explore.xp.statCountries": "стран",
  "explore.xp.statOpen": "открыто в этом месяце",
  "explore.xp.nowShowing": "На фото",
  "explore.xp.sugRoutes": "Маршруты",
  "explore.xp.sugRegions": "Регионы",
  "explore.xp.sugRoutesCount": "Маршрутов: {n}",
  "explore.xp.sugAll": "Все результаты для «{q}»",
  "explore.xp.sugNone": "Нет маршрута или региона для «{q}».",
  "explore.xp.findCountry": "Найти страну",
  "explore.xp.clear": "Сбросить",
  "explore.xp.showN": "Показать ({n})",
  "explore.xp.allRoutes": "Все маршруты",
  "explore.xp.allRoutesSub": "Сузьте выбор слева или найдите дорогу по названию выше.",
  "explore.xp.sortBy": "Сортировка",
  "explore.xp.sortPopular": "Популярные",
  "explore.xp.sortName": "По названию",
  "explore.xp.sortShort": "Сначала короткие",
  "explore.xp.sortLong": "Сначала длинные",
  "explore.xp.list": "Список",
  "explore.xp.grid": "Сетка",
  "explore.xp.filters": "Фильтры",
  "explore.xp.country": "Страна",
  "explore.xp.moreN": "Ещё {n}",
  "explore.xp.showLess": "Свернуть",
  "explore.xp.driveTime": "Время в пути",
  "explore.xp.anyTime": "Любое",
  "explore.xp.month": "Выберите месяц",
  "explore.xp.anyMonth": "Любой месяц",
  "explore.xp.character": "Характер",
  "explore.xp.resetAll": "Сбросить всё",
  "explore.xp.nRoutes": "Маршрутов: {n}",
  "explore.xp.oneRoute": "1 маршрут",
  "explore.xp.query": "«{q}»",
  "explore.xp.glance": "Коротко",
  "explore.xp.length": "Длина",
  "explore.xp.drive": "Время в пути",
  "explore.xp.elevation": "Набор высоты",
  "explore.xp.season": "Лучший сезон",
  "explore.xp.viewRoute": "Смотреть маршрут",
  "explore.xp.save": "Сохранить",
  "explore.xp.unsave": "Убрать из сохранённых",
  "explore.xp.showing": "{a} из {b}",
  "explore.xp.showMore": "Показать ещё",
  "explore.xp.loading": "Загрузка маршрутов …",
  "explore.xp.empty": "Нет маршрутов с такими фильтрами.",
  "explore.xp.emptySub": "Уберите фильтр или попробуйте другое название.",
  "explore.xp.close": "Закрыть",
  "explore.xp.months": "Янв,Фев,Мар,Апр,Май,Июн,Июл,Авг,Сен,Окт,Ноя,Дек",


  // ==================== Route-Detail-Seite (/routes/[slug]) ====================

  // Quick Facts Bar
  "routeDetail.driveTime":   "Время в пути",
  "routeDetail.distance":    "Расстояние",
  "routeDetail.country":     "Страна",
  "routeDetail.bestSeason":  "Лучший сезон",
  "routeDetail.scenicScore": "Живописность",
  "routeDetail.viewMap":     "Показать карту",
  "routeDetail.rating":      "Рейтинг",

  // Hero
  "routeDetail.scroll": "Прокрутите",
  "routeDetail.back":   "Назад",

  // About the Route
  "routeDetail.aboutRoute":              "О маршруте",
  // {route} wird client-seitig durch den (bereits sprachabhängigen) Routennamen ersetzt
  // (siehe route-detail-page.tsx). So kann die Wortstellung pro Sprache frei gewählt werden.
  "routeDetail.aboutHeadingWithName": "Незабываемое путешествие: {route}",
  "routeDetail.aboutHeadingNoName":   "Незабываемое путешествие",

  // Access & Fees / Driving Notes / Route Insights — Kartentitel
  "routeDetail.accessFeesTitle":     "Доступ и сборы",
  "routeDetail.drivingNotesTitle":   "Заметки о вождении",
  "routeDetail.routeInsightsTitle":  "Информация о маршруте",

  // Access & Fees — Feldbezeichnungen
  "routeDetail.tollFeeLabel":             "Плата / Сбор",
  "routeDetail.accessSeasonLabel":        "Сезон",
  "routeDetail.openingAccessLabel":       "Доступ / Часы",
  "routeDetail.vehicleRestrictionsLabel": "Ограничения для транспорта",
  "routeDetail.closurePeriodLabel":       "Период закрытия",

  // Driving Notes / Route Insights — Feldbezeichnungen
  "routeDetail.roadSurfaceLabel":    "Дорожное покрытие",
  "routeDetail.difficultyLabel":     "Сложность",
  "routeDetail.trafficLabel":        "Трафик",
  "routeDetail.fuelServicesLabel":   "Заправки / Сервис",
  "routeDetail.elevationGainLabel":  "Набор высоты",
  "routeDetail.weatherAdviceLabel":  "Погодные рекомендации",

  // Must-See Stops
  "routeDetail.mustSeeStops": "Обязательные остановки",

  // Route Overview / Karte
  "routeDetail.routeWord":       "Маршрут",
  "routeDetail.overviewWord":    "Обзор",
  "routeDetail.oneWay":          "В одну сторону",
  "routeDetail.viewRoute":       "Смотреть маршрут",
  "routeDetail.navigationLabel": "Навигация",


  // ==================== Plan-Seite (/plan) ====================

  "plan.eyebrow": "Планировщик маршрутов",
  "plan.title":   "Спланировать поездку",
  "plan.sub":     "Укажите начало и конец пути — мы покажем живописные маршруты по дороге и превратим ваш выбор в поездку.",
  "plan.back":    "На главную",

  // Eingabeformular
  "plan.form.title":            "Куда вы едете?",
  "plan.form.start":            "Начало",
  "plan.form.end":              "Пункт назначения",
  "plan.form.startPlaceholder": "напр. Мюнхен, Германия",
  "plan.form.endPlaceholder":   "напр. Венеция, Италия",
  "plan.form.calculate":        "Рассчитать маршрут",
  "plan.form.calculating":      "Расчёт...",
  "plan.consentHint":           "Включите Google Maps ниже, чтобы искать места и строить маршруты.",

  // Karte & Zusammenfassung
  "plan.map.title":      "Ваш маршрут",
  "plan.map.empty":      "Укажите начало и конец, чтобы увидеть маршрут на карте.",
  "plan.map.distance":   "Общее расстояние",
  "plan.map.duration":   "Время в пути",

  // Treffer-Liste
  "plan.matches.title":    "Живописные маршруты по пути",
  "plan.matches.subtitle": "Маршруты, ради которых стоит сделать крюк, — по фактическому дополнительному времени в пути.",
  "plan.matches.count":    "найдено: {n}",
  "plan.matches.selected": "выбрано: {n}",
  "plan.matches.none":     "На этом пути нет подходящих маршрутов. Попробуйте изменить начало или конец.",
  "plan.matches.noneWithin": "Ни один маршрут не укладывается в +{pct}% времени. Сдвиньте ползунок, чтобы разрешить больший крюк.",
  "plan.matches.skipped":  "У {n} маршрутов пока нет координат, они не участвуют в подборе.",
  "plan.matches.scoring":  "Считаем крюк для {n} вариантов...",

  // Umweg-Regler
  "plan.detour.label": "Допустимое дополнительное время в пути",
  "plan.detour.hint":  "Время крюка считается один раз на маршрут — ползунок только заново фильтрует и не шлёт новых запросов.",
  "plan.detour.badge": "Крюк +{time} (+{pct}%)",
  "plan.detour.none":  "Почти по пути",
  "plan.detour.unknown": "Крюк неизвестен",
  "plan.select":           "Добавить",
  "plan.selected":         "Добавлено",

  // Speichern
  "plan.save":        "Сохранить как поездку",
  "plan.saving":      "Сохранение...",
  "plan.saveHint":    "Выберите хотя бы один маршрут, чтобы сохранить поездку.",

  // Fehler
  "plan.error.missingInput": "Пожалуйста, укажите начало и конец пути.",
  "plan.error.directions":   "Не удалось проложить маршрут между этими точками.",
  "plan.error.maps":         "Картографический сервис сейчас недоступен. Попробуйте позже.",
  "plan.error.save":         "Не удалось сохранить поездку. Попробуйте ещё раз.",


  // ==================== Trip Builder (/trip) ====================

  "trip.eyebrow":        "Конструктор поездки",
  "trip.titlePlaceholder": "Назовите поездку",
  "trip.day":            "День",
  "trip.addDay":         "Добавить день",
  "trip.removeDay":      "Удалить день",
  "trip.removeStop":     "Удалить маршрут",
  "trip.moveUp":         "Вверх",
  "trip.moveDown":       "Вниз",
  "trip.emptyDay":       "На этот день пока нет маршрутов — перетащите сюда.",
  "trip.stats.days":     "Дней",
  "trip.stats.routes":   "Маршрутов",
  "trip.backToTrips":    "Назад к моим поездкам",
  "trip.addMoreRoutes":  "Добавить ещё маршруты",

  // Autosave-Hinweis
  "trip.saved.saving":     "Сохранение...",
  "trip.saved.justNow":    "Сохранено только что",
  "trip.saved.minutesAgo": "Сохранено {n} мин назад",
  "trip.saved.hoursAgo":   "Сохранено {n} ч назад",
  "trip.saved.error":      "Не удалось сохранить — повторим при следующем изменении",

  // Lade-/Fehlerzustände
  "trip.loading":       "Загрузка поездки...",
  "trip.notFound":      "Такой поездки нет или она принадлежит другому аккаунту.",
  "trip.signInTitle":   "Войдите, чтобы открыть поездку",

  // Ganzen Trip löschen (Issue #32) — Builder und /my-trips
  "trip.delete":             "Удалить поездку",
  "trip.deleteConfirmTitle": "Удалить эту поездку?",
  "trip.deleteConfirmText":  "«{title}» будет удалена навсегда вместе со всеми днями и маршрутами. Это действие нельзя отменить.",
  "trip.deleteConfirm":      "Удалить",
  "trip.deleteCancel":       "Отмена",
  "trip.deleting":           "Удаление...",
  "trip.deleteError":        "Не удалось удалить поездку. Попробуйте ещё раз.",


  // ==================== My Trips (/my-trips) ====================

  // My-Trips-Seite
  "mytrips.eyebrow":         "Твоя коллекция",
  "mytrips.h1":              "Мои поездки",
  "mytrips.subtitle":        "Путешествия, которые ты решил(а) сохранить. Возвращайся к любимым живописным маршрутам и планируй следующее приключение.",
  "mytrips.stats.saved":     "Сохранённые маршруты",
  "mytrips.stats.countries": "Стран",
  "mytrips.savedTitle":      "Твои сохранённые живописные маршруты",
  "mytrips.savedSuffix":     "сохранено",

  "mytrips.empty.signInTitle": "Войди, чтобы создать свою коллекцию.",
  "mytrips.empty.signInText":  "Создай аккаунт и сохраняй живописные маршруты, которые хочешь проехать позже.",
  "mytrips.empty.loginBtn":    "Войти →",
  "mytrips.empty.noRoutesTitle": "Пока нет сохранённых маршрутов.",
  "mytrips.empty.noRoutesText":  "Просмотри коллекцию и сохрани маршруты, которые тебя вдохновляют.",
  "mytrips.empty.exploreBtn":    "Смотреть маршруты →",

  "mytrips.openRoute":       "Открыть маршрут",
  "mytrips.removeFromSaved": "Удалить из сохранённых",
  "mytrips.remove":          "Удалить",
  "mytrips.loadMore":        "Загрузить ещё маршруты",
  "mytrips.showing":         "Показано",

  // Geplante Trips
  "mytrips.planned.title":     "Ваши запланированные поездки",
  "mytrips.planned.empty":     "Вы ещё не спланировали поездку.",
  "mytrips.planned.emptyText": "Укажите начало и конец в планировщике и превратите живописные маршруты по пути в поездку.",
  "mytrips.planned.cta":       "Спланировать поездку →",
  "mytrips.planned.days":      "дн.",
  "mytrips.planned.routes":    "маршр.",
  "mytrips.planned.open":      "Открыть поездку",
  "mytrips.planned.error":     "Не удалось загрузить поездки.",
  "mytrips.planned.errorText": "Сохранённые поездки не потеряны — это лишь ошибка загрузки. Попробуйте ещё раз.",
  "mytrips.planned.retry":     "Повторить",
  // Umschalter in der Hero-Karte (Issue #32) — sie ist die einzige Trip-Liste
  "mytrips.tabs.saved":        "Сохранённые маршруты",
  "mytrips.tabs.trips":        "Поездки",


  // ==================== About-Seite (/about) ====================

  // About-Seite — Hero
  "about.eyebrow":     "О нас",
  "about.h1.line1":    "Создано любителями дорог,",
  "about.h1.emphasis": "для любителей дорог.",
  "about.hero.sub":    "Мы создали Scenic Routes, потому что устали от GPS-приложений, ведущих нас по автомагистралям. Каждая поездка должна ощущаться как приключение — мы наносим на карту дороги, ради которых хочется остановиться и просто смотреть.",
  "about.hero.explore":  "Смотреть маршруты",
  "about.hero.sayHello": "Написать нам",

  // About-Seite — Stats
  "about.stats.routes":      "Отобранных маршрутов",
  "about.stats.countries":   "Стран",
  "about.stats.travellers":  "Путешественников",
  "about.stats.continents":  "Континентов",

  // About-Seite — Values
  "about.values.eyebrow":    "Во что мы верим",
  "about.values.heading1":   "Три принципа",
  "about.values.heading2":   "которые нас направляют.",
  "about.values.v1.title":   "Притормози",
  "about.values.v1.text":    "Самый быстрый маршрут редко бывает лучшим. Мы ценим дороги, на которых хочется остановиться, вдохнуть полной грудью и задержаться подольше.",
  "about.values.v2.title":   "Отклонись от плана",
  "about.values.v2.text":    "В каждом отличном автопутешествии есть незапланированный крюк. Мы создаём инструменты, которые помогают находить такие моменты, а не избегать их.",
  "about.values.v3.title":   "Оставь место лучше",
  "about.values.v3.text":    "Мы показываем только маршруты, где путешественникам рады, а природу уважают. Красивые дороги заслуживают бережных гостей.",

  // About-Seite — Mission
  "about.mission.eyebrow":  "Наша миссия",
  "about.mission.heading1": "Каждая дорога рассказывает",
  "about.mission.heading2": "свою историю.",
  "about.mission.p1":       "Мы верим, что лучшие путешествия случаются на дорогах, которые не оптимизированы под скорость.",
  "about.mission.p2":       "— это подобранная коллекция самых захватывающих дорог мира: каждая выбрана людьми, которые понимают, что путь и есть цель.",
  "about.mission.p3":       "От альпийских перевалов до прибрежных серпантинов — мы наносим на карту дороги, которые дарят любопытным путешественникам моменты, непостижимые для навигатора.",

  // About-Seite — Team
  "about.team.eyebrow":    "Команда",
  "about.team.heading1":   "Люди, стоящие",
  "about.team.heading2":   "за этими дорогами.",
  "about.team.sub":        "Небольшая команда увлечённых водителей, дизайнеров и инженеров, создающих инструмент, о котором мы всегда мечтали.",
  "about.team.role1":      "Сооснователь и продукт",
  "about.team.bio1":       "Автопутешественник в душе. Создал Scenic Routes, потому что каждая отличная дорога заслуживает быть открытой.",
  "about.team.role2":      "Сооснователь и разработка",
  "about.team.bio2":       "Технический мозг проекта. Создаёт каждую функцию с нуля и следит, чтобы всё работало без сбоев.",
  "about.team.role3":      "Руководитель дизайна",
  "about.team.bio3":       "Следит, чтобы каждый пиксель был на своём месте. Превращает сложные идеи в чистые, красивые интерфейсы.",
  "about.team.smallTeam":  "Маленькая команда с большой страстью к дороге.",
  "about.team.joinTeam":   "Присоединиться к команде",

  // About-Seite — CTA
  "about.cta.eyebrow":       "Готовы исследовать?",
  "about.cta.heading1":      "Твоё следующее большое",
  "about.cta.heading2":      "автопутешествие начинается здесь.",
  "about.cta.sub":           "Сотни отобранных маршрутов. Бескрайняя открытая дорога.",
  "about.cta.browseRoutes":  "Смотреть маршруты",
  "about.cta.createAccount": "Создать аккаунт",


  // ==================== Login-Seite (/login) ====================

  // Back-Link (abhängig vom redirect-Ziel)
  "login.back.explore":  "← Назад к маршрутам",
  "login.back.myTrips":  "← Назад к моим поездкам",
  "login.back.route":    "← Назад к маршруту",
  "login.back.about":    "← Назад к разделу «О нас»",
  "login.back.home":     "← Назад на главную",
  "login.back.default":  "← Назад",

  // Eyebrow & Hero-Text
  "login.eyebrow":    "Доступ для участников",
  "login.h1.line1":   "Дороги, которые",
  "login.h1.line2":   "стоит запомнить",
  "login.sub":        "Войди, чтобы сохранять любимые маршруты, создавать индивидуальные путешествия и открывать скрытые направления по всему миру",

  // Features (linke Spalte)
  "login.feat1.title": "Сохраняй маршруты",
  "login.feat1.text":  "Добавляй любой маршрут в закладки и получай к нему доступ в любое время и в любом месте",
  "login.feat2.title": "Создавай собственные поездки",
  "login.feat2.text":  "Легко планируй и настраивай многодневные автопутешествия",
  "login.feat3.title": "Находи скрытые жемчужины",
  "login.feat3.text":  "Эксклюзивные места и советы инсайдеров только для участников",

  // Tabs
  "login.tab.signIn":       "Войти",
  "login.tab.createAccount": "Создать аккаунт",

  // Formulartitel
  "login.form.welcomeTitle": "С возвращением",
  "login.form.welcomeSub":   "Войди, чтобы продолжить своё путешествие",
  "login.form.joinTitle":    "Присоединяйся к путешествию",
  "login.form.joinSub":      "Создай бесплатный аккаунт уже сегодня",
  "login.form.resetTitle":   "Сброс пароля.",
  "login.form.resetSub":     "Введи свой email, и мы отправим тебе ссылку для сброса пароля",

  // Google-Button
  "login.google.continue": "Продолжить с Google",
  "login.google.loading":  "Загрузка входа через Google...",
  "login.google.notReady": "Вход через Google ещё не готов, попробуй ещё раз через секунду.",

  // Divider
  "login.divider.or": "или",

  // Platzhalter
  "login.placeholder.fullName": "Полное имя",
  "login.placeholder.email":    "Адрес электронной почты",
  "login.placeholder.password": "Пароль",

  // Passwort vergessen
  "login.forgotPassword": "Забыл(а) пароль?",
  "login.error.enterEmailFirst": "Сначала введи свой адрес электронной почты.",

  // Submit-Buttons
  "login.submit.signIn":        "Войти",
  "login.submit.createAccount": "Создать аккаунт",
  "login.submit.loading":       "Загрузка...",
  "login.submit.sendResetLink": "Отправить ссылку для сброса",
  "login.submit.sending":       "Отправка...",

  // Wechsel-Links
  "login.switch.noAccount":    "Нет аккаунта?",
  "login.switch.signUp":       "Зарегистрироваться",
  "login.switch.haveAccount":  "Уже есть аккаунт?",
  "login.switch.signIn":       "Войти",
  "login.switch.backToSignIn": "← Назад ко входу",

  // Erfolgsmeldungen
  "login.success.welcomeBack": "С возвращением!",
  "login.error.emailInUse":    "Этот email уже используется. Пожалуйста, войди в систему.",
  // NEU: Pflichtfelder und verständliche Fehlermeldungen (statt Supabase-Originaltext)
  "login.error.nameRequired":     "Пожалуйста, введи своё имя.",
  "login.error.emailRequired":    "Пожалуйста, введи адрес электронной почты.",
  "login.error.emailInvalid":     "Похоже, адрес электронной почты указан неверно.",
  "login.error.passwordRequired": "Пожалуйста, введи пароль.",
  "login.error.passwordTooShort": "Пароль должен содержать не менее 6 символов.",
  "login.error.invalidCredentials": "Неверный email или пароль.",
  "login.error.emailNotConfirmed": "Сначала подтверди email — мы отправили тебе ссылку.",
  "login.error.rateLimited":      "Слишком много попыток. Подожди немного и попробуй снова.",
  "login.error.generic":          "Что-то пошло не так. Попробуй ещё раз.",
  "login.passwordHint":           "Не менее 6 символов",

  // Bestätigungs-/Reset-Screen nach Registrierung
  "login.confirm.checkEmailTitle":   "Проверь свою почту",
  "login.confirm.confirmEmailTitle": "Подтверди свою почту",
  "login.confirm.resetSentText":     "Мы отправили ссылку для сброса пароля на",
  "login.confirm.confirmSentText":   "Мы отправили ссылку для подтверждения на",
  "login.confirm.checkInbox":        "Пожалуйста, проверь почту, чтобы продолжить.",
  "login.confirm.backToSignIn":      "Назад ко входу",

  // NEU: Zustimmung zu den Nutzungsbedingungen bei der Registrierung
  "login.terms.before":      "Я принимаю ",
  "login.terms.termsLink":   "Условия использования",
  "login.terms.middle":      " и ознакомился(-ась) с ",
  "login.terms.privacyLink": "Политикой конфиденциальности",
  "login.terms.after":       ".",
  "login.terms.required":    "Пожалуйста, прими Условия использования, чтобы создать аккаунт.",
  // GEÄNDERT: ohne "Neu hier?" – der Hinweis steht jetzt bei Anmelden und Registrieren unter dem Google-Button
  "login.terms.googleBefore": "Продолжая через Google, ты принимаешь ",
  "login.terms.googleMiddle": " и подтверждаешь, что ознакомился(-ась) с ",
  "login.terms.googleAfter":  ".",


  // ==================== Kontaktseite (/contact) ====================

  // NEU: Kontaktseite (/contact)
  "contact.title":          "Контакты",
  "contact.intro":          "Вопросы, отзывы или юридический вопрос? Напиши нам — обычно мы отвечаем в течение 1–2 рабочих дней.",
  "contact.emailAlt":       "Также можно написать нам напрямую на",
  "contact.field.name":     "Имя",
  "contact.field.email":    "Email",
  "contact.field.topic":    "Тема",
  "contact.field.message":  "Сообщение",
  "contact.topic.general":  "Общий вопрос",
  "contact.topic.feedback": "Отзывы и идеи",
  "contact.topic.privacy":  "Конфиденциальность / мои данные",
  "contact.topic.legal":    "Правовой вопрос / пожаловаться на контент",
  "contact.placeholder.message": "Чем мы можем помочь?",
  "contact.privacyNote.before": "Мы используем твои данные только для ответа на запрос. Подробнее — в нашей ",
  "contact.privacyNote.link":   "Политике конфиденциальности",
  "contact.submit":         "Отправить сообщение",
  "contact.sending":        "Отправка…",
  "contact.success.title":  "Спасибо!",
  "contact.success.text":   "Сообщение получено. Мы ответим по email как можно скорее.",
  "contact.success.again":  "Отправить ещё одно сообщение",
  "contact.error.name":     "Пожалуйста, укажи имя.",
  "contact.error.email":    "Пожалуйста, укажи корректный email.",
  "contact.error.message":  "Пожалуйста, напиши не менее 10 символов.",
  "contact.error.rateLimited": "Ты отправил(-а) несколько сообщений за короткое время. Попробуй позже или напиши нам на email.",
  "contact.error.generic":  "Не удалось отправить. Попробуй ещё раз или напиши нам на email.",
  "contact.dsa.title":      "Единая контактная точка (DSA)",
  "contact.dsa.text":       "Эта форма и указанный выше email — наша единая контактная точка для пользователей и органов власти согласно ст. 11 и 12 Digital Services Act. Языки: немецкий, английский.",


  // ==================== Profil-Seite (/profile) inkl. Einstellungen ====================

  // Preferences-Seite / Preferences-Tab im Profil
  "prefs.title":        "Настройки",
  "prefs.subtitle":     "Единицы измерения, язык, стиль карты и рекомендации.",
  "prefs.distanceUnit": "Единица расстояния",
  "prefs.language":     "Язык",
  "prefs.startPage":    "Начальная страница",
  "prefs.mapStyle":     "Стиль карты по умолчанию",
  "prefs.km":           "Километры",
  "prefs.mi":           "Мили",
  "prefs.scenic":       "Живописный",
  "prefs.satellite":    "Спутник",

  // Subtab-Überschriften (Titel + Untertitel im Header der Megacard)
  "profile.subtab.profile.title":         "Профиль",
  "profile.subtab.profile.subtitle":      "Управляй своей личной информацией.",
  "profile.subtab.pass.title":            "Паспорт Путешественника",
  "profile.subtab.pass.subtitle":         "Твой цифровой паспорт — штампы, маршруты и личность.",
  "profile.subtab.email.title":           "Адрес электронной почты",
  "profile.subtab.email.subtitle":        "Управляй адресом электронной почты своего аккаунта.",
  "profile.subtab.password.title":        "Пароль",
  "profile.subtab.password.subtitle":     "Измени пароль для входа.",
  "profile.subtab.twofa.title":           "Двухфакторная аутентификация",
  "profile.subtab.twofa.subtitle":        "Добавь дополнительный уровень безопасности своему аккаунту.",
  "profile.subtab.sessions.title":        "Сеансы",
  "profile.subtab.sessions.subtitle":     "Смотри, где ты вошёл(а) в систему, и управляй активными сеансами.",
  "profile.subtab.notifications.title":   "Уведомления",
  "profile.subtab.notifications.subtitle": "Выбери, о чём ты хочешь получать уведомления.",
  "profile.subtab.privacy.title":         "Конфиденциальность",
  "profile.subtab.privacy.subtitle":      "Управляй своей видимостью и данными.",
  "profile.subtab.support.title":         "Поддержка и отзывы",
  "profile.subtab.support.subtitle":      "Получи помощь или отправь нам отзыв.",
  "profile.subtab.about.title":           "О приложении",
  "profile.subtab.about.subtitle":        "Версия, правовая информация и сведения о приложении.",

  // Profile-Avatar
  "profile.avatar.change": "Изменить фото",
  "profile.avatar.upload": "Загрузить фото",
  "profile.avatar.remove": "Удалить фото",
  "profile.avatar.confirmRemove": "Удалить текущее фото?",
  "profile.avatar.cancel": "Отмена",
  "profile.avatar.save": "Сохранить",
  "profile.avatar.adjust": "Настройте фото",
  "profile.avatar.uploadError": "Не удалось загрузить фото",
  "profile.avatar.removeError": "Не удалось удалить фото",


  // Sub-Navigation (Sidebar / mobile Tab-Leiste)
  "profile.nav.settings":     "Настройки",
  "profile.nav.account":      "Аккаунт",
  "profile.nav.security":     "Безопасность",
  "profile.nav.more":         "Ещё",
  "profile.nav.emailShort":   "Почта",
  "profile.nav.passwordShort": "Пароль",
  "profile.nav.twofaShort":   "2FA",
  "profile.nav.sessionsShort": "Сеансы",
  "profile.nav.passShort":    "Паспорт",
  "profile.nav.notificationsShort": "Уведомления",
  "profile.nav.privacyShort": "Конфиденциальность",
  "profile.nav.supportShort": "Поддержка",
  "profile.nav.aboutShort":   "О нас",
  "profile.nav.myTrips":      "Мои поездки",

  // Mobile-Menü-Abschnitte
  "profile.mobile.navigate": "Навигация",
  "profile.mobile.account":  "Аккаунт",
  "profile.mobile.security": "Безопасность",
  "profile.mobile.more":     "Ещё",

  // Save-Button
  "profile.save.saving": "Сохранение...",

  // Profile-Info-Karte
  "profile.info.title":         "Информация профиля",
  "profile.info.displayName":   "Отображаемое имя",
  "profile.info.displayNamePh": "Твоё отображаемое имя",
  "profile.info.username":      "Имя пользователя",
  "profile.info.usernamePh":    "Твоё имя пользователя",
  "profile.info.country":       "Страна",
  "profile.info.selectCountry": "Выбери страну",
  // NEU: Land-Auswahl im Profil – „keine Angabe“ statt „Alle Länder“ und übersetzte Leer-Meldung
  "profile.info.noCountry":         "Не указано",
  "profile.info.noCountriesFound":  "Страны не найдены",
  "profile.info.city":          "Твой Город",
  "profile.info.aboutYou":      "О Cебе",
  "profile.info.aboutYouPh":    "Люблю горы. Увлекаюсь живописными дорогами.",
  "profile.info.memberSince":   "Участник с",

  // Traveller-Stats-Karte
  "profile.stats.title":     "Статистика путешественника",
  "profile.stats.trips":     "Поездки",
  "profile.stats.countries": "Страны",
  "profile.stats.saved":     "Сохранённые маршруты",
  "profile.stats.distance":  "Пройденное расстояние",

  // Profile-Completion-Karte
  "profile.completion.title":       "Заполненность профиля",
  "profile.completion.hint":        "Заполни профиль, чтобы открыть значки и персонализировать свой опыт.",
  "profile.completion.addPhoto":    "Добавить фото профиля",
  "profile.completion.addAbout":    "Добавить информацию о себе",
  "profile.completion.addCountry":  "Добавить страну",
  "profile.completion.connectEmail": "Подтвердить email",
  "profile.completion.setPreferences": "Настроить параметры",

  // Traveller-Pass-Mini-Karte
  "profile.passMini.title": "Паспорт Путешественника",
  "profile.passMini.sub":   "Твой паспорт для путешествий по миру.",
  "profile.passMini.active": "Активен",
  "profile.passMini.view":  "Посмотреть мой паспорт",

  // Traveller Pass — Coming-Soon-Overlay (Feature noch nicht fertig, siehe TravellerPass.tsx)
  "profile.pass.comingSoonTitle": "Пропуск путешественника скоро появится",
  "profile.pass.comingSoonText":  "Мы вносим последние штрихи в ваш цифровой паспорт. Загляните позже.",

  // Danger Zone
  "profile.danger.title":  "Опасная зона",
  "profile.danger.text":   "Безвозвратно удали свой аккаунт и все данные. Это действие невозможно отменить.",
  "profile.danger.delete": "Удалить аккаунт",

  // Email-Tab
  "profile.email.current":    "Текущий адрес электронной почты",
  "profile.email.verified":   "Подтверждён",
  "profile.email.unverified": "Не подтверждён",
  "profile.email.newTitle":   "Новый адрес электронной почты",
  "profile.email.newPh":      "Введи новый адрес электронной почты",
  "profile.email.confirmTitle": "Подтверди паролем",
  "profile.email.confirmPh":  "Введи текущий пароль",
  "profile.email.info":       "Мы отправим ссылку для подтверждения на твой новый адрес электронной почты.",
  "profile.email.change":     "Изменить почту",
  "profile.email.sending":    "Отправка...",
  "profile.email.currentPasswordRequired": "Введите текущий пароль для подтверждения.",
  "profile.email.newEmailRequired":        "Введите новый адрес электронной почты.",
  "profile.email.incorrectPassword":       "Неверный пароль.",
  "profile.email.verificationSent":        "Ссылка для подтверждения отправлена на ваш новый адрес электронной почты.",

  // Password-Tab
  "profile.password.title":     "Изменить пароль",
  "profile.password.new":       "Новый пароль",
  "profile.password.newPh":     "Введи новый пароль",
  "profile.password.confirm":   "Подтверди новый пароль",
  "profile.password.confirmPh": "Подтверди новый пароль",
  "profile.password.change":    "Изменить пароль",
  "profile.password.saving":    "Сохранение...",
  "profile.password.fillBothFields": "Заполните оба поля.",
  "profile.password.mismatch":       "Пароли не совпадают.",
  "profile.password.tooShort":       "Пароль должен содержать не менее 6 символов.",
  "profile.password.updateSuccess":  "Пароль успешно обновлён.",

  // 2FA-Tab
  "profile.twofa.title":      "Двухфакторная аутентификация",
  "profile.twofa.app":        "Приложение-аутентификатор",
  "profile.twofa.comingSoon": "Скоро — мы работаем над добавлением двухфакторной аутентификации.",

  // Sessions-Tab
  "profile.sessions.title":          "Активные сеансы",
  "profile.sessions.thisDevice":     "Это устройство",
  "profile.sessions.currentSession": "Текущий сеанс · Активен сейчас",
  "profile.sessions.active":         "Активен",
  "profile.sessions.signOutOthers":  "Выйти из всех других сеансов",
  "profile.sessions.signingOut":     "Выход...",
  "profile.sessions.signedOutOthers": "Выполнен выход из всех остальных сеансов.",

  // Notifications-Tab
  "profile.notif.title":          "Уведомления",
  "profile.notif.nearby":         "Новые маршруты рядом",
  "profile.notif.nearbyText":     "Получай уведомления о новых рекомендованных маршрутах поблизости.",
  "profile.notif.reminders":      "Напоминания о поездках",
  "profile.notif.remindersText":  "Получай напоминания о предстоящих запланированных поездках.",
  "profile.notif.community":      "Обновления сообщества",
  "profile.notif.communityText":  "Новости и обновления от Scenic Routes.",
  "profile.notif.emailSettings":  "Настройки почты",

  // Privacy-Tab
  "profile.privacy.title":     "Конфиденциальность и безопасность",
  "profile.privacy.maps":      "Google Карты",
  "profile.privacy.mapsText":  "Загружает карты Google Maps на страницах маршрутов. Google может обрабатывать твой IP-адрес и информацию об устройстве.",
  "profile.privacy.track":     "Отслеживать активность",
  "profile.privacy.trackText": "Сохраняй свою активность для личной статистики.",

  // Support-Tab
  "profile.support.title":     "Поддержка и отзывы",
  "profile.support.faq":       "Частые вопросы",
  "profile.support.contact":   "Связаться с нами",
  "profile.support.tutorials": "Руководства и справочные статьи",
  "profile.support.feedback":  "Отправить отзыв",

  // Support-Tab — Contact/Feedback-Einleitungstexte
  // GEÄNDERT: Verweis auf das Kontaktformular statt nur E-Mail
  "profile.support.contact.intro":  "Есть вопрос или нужна помощь? Воспользуйся формой обратной связи — или напиши нам на почту.",
  "profile.support.feedback.intro": "Будем рады отзывам, идеям или сообщениям об ошибках — через форму или по email.",
  // NEU: Buttons zum Kontaktformular
  "profile.support.contact.formButton":  "Открыть форму",
  "profile.support.feedback.formButton": "Отправить отзыв",

  // Support-Tab — FAQ-Einträge (Fragen & Antworten)
  "profile.support.faq.q1": "Как сохранить маршрут в «My Trips»?",
  "profile.support.faq.a1": "Откройте маршрут и нажмите на значок закладки. После этого он появится в разделе «My Trips».",
  "profile.support.faq.q2": "Как изменить данные своего аккаунта?",
  "profile.support.faq.a2": "Перейдите в Settings → Account → Profile — там можно изменить имя профиля, страну и другие данные.",
  "profile.support.faq.q3": "Как удалить свой аккаунт?",
  "profile.support.faq.a3": "В разделе Settings → Account → Profile, в блоке «Danger Zone», есть опция окончательного удаления аккаунта.",

  // About-Tab
  "profile.about.title":   "О приложении",
  "profile.about.version": "Версия",
  "profile.about.terms":   "Условия использования",
  "profile.about.privacy": "Политика конфиденциальности",
  "profile.about.imprint": "Выходные данные",

  // Konto-Löschen-Dialog
  "profile.delete.title":        "Удалить аккаунт?",
  "profile.delete.text":         "Это безвозвратно удалит твой аккаунт, сохранённые маршруты и данные профиля. Это действие невозможно отменить.",
  "profile.delete.typeConfirm":  "Введи DELETE для подтверждения",
  "profile.delete.deleting":     "Удаление…",
  "profile.delete.sessionExpired": "Сессия истекла. Пожалуйста, войдите снова.",
  "profile.delete.genericError":   "Произошла ошибка при удалении аккаунта.",

  // Profile-Tab — allgemeine Fehler-/Erfolgsmeldungen beim Speichern
  "profile.avatarUploadError": "Ошибка загрузки аватара:",
  "profile.updateSuccess":     "Профиль успешно обновлён!",

  // ==================== SEO: Seitentitel und Beschreibungen (Metadaten, Issue #40) ====================
  // Server-seitig über translate() in lib/seo.ts bzw. lib/routeSeo.ts. Titel ohne " | Scenic Routes"
  // (ergänzt das Title-Template), ausser seo.home.title. {title} wird ersetzt.
  "seo.home.title": "Scenic Routes – самые красивые автомобильные маршруты мира",
  "seo.home.description": "Откройте для себя самые захватывающие автомобильные маршруты мира – альпийские перевалы, прибрежные дороги и живописные трассы с картами, главными достопримечательностями и советами для путешествий.",
  "seo.ogAlt": "Scenic Routes – самые красивые автомобильные маршруты мира",
  "seo.explore.title": "Живописные автомобильные маршруты",
  "seo.explore.description": "Живописные маршруты по всему миру – фильтруйте альпийские перевалы, прибрежные дороги и автопутешествия по стране, длительности и пейзажу.",
  "seo.plan.title": "Спланируйте автопутешествие",
  "seo.plan.description": "Спланируйте автопутешествие по самым живописным дорогам мира – объединяйте перевалы, прибрежные трассы и остановки в собственный маршрут.",
  "seo.about.title": "О нас",
  "seo.about.description": "История Scenic Routes: тщательно отобранная коллекция самых красивых дорог мира от людей, которые любят водить.",
  "seo.contact.title": "Контакты",
  "seo.contact.description": "Свяжитесь с командой Scenic Routes – вопросы, отзывы, предложения маршрутов или запросы прессы.",
  "seo.support.title": "Поддержка",
  "seo.support.description": "Помощь и ответы по Scenic Routes – ваш аккаунт, сохранённые маршруты и планирование поездок.",
  "seo.login.title": "Вход",
  "seo.login.description": "Войдите или создайте аккаунт Scenic Routes.",
  "seo.myTrips.title": "Мои поездки",
  "seo.myTrips.description": "Ваши сохранённые маршруты и запланированные автопутешествия.",
  "seo.profile.title": "Профиль",
  "seo.profile.description": "Управляйте профилем и настройками Scenic Routes.",
  "seo.resetPassword.title": "Сброс пароля",
  "seo.resetPassword.description": "Задайте новый пароль для аккаунта Scenic Routes.",
  "seo.trip.title": "Планировщик поездки",
  "seo.trip.description": "Составляйте и редактируйте автопутешествие по дням.",
  "seo.route.fallbackDescription": "{title} – живописный автомобильный маршрут с картой, главными достопримечательностями, лучшим сезоном и практическими советами.",
  "seo.route.notFound": "Маршрут не найден",

} satisfies Dictionary;
