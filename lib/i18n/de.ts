// Deutsche Texte. Gleiche Keys, Reihenfolge und Abschnitte wie en.ts.
// TypeScript meldet einen Fehler, wenn ein Key fehlt oder zu viel ist.
// Anleitung: siehe lib/i18n/index.ts

import type { Dictionary } from "./index";

export const de = {

  // ==================== Gemeinsam (alle Seiten): Navigation, Allgemein, Footer ====================

  // Navigation — auf allen Seiten identisch
  "nav.explore":    "Routen entdecken",
  "nav.about":      "Über uns",
  "nav.planTrip":   "Route planen",
  "nav.myTrips":    "Meine Trips",
  "nav.login":      "Anmelden",
  "nav.profile":    "Profil",
  "nav.signOut":    "Abmelden",
  "nav.adminPanel": "Admin-Bereich",
  "nav.navigate":   "Navigation",
  "nav.account":    "Konto",
  "nav.openMenu":      "Menü öffnen",
  "nav.scenicRoadAlt": "Malerische Straße",

  // Allgemein
  "common.saveChanges":  "Änderungen speichern",
  "common.saving":       "Wird gespeichert...",
  "common.cancel":       "Abbrechen",
  "common.theme":        "Design",
  "common.roleExplorer": "Landschaftsrouten-Entdecker",
  "common.comingSoon":   "Demnächst verfügbar",
  "common.of":               "von",
  "common.routes":           "Routen",

  // Footer-Spalten
  "footer.col.explore": "Entdecken",
  "footer.col.about":   "Über uns",
  "footer.col.support": "Support",
  "footer.col.legal":   "Rechtliches",

 "footer.link.allRoutes":        "Alle Routen",
"footer.link.myTrips":          "Meine Trips",
"footer.link.profile":          "Profil",
"footer.link.travellerPass":    "Reisepass",
"footer.link.about":            "Über uns",
"footer.link.ourTeam":          "Unser Team",
"footer.link.faq":              "Häufige Fragen",
"footer.link.contact":          "Kontakt",
"footer.link.sendFeedback":     "Feedback senden",
"footer.link.termsOfUse":       "Nutzungsbedingungen",
"footer.link.privacyPolicy":    "Datenschutz",
"footer.link.imprint":          "Impressum",

  // NEU: Gemeinsamer Footer (SiteFooter) — Statement und Button
  "footer.headline.line1": "Die Straße ist",
  "footer.headline.line2": "das Ziel.",
  "footer.cta":            "Finde deine nächste Route",


  // ==================== Homepage (/) ====================

  // Homepage — Hero
  "home.hero.line1":    "Starte",
  "home.hero.line2":    "deine Reise",
  "home.hero.subtitle": "Traumhafte Fahrten. Versteckte Orte. Geschichten, die die Reise wert sind.",

  // Homepage — Popular Destinations
  "home.popular.eyebrow":      "Beliebte Ziele",
  "home.popular.headLine1":    "Straßen gemacht",
  "home.popular.headLine2":    "für die Reise",
  "home.popular.viewAll":      "Alle Ziele ansehen",
  "home.popular.fallbackType": "Landschaftsroute",
  "home.popular.fallbackDesc": "Eine der schönsten Panoramastrecken der Welt",

  // Homepage — Route-Planner-Teaser
  "home.planTeaser.kicker":   "Routenplaner",
  "home.planTeaser.headline": "Von A nach B — auf der schönen Strecke",
  "home.planTeaser.subtext":  "Sag uns, wo du startest und wohin du willst — wir zeigen dir die kuratierten Panoramastrecken auf dem Weg.",
  "home.planTeaser.cta":      "Route planen",

  // Homepage — Builder
  "home.builder.eyebrow":   "Route zusammenstellen",
  "home.builder.headLine1": "Deine Reise,",
  "home.builder.headLine2": "auf deine Art",
  "home.builder.sub":       "Entdecke handverlesene Panoramastrecken und finde die Route für dein nächstes Abenteuer.",
  "home.builder.findRoute": "Route finden",

  // Homepage — Destinations Map
  "home.dest.eyebrow": "Reiseziele",
  "home.dest.heading": "Orte, die bleiben",
  "home.dest.sub":     "Entdecke handverlesene Regionen weltweit",

  // Homepage — Features
  "home.features.eyebrow":       "Warum mit Scenic Routes reisen",
  "home.features.headLine1":     "Gemacht für",
  "home.features.headLine2":     "die Straße vor dir",
  "home.features.curated.title": "Sorgfältig kuratiert",
  "home.features.curated.text":  "Handverlesene Routen und Orte, recherchiert von echten Reisenden.",
  "home.features.detail.title":  "Detailverliebt",
  "home.features.detail.text":   "Karten, Tipps und Insights, die jede Meile angenehmer machen.",
  "home.features.freedom.title": "Für Freiheit gemacht",
  "home.features.freedom.text":  "Flexible Pläne, die sich deiner Reiseweise anpassen.",
  "home.features.stories.title": "Geschichten, die inspirieren",
  "home.features.stories.text":  "Reisen, Guides und Journale für dein nächstes Abenteuer.",

  // Homepage — Testimonials
  "home.testimonial.quote1": "Jede Kurve führte zu etwas Unvergesslichem. Scenic Routes hat aus einer Fahrt eine Geschichte gemacht.",
  "home.testimonial.role1":  "Reisende",
  "home.testimonial.quote2": "Ich bin schon auf Straßen rund um die Welt gefahren. Scenic Routes hat mir Orte gezeigt, die ich allein nie gefunden hätte.",
  "home.testimonial.role2":  "Automobil-Journalist",
  "home.testimonial.quote3": "Die Routen, das Timing, die versteckten Perlen unterwegs — absolut makellos.",
  "home.testimonial.role3":  "Weltenbummlerin",

  // Homepage — Footer
  "home.footer.tagline": "Sorgfältig kuratierte Roadtrips für Menschen, denen die Reise genauso wichtig ist wie das Ziel",
  "home.footer.rights":  "Alle Rechte vorbehalten.",


  // ==================== Explore-Seite (/explore) ====================

  // Explore-Seite — Hero & Suche
  "explore.hero.eyebrow":     "Entdecken · Erkunden · Fahren",
  "explore.hero.titleLine1":  "Finde deine",
  "explore.hero.titleLine2":  "perfekte Route",
  "explore.hero.sub":         "Durchsuche Hunderte handverlesener Panoramastrecken — gefiltert nach Land und Dauer.",
  "explore.search.country":       "Land",
  "explore.search.duration":      "Dauer",
  "explore.search.chooseDest":    "Reiseziel wählen",
  "explore.search.chooseDur":     "Dauer wählen",
  "explore.search.allCountries":  "Alle Länder",
  "explore.search.anyDuration":   "Beliebige Dauer",
  "explore.search.destAvailable": "Reiseziele verfügbar",
  "explore.search.durAvailable":  "Dauern verfügbar",
  "explore.search.findRoute":     "Route finden",
  "explore.search.searchCountries": "Länder suchen",

  // Explore-Seite — Ergebnisse & Filter
  "explore.loading":         "Routen werden geladen…",
  "explore.routesFound":     "Routen gefunden",
  "explore.filters":         "Filter",
  "explore.resetAll":        "Alles zurücksetzen",
  "explore.terrain":         "Gelände",
  "explore.minRating":       "Mindestbewertung",
  "explore.country":         "Land",
  "explore.clearAll":        "Alle löschen",
  "explore.clearFilters":    "Filter löschen",
  "explore.noRoutesFound":   "Keine Routen gefunden.",
  "explore.tryAdjusting":    "Versuche, deine Filter anzupassen oder nach einem anderen Reiseziel zu suchen.",
  "explore.viewRoute":       "Route ansehen",
  "explore.loadMore":        "Weitere Routen laden",

  // NEU: Explore-Seite (neues Design, Präfix xp) – vorher direkt in app/explore/page.tsx
  // Platzhalter wie {n}, {q}, {a}, {b}, {t} werden in der Seite ersetzt. "months" = 12 Kürzel, durch Komma getrennt.
  "explore.xp.eyebrow": "Entdecken",
  "explore.xp.title1": "Straßen, die den",
  "explore.xp.title2": "Umweg wert sind",
  "explore.xp.sub": "Handverlesene Panoramastraßen in den Alpen und darüber hinaus, ausgewählt für den Blick hinter dem Steuer.",
  "explore.xp.searchPlaceholder": "Straße, Pass oder Region suchen",
  "explore.xp.searchLabel": "Routen suchen",
  "explore.xp.where": "Wo",
  "explore.xp.anyCountry": "Alle Länder",
  "explore.xp.countriesN": "{n} Länder",
  "explore.xp.howLong": "Wie lange",
  "explore.xp.driveTimeTitle": "Fahrzeit",
  "explore.xp.driveTimeHint": "Geschätzte Zeit hinter dem Steuer, ohne Pausen.",
  "explore.xp.timeAny": "Beliebig",
  "explore.xp.timeUnder": "Unter {b}",
  "explore.xp.timeOver": "{a}+",
  "explore.xp.timeRange": "{a} – {b}",
  "explore.xp.est": "≈ {t}",
  "explore.xp.qShort": "< 1 Std.",
  "explore.xp.qMorning": "1–2 Std.",
  "explore.xp.qHalf": "2–4 Std.",
  "explore.xp.qLong": "4 Std. +",
  "explore.xp.unitH": "Std.",
  "explore.xp.unitMin": "Min.",
  "explore.xp.anyLength": "Beliebig",
  "explore.xp.find": "Routen finden",
  "explore.xp.hint": "Tippe einen Namen, um direkt zur Route zu springen, oder grenze nach Land und Dauer ein.",
  "explore.xp.statRoutes": "Routen",
  "explore.xp.statCountries": "Länder",
  "explore.xp.statOpen": "diesen Monat offen",
  "explore.xp.nowShowing": "Im Bild",
  "explore.xp.sugRoutes": "Routen",
  "explore.xp.sugRegions": "Regionen",
  "explore.xp.sugRoutesCount": "{n} Routen",
  "explore.xp.sugAll": "Alle Ergebnisse für „{q}“",
  "explore.xp.sugNone": "Keine Route oder Region passt zu „{q}“.",
  "explore.xp.findCountry": "Land suchen",
  "explore.xp.clear": "Zurücksetzen",
  "explore.xp.showN": "{n} Routen anzeigen",
  "explore.xp.allRoutes": "Alle Routen",
  "explore.xp.allRoutesSub": "Links eingrenzen oder oben direkt nach einer Straße suchen.",
  "explore.xp.sortBy": "Sortieren",
  "explore.xp.sortPopular": "Beliebteste",
  "explore.xp.sortName": "Name A–Z",
  "explore.xp.sortShort": "Kürzeste zuerst",
  "explore.xp.sortLong": "Längste zuerst",
  "explore.xp.list": "Liste",
  "explore.xp.grid": "Raster",
  "explore.xp.filters": "Filter",
  "explore.xp.country": "Land",
  "explore.xp.moreN": "{n} weitere",
  "explore.xp.showLess": "Weniger",
  "explore.xp.driveTime": "Fahrzeit",
  "explore.xp.anyTime": "Alle",
  "explore.xp.month": "Monat wählen",
  "explore.xp.anyMonth": "Alle Monate",
  "explore.xp.character": "Charakter",
  "explore.xp.resetAll": "Alles zurücksetzen",
  "explore.xp.nRoutes": "{n} Routen",
  "explore.xp.oneRoute": "1 Route",
  "explore.xp.query": "„{q}“",
  "explore.xp.glance": "Auf einen Blick",
  "explore.xp.length": "Länge",
  "explore.xp.drive": "Fahrzeit",
  "explore.xp.elevation": "Höhenmeter",
  "explore.xp.season": "Beste Saison",
  "explore.xp.viewRoute": "Route ansehen",
  "explore.xp.save": "Merken",
  "explore.xp.unsave": "Nicht mehr merken",
  "explore.xp.showing": "{a} von {b}",
  "explore.xp.showMore": "Mehr Routen anzeigen",
  "explore.xp.loading": "Routen werden geladen …",
  "explore.xp.empty": "Keine Route passt zu diesen Filtern.",
  "explore.xp.emptySub": "Entferne einen Filter oder versuche einen anderen Namen.",
  "explore.xp.close": "Schließen",
  "explore.xp.months": "Jan,Feb,Mär,Apr,Mai,Jun,Jul,Aug,Sep,Okt,Nov,Dez",


  // ==================== Route-Detail-Seite (/routes/[slug]) ====================

  // Quick Facts Bar
  "routeDetail.driveTime":   "Fahrzeit",
  "routeDetail.distance":    "Distanz",
  "routeDetail.country":     "Land",
  "routeDetail.bestSeason":  "Beste Saison",
  "routeDetail.scenicScore": "Scenic Score",
  "routeDetail.viewMap":     "Karte ansehen",
  "routeDetail.rating":      "Bewertung",

  // Hero
  "routeDetail.scroll": "Scrollen",
  "routeDetail.back":   "Zurück",

  // About the Route
  "routeDetail.aboutRoute":              "Über die Route",
  // {route} wird client-seitig durch den (bereits sprachabhängigen) Routennamen ersetzt
  // (siehe route-detail-page.tsx). So kann die Wortstellung pro Sprache frei gewählt werden.
  "routeDetail.aboutHeadingWithName": "Eine legendäre Reise: {route}",
  "routeDetail.aboutHeadingNoName":   "Eine legendäre Reise",

  // Access & Fees / Driving Notes / Route Insights — Kartentitel
  "routeDetail.accessFeesTitle":     "Zugang & Gebühren",
  "routeDetail.drivingNotesTitle":   "Fahrhinweise",
  "routeDetail.routeInsightsTitle":  "Routen-Einblicke",

  // Access & Fees — Feldbezeichnungen
  "routeDetail.tollFeeLabel":             "Maut / Gebühr",
  "routeDetail.accessSeasonLabel":        "Saison",
  "routeDetail.openingAccessLabel":       "Öffnung / Zugang",
  "routeDetail.vehicleRestrictionsLabel": "Fahrzeugbeschränkungen",
  "routeDetail.closurePeriodLabel":       "Sperrzeitraum",

  // Driving Notes / Route Insights — Feldbezeichnungen
  "routeDetail.roadSurfaceLabel":    "Straßenbelag",
  "routeDetail.difficultyLabel":     "Schwierigkeit",
  "routeDetail.trafficLabel":        "Verkehr",
  "routeDetail.fuelServicesLabel":   "Tanken / Service",
  "routeDetail.elevationGainLabel":  "Höhenmeter",
  "routeDetail.weatherAdviceLabel":  "Wetterhinweis",

  // Must-See Stops
  "routeDetail.mustSeeStops": "Sehenswerte Stopps",

  // Route Overview / Karte
  "routeDetail.routeWord":       "Route",
  "routeDetail.overviewWord":    "Übersicht",
  "routeDetail.oneWay":          "Einfache Strecke",
  "routeDetail.viewRoute":       "Route ansehen",
  "routeDetail.navigationLabel": "Navigation",


  // ==================== Plan-Seite (/plan) ====================

  "plan.eyebrow": "Routenplaner",
  "plan.title":   "Route planen",
  "plan.sub":     "Gib Start und Ziel ein — wir zeigen dir die kuratierten Panoramastrecken, die auf dem Weg liegen, und machen aus deiner Auswahl einen Trip.",
  "plan.back":    "Zurück zur Startseite",

  // Eingabeformular
  "plan.form.title":            "Wohin geht die Reise?",
  "plan.form.start":            "Start",
  "plan.form.end":              "Ziel",
  "plan.form.startPlaceholder": "z.B. München, Deutschland",
  "plan.form.endPlaceholder":   "z.B. Venedig, Italien",
  "plan.form.calculate":        "Route berechnen",
  "plan.form.calculating":      "Wird berechnet...",
  "plan.consentHint":           "Aktiviere Google Maps weiter unten, um Orte zu suchen und Routen zu berechnen.",

  // Karte & Zusammenfassung
  "plan.map.title":      "Deine Route",
  "plan.map.empty":      "Gib Start und Ziel ein, um deine Route auf der Karte zu sehen.",
  "plan.map.distance":   "Gesamtstrecke",
  "plan.map.duration":   "Fahrzeit",

  // Treffer-Liste
  "plan.matches.title":    "Panoramastrecken auf dem Weg",
  "plan.matches.subtitle": "Kuratierte Routen, für die sich ein Umweg lohnt — sortiert nach der Fahrzeit, die er tatsächlich kostet.",
  "plan.matches.count":    "{n} gefunden",
  "plan.matches.selected": "{n} ausgewählt",
  "plan.matches.none":     "Auf dieser Strecke liegen keine kuratierten Routen. Probiere einen anderen Start oder ein anderes Ziel.",
  "plan.matches.noneWithin": "Keine Panoramastrecke passt in +{pct}% zusätzliche Fahrzeit. Schieb den Regler weiter, um einen grösseren Umweg zuzulassen.",
  "plan.matches.skipped":  "{n} kuratierte Routen haben noch keine Koordinaten und nehmen am Abgleich nicht teil.",
  "plan.matches.scoring":  "Umweg für {n} Kandidaten wird gemessen...",

  // Umweg-Regler
  "plan.detour.label": "Zusätzliche Fahrzeit, die du in Kauf nimmst",
  "plan.detour.hint":  "Die Umweg-Zeiten werden einmal pro berechneter Strecke gemessen — der Regler filtert nur neu und schickt keine neuen Anfragen.",
  "plan.detour.badge": "Umweg +{time} (+{pct}%)",
  "plan.detour.none":  "Fast ohne Umweg",
  "plan.detour.unknown": "Umweg unbekannt",
  "plan.select":           "Hinzufügen",
  "plan.selected":         "Hinzugefügt",

  // Speichern
  "plan.save":        "Als Trip speichern",
  "plan.saving":      "Wird gespeichert...",
  "plan.saveHint":    "Wähle mindestens eine Panoramastrecke aus, um einen Trip zu speichern.",

  // Fehler
  "plan.error.missingInput": "Bitte gib Start und Ziel ein.",
  "plan.error.directions":   "Zwischen diesen beiden Orten konnten wir keine Route berechnen.",
  "plan.error.maps":         "Der Kartendienst ist gerade nicht erreichbar. Bitte versuche es später erneut.",
  "plan.error.save":         "Der Trip konnte nicht gespeichert werden. Bitte versuche es erneut.",


  // ==================== Trip Builder (/trip) ====================

  "trip.eyebrow":        "Trip Builder",
  "trip.titlePlaceholder": "Gib deinem Trip einen Namen",
  "trip.day":            "Tag",
  "trip.addDay":         "Tag hinzufügen",
  "trip.removeDay":      "Tag entfernen",
  "trip.removeStop":     "Route entfernen",
  "trip.moveUp":         "Nach oben",
  "trip.moveDown":       "Nach unten",
  "trip.emptyDay":       "Noch keine Routen an diesem Tag — zieh eine hierher.",
  "trip.stats.days":     "Tage",
  "trip.stats.routes":   "Routen",
  "trip.backToTrips":    "Zurück zu meinen Trips",
  "trip.addMoreRoutes":  "Weitere Routen hinzufügen",

  // Autosave-Hinweis
  "trip.saved.saving":     "Wird gespeichert...",
  "trip.saved.justNow":    "Gerade gespeichert",
  "trip.saved.minutesAgo": "Zuletzt gespeichert vor {n} Min.",
  "trip.saved.hoursAgo":   "Zuletzt gespeichert vor {n} Std.",
  "trip.saved.error":      "Speichern fehlgeschlagen — nächste Änderung versucht es erneut",

  // Lade-/Fehlerzustände
  "trip.loading":       "Trip wird geladen...",
  "trip.notFound":      "Diesen Trip gibt es nicht oder er gehört nicht zu deinem Konto.",
  "trip.signInTitle":   "Melde dich an, um deinen Trip zu öffnen",

  // Ganzen Trip löschen (Issue #32) — Builder und /my-trips
  "trip.delete":             "Trip löschen",
  "trip.deleteConfirmTitle": "Trip wirklich löschen?",
  "trip.deleteConfirmText":  "„{title}“ wird mit allen Tagen und Routen endgültig entfernt. Das lässt sich nicht rückgängig machen.",
  "trip.deleteConfirm":      "Löschen",
  "trip.deleteCancel":       "Abbrechen",
  "trip.deleting":           "Wird gelöscht...",
  "trip.deleteError":        "Der Trip konnte nicht gelöscht werden. Bitte versuch es erneut.",


  // ==================== My Trips (/my-trips) ====================

  // My-Trips-Seite
  "mytrips.eyebrow":         "Deine Sammlung",
  "mytrips.h1":              "Meine Trips",
  "mytrips.subtitle":        "Die Reisen, die du dir merken wolltest. Besuche deine liebsten Panoramastrecken erneut und plane dein nächstes Abenteuer.",
  "mytrips.stats.saved":     "Gespeicherte Routen",
  "mytrips.stats.countries": "Länder",
  "mytrips.savedTitle":      "Deine gespeicherten Panoramastrecken",
  "mytrips.savedSuffix":     "gespeichert",

  "mytrips.empty.signInTitle": "Melde dich an, um deine Sammlung aufzubauen.",
  "mytrips.empty.signInText":  "Erstelle ein Konto und speichere die Panoramastrecken, die du später fahren möchtest.",
  "mytrips.empty.loginBtn":    "Anmelden →",
  "mytrips.empty.noRoutesTitle": "Noch keine gespeicherten Routen.",
  "mytrips.empty.noRoutesText":  "Durchstöbere die Sammlung und speichere die Routen, die dich ansprechen.",
  "mytrips.empty.exploreBtn":    "Routen entdecken →",

  "mytrips.openRoute":       "Route öffnen",
  "mytrips.removeFromSaved": "Aus Gespeicherten entfernen",
  "mytrips.remove":          "Entfernen",
  "mytrips.loadMore":        "Weitere Routen laden",
  "mytrips.showing":         "Zeige",

  // Geplante Trips
  "mytrips.planned.title":     "Deine geplanten Trips",
  "mytrips.planned.empty":     "Du hast noch keinen Trip geplant.",
  "mytrips.planned.emptyText": "Gib im Routenplaner Start und Ziel ein und mach aus den Panoramastrecken auf dem Weg einen Trip.",
  "mytrips.planned.cta":       "Trip planen →",
  "mytrips.planned.days":      "Tage",
  "mytrips.planned.routes":    "Routen",
  "mytrips.planned.open":      "Trip öffnen",
  "mytrips.planned.error":     "Deine Trips konnten nicht geladen werden.",
  "mytrips.planned.errorText": "Deine gespeicherten Trips sind nicht verloren — nur das Laden hat nicht geklappt. Bitte versuch es erneut.",
  "mytrips.planned.retry":     "Erneut versuchen",
  // Umschalter in der Hero-Karte (Issue #32) — sie ist die einzige Trip-Liste
  "mytrips.tabs.saved":        "Gemerkte Routen",
  "mytrips.tabs.trips":        "Geplante Trips",


  // ==================== About-Seite (/about) ====================

  // About-Seite — Hero
  "about.eyebrow":     "Über uns",
  "about.h1.line1":    "Gebaut von Straßenliebhabern,",
  "about.h1.emphasis": "für Straßenliebhaber.",
  "about.hero.sub":    "Wir haben Scenic Routes gestartet, weil wir es leid waren, dass GPS-Apps uns über Autobahnen leiten. Jede Fahrt sollte sich wie ein Abenteuer anfühlen — wir kartieren die Straßen, bei denen man anhalten und staunen muss.",
  "about.hero.explore":  "Routen entdecken",
  "about.hero.sayHello": "Hallo sagen",

  // About-Seite — Stats
  "about.stats.routes":      "Kuratierte Routen",
  "about.stats.countries":   "Länder",
  "about.stats.travellers":  "Reisende",
  "about.stats.continents":  "Kontinente",

  // About-Seite — Values
  "about.values.eyebrow":    "Woran wir glauben",
  "about.values.heading1":   "Drei Prinzipien",
  "about.values.heading2":   "die uns leiten.",
  "about.values.v1.title":   "Verlangsamen",
  "about.values.v1.text":    "Die schnellste Route ist selten die beste. Wir feiern Straßen, bei denen man anhält, durchatmet und ein bisschen länger bleibt.",
  "about.values.v2.title":   "Vom Plan abweichen",
  "about.values.v2.text":    "Jeder großartige Roadtrip hat einen ungeplanten Umweg. Wir bauen Tools, die dir helfen, diese Momente zu entdecken — nicht zu vermeiden.",
  "about.values.v3.title":   "Es besser hinterlassen",
  "about.values.v3.text":    "Wir zeigen nur Routen, auf denen Reisende willkommen sind und die Natur respektiert wird. Schöne Straßen verdienen rücksichtsvolle Gäste.",

  // About-Seite — Mission
  "about.mission.eyebrow":  "Unsere Mission",
  "about.mission.heading1": "Jede Straße erzählt",
  "about.mission.heading2": "eine Geschichte.",
  "about.mission.p1":       "Wir glauben, dass die besten Reisen auf Straßen stattfinden, die nicht auf Geschwindigkeit optimiert wurden.",
  "about.mission.p2":       "ist eine kuratierte Sammlung der atemberaubendsten Fahrten der Welt — jede handverlesen von Menschen, die verstehen, dass die Reise das Ziel ist.",
  "about.mission.p3":       "Von Alpenpässen bis zu Küstenkurven kartieren wir die Straßen, die neugierige Reisende mit Momenten belohnen, die kein GPS je verstehen wird.",

  // About-Seite — Team
  "about.team.eyebrow":    "Das Team",
  "about.team.heading1":   "Die Menschen hinter",
  "about.team.heading2":   "den Straßen.",
  "about.team.sub":        "Ein kleines Team aus leidenschaftlichen Fahrer:innen, Designer:innen und Ingenieur:innen, das das Tool baut, das wir uns schon immer gewünscht haben.",
  "about.team.role1":      "Mitgründer & Produkt",
  "about.team.bio1":       "Roadtripper mit Herz und Seele. Hat Scenic Routes gebaut, weil jede großartige Fahrt entdeckt werden sollte.",
  "about.team.role2":      "Mitgründer & Engineering",
  "about.team.bio2":       "Der Kopf hinter der Technik. Baut jedes Feature von Grund auf und hält alles am Laufen.",
  "about.team.role3":      "Design Manager",
  "about.team.bio3":       "Sorgt dafür, dass jedes Pixel am richtigen Platz sitzt. Verwandelt komplexe Ideen in klare, schöne Interfaces.",
  "about.team.smallTeam":  "Ein kleines Team, große Leidenschaft für die Straße.",
  "about.team.joinTeam":   "Werde Teil des Teams",

  // About-Seite — CTA
  "about.cta.eyebrow":       "Bereit zu entdecken?",
  "about.cta.heading1":      "Dein nächster großer",
  "about.cta.heading2":      "Roadtrip beginnt hier.",
  "about.cta.sub":           "Hunderte handverlesene Routen. Endlos offene Straße.",
  "about.cta.browseRoutes":  "Routen durchsuchen",
  "about.cta.createAccount": "Konto erstellen",


  // ==================== Login-Seite (/login) ====================

  // Back-Link (abhängig vom redirect-Ziel)
  "login.back.explore":  "← Zurück zu Entdecken",
  "login.back.myTrips":  "← Zurück zu meinen Trips",
  "login.back.route":    "← Zurück zur Route",
  "login.back.about":    "← Zurück zu Über uns",
  "login.back.home":     "← Zurück zur Startseite",
  "login.back.default":  "← Zurück",

  // Eyebrow & Hero-Text
  "login.eyebrow":    "Mitgliederbereich",
  "login.h1.line1":   "Straßen,",
  "login.h1.line2":   "an die man sich gerne erinnert",
  "login.sub":        "Melde dich an, um deine Lieblingsrouten zu speichern, individuelle Reisen zu planen und versteckte Ziele weltweit freizuschalten",

  // Features (linke Spalte)
  "login.feat1.title": "Speichere deine Routen",
  "login.feat1.text":  "Speichere jede Route als Lesezeichen und greife jederzeit und überall darauf zu",
  "login.feat2.title": "Individuelle Trips planen",
  "login.feat2.text":  "Plane und personalisiere mehrtägige Roadtrips ganz einfach",
  "login.feat3.title": "Entdecke versteckte Perlen",
  "login.feat3.text":  "Exklusive Orte und Insider-Tipps nur für Mitglieder",

  // Tabs
  "login.tab.signIn":       "Anmelden",
  "login.tab.createAccount": "Konto erstellen",

  // Formulartitel
  "login.form.welcomeTitle": "Willkommen zurück",
  "login.form.welcomeSub":   "Melde dich an, um deine Reise fortzusetzen",
  "login.form.joinTitle":    "Werde Teil der Reise",
  "login.form.joinSub":      "Erstelle noch heute dein kostenloses Konto",
  "login.form.resetTitle":   "Passwort zurücksetzen.",
  "login.form.resetSub":     "Gib deine E-Mail-Adresse ein und wir senden dir einen Link zum Zurücksetzen",

  // Google-Button
  "login.google.continue": "Mit Google fortfahren",
  "login.google.loading":  "Google-Anmeldung wird geladen...",
  "login.google.notReady": "Die Google-Anmeldung ist noch nicht bereit, versuche es gleich noch einmal.",

  // Divider
  "login.divider.or": "oder",

  // Platzhalter
  "login.placeholder.fullName": "Vollständiger Name",
  "login.placeholder.email":    "E-Mail-Adresse",
  "login.placeholder.password": "Passwort",

  // Passwort vergessen
  "login.forgotPassword": "Passwort vergessen?",
  "login.error.enterEmailFirst": "Bitte gib zuerst deine E-Mail-Adresse ein.",

  // Submit-Buttons
  "login.submit.signIn":        "Anmelden",
  "login.submit.createAccount": "Konto erstellen",
  "login.submit.loading":       "Wird geladen...",
  "login.submit.sendResetLink": "Reset-Link senden",
  "login.submit.sending":       "Wird gesendet...",

  // Wechsel-Links
  "login.switch.noAccount":    "Noch kein Konto?",
  "login.switch.signUp":       "Registrieren",
  "login.switch.haveAccount":  "Bereits ein Konto?",
  "login.switch.signIn":       "Anmelden",
  "login.switch.backToSignIn": "← Zurück zur Anmeldung",

  // Erfolgsmeldungen
  "login.success.welcomeBack": "Willkommen zurück!",
  "login.error.emailInUse":    "Diese E-Mail-Adresse wird bereits verwendet. Bitte melde dich stattdessen an.",
  // NEU: Pflichtfelder und verständliche Fehlermeldungen (statt Supabase-Originaltext)
  "login.error.nameRequired":     "Bitte gib deinen Namen ein.",
  "login.error.emailRequired":    "Bitte gib deine E-Mail-Adresse ein.",
  "login.error.emailInvalid":     "Diese E-Mail-Adresse sieht nicht richtig aus.",
  "login.error.passwordRequired": "Bitte gib ein Passwort ein.",
  "login.error.passwordTooShort": "Dein Passwort braucht mindestens 6 Zeichen.",
  "login.error.invalidCredentials": "E-Mail-Adresse oder Passwort ist falsch.",
  "login.error.emailNotConfirmed": "Bitte bestätige zuerst deine E-Mail-Adresse. Wir haben dir einen Link geschickt.",
  "login.error.rateLimited":      "Zu viele Versuche. Bitte warte kurz und versuch es erneut.",
  "login.error.generic":          "Da ist etwas schiefgelaufen. Bitte versuch es erneut.",
  "login.passwordHint":           "Mindestens 6 Zeichen",

  // Bestätigungs-/Reset-Screen nach Registrierung
  "login.confirm.checkEmailTitle":   "Überprüfe deine E-Mails",
  "login.confirm.confirmEmailTitle": "Bestätige deine E-Mail",
  "login.confirm.resetSentText":     "Wir haben einen Link zum Zurücksetzen des Passworts gesendet an",
  "login.confirm.confirmSentText":   "Wir haben einen Bestätigungslink gesendet an",
  "login.confirm.checkInbox":        "Bitte überprüfe dein Postfach, um fortzufahren.",
  "login.confirm.backToSignIn":      "Zurück zur Anmeldung",

  // NEU: Zustimmung zu den Nutzungsbedingungen bei der Registrierung
  "login.terms.before":      "Ich akzeptiere die ",
  "login.terms.termsLink":   "Nutzungsbedingungen",
  "login.terms.middle":      " und habe die ",
  "login.terms.privacyLink": "Datenschutzerklärung",
  "login.terms.after":       " zur Kenntnis genommen.",
  "login.terms.required":    "Bitte akzeptiere die Nutzungsbedingungen, um ein Konto zu erstellen.",
  // GEÄNDERT: ohne "Neu hier?" – der Hinweis steht jetzt bei Anmelden und Registrieren unter dem Google-Button
  "login.terms.googleBefore": "Mit der Anmeldung über Google akzeptierst du die ",
  "login.terms.googleMiddle": " und nimmst die ",
  "login.terms.googleAfter":  " zur Kenntnis.",


  // ==================== Kontaktseite (/contact) ====================

  // NEU: Kontaktseite (/contact)
  "contact.title":          "Kontakt",
  "contact.intro":          "Fragen, Feedback oder ein rechtliches Anliegen? Schreib uns – wir antworten in der Regel innerhalb von 1–2 Werktagen.",
  "contact.emailAlt":       "Du erreichst uns auch direkt per E-Mail unter",
  "contact.field.name":     "Name",
  "contact.field.email":    "E-Mail",
  "contact.field.topic":    "Thema",
  "contact.field.message":  "Nachricht",
  "contact.topic.general":  "Allgemeine Frage",
  "contact.topic.feedback": "Feedback & Ideen",
  "contact.topic.privacy":  "Datenschutz / meine Daten",
  "contact.topic.legal":    "Rechtliches / Inhalt melden",
  "contact.placeholder.message": "Wie können wir helfen?",
  "contact.privacyNote.before": "Wir verwenden deine Angaben nur, um deine Anfrage zu beantworten. Mehr dazu in unserer ",
  "contact.privacyNote.link":   "Datenschutzerklärung",
  "contact.submit":         "Nachricht senden",
  "contact.sending":        "Wird gesendet…",
  "contact.success.title":  "Danke dir!",
  "contact.success.text":   "Deine Nachricht ist angekommen. Wir melden uns so schnell wie möglich per E-Mail.",
  "contact.success.again":  "Weitere Nachricht senden",
  "contact.error.name":     "Bitte gib deinen Namen ein.",
  "contact.error.email":    "Bitte gib eine gültige E-Mail-Adresse ein.",
  "contact.error.message":  "Bitte schreib mindestens 10 Zeichen.",
  "contact.error.rateLimited": "Du hast in kurzer Zeit mehrere Nachrichten gesendet. Bitte versuch es später erneut oder schreib uns direkt per E-Mail.",
  "contact.error.generic":  "Senden hat nicht geklappt. Bitte versuch es erneut oder schreib uns direkt per E-Mail.",
  "contact.dsa.title":      "Zentrale Kontaktstelle (DSA)",
  "contact.dsa.text":       "Dieses Formular und die oben genannte E-Mail-Adresse sind unsere zentrale Kontaktstelle für Nutzer und Behörden nach Art. 11 und 12 des Digital Services Act. Sprachen: Deutsch, Englisch.",


  // ==================== Profil-Seite (/profile) inkl. Einstellungen ====================

  // Preferences-Seite / Preferences-Tab im Profil
  "prefs.title":        "Einstellungen",
  "prefs.subtitle":     "Einheiten, Sprache, Kartenstil und Empfehlungen.",
  "prefs.distanceUnit": "Entfernungseinheit",
  "prefs.language":     "Sprache",
  "prefs.startPage":    "Startseite",
  "prefs.mapStyle":     "Standard-Kartenstil",
  "prefs.km":           "Kilometer",
  "prefs.mi":           "Meilen",
  "prefs.scenic":       "Landschaftlich",
  "prefs.satellite":    "Satellit",

  // Subtab-Überschriften (Titel + Untertitel im Header der Megacard)
  "profile.subtab.profile.title":         "Profil",
  "profile.subtab.profile.subtitle":      "Verwalte deine persönlichen Informationen.",
  "profile.subtab.pass.title":            "Reisepass",
  "profile.subtab.pass.subtitle":         "Dein digitaler Reisepass — Stempel, Routen und Identität.",
  "profile.subtab.email.title":           "E-Mail-Adresse",
  "profile.subtab.email.subtitle":        "Verwalte die E-Mail-Adresse deines Kontos.",
  "profile.subtab.password.title":        "Passwort",
  "profile.subtab.password.subtitle":     "Ändere das Passwort für die Anmeldung.",
  "profile.subtab.twofa.title":           "Zwei-Faktor-Authentifizierung",
  "profile.subtab.twofa.subtitle":        "Füge deinem Konto eine zusätzliche Sicherheitsebene hinzu.",
  "profile.subtab.sessions.title":        "Sitzungen",
  "profile.subtab.sessions.subtitle":     "Sieh, wo du angemeldet bist, und verwalte aktive Sitzungen.",
  "profile.subtab.notifications.title":   "Benachrichtigungen",
  "profile.subtab.notifications.subtitle": "Wähle aus, worüber du benachrichtigt werden möchtest.",
  "profile.subtab.privacy.title":         "Datenschutz",
  "profile.subtab.privacy.subtitle":      "Kontrolliere deine Sichtbarkeit und Daten.",
  "profile.subtab.support.title":         "Support & Feedback",
  "profile.subtab.support.subtitle":      "Hole dir Hilfe oder sende uns dein Feedback.",
  "profile.subtab.about.title":           "Über die App",
  "profile.subtab.about.subtitle":        "Version, rechtliche und App-Informationen.",

  // Profile-Avatar
  "profile.avatar.change": "Foto ändern",
  "profile.avatar.upload": "Foto hochladen",
  "profile.avatar.remove": "Foto entfernen",
  "profile.avatar.confirmRemove": "Aktuelles Foto entfernen?",
  "profile.avatar.cancel": "Abbrechen",
  "profile.avatar.save": "Speichern",
  "profile.avatar.adjust": "Foto anpassen",
  "profile.avatar.uploadError": "Foto konnte nicht hochgeladen werden",
  "profile.avatar.removeError": "Foto konnte nicht entfernt werden",


  // Sub-Navigation (Sidebar / mobile Tab-Leiste)
  "profile.nav.settings":     "Einstellungen",
  "profile.nav.account":      "Konto",
  "profile.nav.security":     "Sicherheit",
  "profile.nav.more":         "Mehr",
  "profile.nav.emailShort":   "E-Mail",
  "profile.nav.passwordShort": "Passwort",
  "profile.nav.twofaShort":   "2FA",
  "profile.nav.sessionsShort": "Sitzungen",
  "profile.nav.passShort":    "Pass",
  "profile.nav.notificationsShort": "Benachrichtigungen",
  "profile.nav.privacyShort": "Datenschutz",
  "profile.nav.supportShort": "Support",
  "profile.nav.aboutShort":   "Über",
  "profile.nav.myTrips":      "Meine Trips",

  // Mobile-Menü-Abschnitte
  "profile.mobile.navigate": "Navigation",
  "profile.mobile.account":  "Konto",
  "profile.mobile.security": "Sicherheit",
  "profile.mobile.more":     "Mehr",

  // Save-Button
  "profile.save.saving": "Wird gespeichert...",

  // Profile-Info-Karte
  "profile.info.title":         "Profilinformationen",
  "profile.info.displayName":   "Anzeigename",
  "profile.info.displayNamePh": "Dein Anzeigename",
  "profile.info.username":      "Benutzername",
  "profile.info.usernamePh":    "Dein Benutzername",
  "profile.info.country":       "Land",
  "profile.info.selectCountry": "Land auswählen",
  // NEU: Land-Auswahl im Profil – „keine Angabe“ statt „Alle Länder“ und übersetzte Leer-Meldung
  "profile.info.noCountry":         "Keine Angabe",
  "profile.info.noCountriesFound":  "Keine Länder gefunden",
  "profile.info.city":          "Dein Stadt",
  "profile.info.aboutYou":      "Über dich",
  "profile.info.aboutYouPh":    "Bergliebhaber. Fan von Panoramastraßen.",
  "profile.info.memberSince":   "Mitglied seit",

  // Traveller-Stats-Karte
  "profile.stats.title":     "Reise-Statistik",
  "profile.stats.trips":     "Trips",
  "profile.stats.countries": "Länder",
  "profile.stats.saved":     "Gespeicherte Routen",
  "profile.stats.distance":  "Zurückgelegte Distanz",

  // Profile-Completion-Karte
  "profile.completion.title":       "Profil-Vollständigkeit",
  "profile.completion.hint":        "Vervollständige dein Profil, um Abzeichen freizuschalten und dein Erlebnis zu personalisieren.",
  "profile.completion.addPhoto":    "Profilbild hinzufügen",
  "profile.completion.addAbout":    "Über dich hinzufügen",
  "profile.completion.addCountry":  "Land hinzufügen",
  "profile.completion.connectEmail": "E-Mail bestätigen",
  "profile.completion.setPreferences": "Einstellungen festlegen",

  // Traveller-Pass-Mini-Karte
  "profile.passMini.title": "Reisepass",
  "profile.passMini.sub":   "Dein Pass, um die Welt zu entdecken.",
  "profile.passMini.active": "Aktiv",
  "profile.passMini.view":  "Meinen Pass ansehen",

  // Traveller Pass — Coming-Soon-Overlay (Feature noch nicht fertig, siehe TravellerPass.tsx)
  "profile.pass.comingSoonTitle": "Der Reisepass ist bald verfügbar",
  "profile.pass.comingSoonText":  "Wir legen letzte Hand an deinen digitalen Reisepass. Schau bald wieder vorbei.",

  // Danger Zone
  "profile.danger.title":  "Gefahrenzone",
  "profile.danger.text":   "Lösche dein Konto und alle deine Daten dauerhaft. Diese Aktion kann nicht rückgängig gemacht werden.",
  "profile.danger.delete": "Konto löschen",

  // Email-Tab
  "profile.email.current":    "Aktuelle E-Mail-Adresse",
  "profile.email.verified":   "Bestätigt",
  "profile.email.unverified": "Nicht bestätigt",
  "profile.email.newTitle":   "Neue E-Mail-Adresse",
  "profile.email.newPh":      "Neue E-Mail-Adresse eingeben",
  "profile.email.confirmTitle": "Mit Passwort bestätigen",
  "profile.email.confirmPh":  "Aktuelles Passwort eingeben",
  "profile.email.info":       "Wir senden einen Bestätigungslink an deine neue E-Mail-Adresse.",
  "profile.email.change":     "E-Mail ändern",
  "profile.email.sending":    "Wird gesendet...",
  "profile.email.currentPasswordRequired": "Bitte gib zur Bestätigung dein aktuelles Passwort ein.",
  "profile.email.newEmailRequired":        "Bitte gib eine neue E-Mail-Adresse ein.",
  "profile.email.incorrectPassword":       "Falsches Passwort.",
  "profile.email.verificationSent":        "Ein Bestätigungslink wurde an deine neue E-Mail-Adresse gesendet.",

  // Password-Tab
  "profile.password.title":     "Passwort ändern",
  "profile.password.new":       "Neues Passwort",
  "profile.password.newPh":     "Neues Passwort eingeben",
  "profile.password.confirm":   "Neues Passwort bestätigen",
  "profile.password.confirmPh": "Neues Passwort bestätigen",
  "profile.password.change":    "Passwort ändern",
  "profile.password.saving":    "Wird gespeichert...",
  "profile.password.fillBothFields": "Bitte fülle beide Felder aus.",
  "profile.password.mismatch":       "Die Passwörter stimmen nicht überein.",
  "profile.password.tooShort":       "Das Passwort muss mindestens 6 Zeichen lang sein.",
  "profile.password.updateSuccess":  "Passwort erfolgreich aktualisiert.",

  // 2FA-Tab
  "profile.twofa.title":      "Zwei-Faktor-Authentifizierung",
  "profile.twofa.app":        "Authenticator-App",
  "profile.twofa.comingSoon": "Demnächst verfügbar — wir arbeiten an der Zwei-Faktor-Authentifizierung.",

  // Sessions-Tab
  "profile.sessions.title":          "Aktive Sitzungen",
  "profile.sessions.thisDevice":     "Dieses Gerät",
  "profile.sessions.currentSession": "Aktuelle Sitzung · Jetzt aktiv",
  "profile.sessions.active":         "Aktiv",
  "profile.sessions.signOutOthers":  "Von allen anderen Sitzungen abmelden",
  "profile.sessions.signingOut":     "Wird abgemeldet...",
  "profile.sessions.signedOutOthers": "Aus allen anderen Sitzungen abgemeldet.",

  // Notifications-Tab
  "profile.notif.title":          "Benachrichtigungen",
  "profile.notif.nearby":         "Neue Routen in der Nähe",
  "profile.notif.nearbyText":     "Erhalte Benachrichtigungen über neu empfohlene Routen in deiner Nähe.",
  "profile.notif.reminders":      "Trip-Erinnerungen",
  "profile.notif.remindersText":  "Erhalte Erinnerungen für bevorstehende geplante Trips.",
  "profile.notif.community":      "Community-Updates",
  "profile.notif.communityText":  "Neuigkeiten und Updates von Scenic Routes.",
  "profile.notif.emailSettings":  "E-Mail-Einstellungen",

  // Privacy-Tab
  "profile.privacy.title":     "Datenschutz & Sicherheit",
  "profile.privacy.maps":      "Google Maps",
  "profile.privacy.mapsText":  "Lädt Karten von Google Maps auf Routenseiten. Google kann deine IP-Adresse und Geräteinformationen verarbeiten.",
  "profile.privacy.track":     "Aktivität verfolgen",
  "profile.privacy.trackText": "Speichere deine Aktivität für persönliche Statistiken.",

  // Support-Tab
  "profile.support.title":     "Support & Feedback",
  "profile.support.faq":       "Häufige Fragen",
  "profile.support.contact":   "Kontaktiere uns",
  "profile.support.tutorials": "Anleitungen & Hilfeartikel",
  "profile.support.feedback":  "Feedback senden",

  // Support-Tab — Contact/Feedback-Einleitungstexte
  // GEÄNDERT: Verweis auf das Kontaktformular statt nur E-Mail
  "profile.support.contact.intro":  "Hast du eine Frage oder brauchst Unterstützung? Schreib uns über das Kontaktformular – oder direkt per E-Mail.",
  "profile.support.feedback.intro": "Wir freuen uns über dein Feedback, Ideen oder Fehlermeldungen – über das Formular oder per E-Mail.",
  // NEU: Buttons zum Kontaktformular
  "profile.support.contact.formButton":  "Zum Kontaktformular",
  "profile.support.feedback.formButton": "Feedback senden",

  // Support-Tab — FAQ-Einträge (Fragen & Antworten)
  "profile.support.faq.q1": "Wie speichere ich eine Route in „My Trips“?",
  "profile.support.faq.a1": "Öffne eine Route und tippe auf das Lesezeichen-Symbol. Sie erscheint danach in deinem Bereich „My Trips“.",
  "profile.support.faq.q2": "Wie ändere ich meine Kontodaten?",
  "profile.support.faq.a2": "Gehe zu Settings → Account → Profile, dort kannst du deinen Anzeigenamen, dein Land und weitere Angaben bearbeiten.",
  "profile.support.faq.q3": "Wie lösche ich mein Konto?",
  "profile.support.faq.a3": "Unter Settings → Account → Profile findest du im Bereich „Danger Zone“ die Option, dein Konto dauerhaft zu löschen.",

  // About-Tab
  "profile.about.title":   "Über die App",
  "profile.about.version": "Version",
  "profile.about.terms":   "Nutzungsbedingungen",
  "profile.about.privacy": "Datenschutz",
  "profile.about.imprint": "Impressum",

  // Konto-Löschen-Dialog
  "profile.delete.title":        "Konto löschen?",
  "profile.delete.text":         "Dadurch werden dein Konto, deine gespeicherten Routen und Profildaten dauerhaft gelöscht. Diese Aktion kann nicht rückgängig gemacht werden.",
  "profile.delete.typeConfirm":  "Gib DELETE ein, um zu bestätigen",
  "profile.delete.deleting":     "Wird gelöscht…",
  "profile.delete.sessionExpired": "Deine Sitzung ist abgelaufen. Bitte melde dich erneut an.",
  "profile.delete.genericError":   "Beim Löschen deines Kontos ist ein Fehler aufgetreten.",

  // Profile-Tab — allgemeine Fehler-/Erfolgsmeldungen beim Speichern
  "profile.avatarUploadError": "Fehler beim Hochladen des Avatars:",
  "profile.updateSuccess":     "Profil erfolgreich aktualisiert!",

  // ==================== SEO: Seitentitel und Beschreibungen (Metadaten, Issue #40) ====================
  // Server-seitig über translate() in lib/seo.ts bzw. lib/routeSeo.ts. Titel ohne " | Scenic Routes"
  // (ergänzt das Title-Template), ausser seo.home.title. {title} wird ersetzt.
  "seo.home.title": "Scenic Routes – Die schönsten Traumstraßen der Welt",
  "seo.home.description": "Entdecke die atemberaubendsten Traumstraßen der Welt – Alpenpässe, Küstenstraßen und Panoramarouten mit Karten, Highlights und Reisetipps.",
  "seo.ogAlt": "Scenic Routes – die schönsten Traumstraßen der Welt",
  "seo.explore.title": "Traumstraßen entdecken",
  "seo.explore.description": "Traumstraßen weltweit entdecken – Alpenpässe, Küstenstraßen und Roadtrips nach Land, Dauer und Landschaft filtern.",
  "seo.plan.title": "Roadtrip planen",
  "seo.plan.description": "Plane deinen Roadtrip entlang der schönsten Strecken der Welt – kombiniere Pässe, Küstenstraßen und Stopps zu deiner eigenen Reiseroute.",
  "seo.about.title": "Über uns",
  "seo.about.description": "Die Geschichte hinter Scenic Routes: eine handverlesene Sammlung der schönsten Straßen der Welt, zusammengestellt von Menschen, die gern fahren.",
  "seo.contact.title": "Kontakt",
  "seo.contact.description": "Schreib dem Scenic-Routes-Team – Fragen, Feedback, Routenvorschläge oder Presseanfragen.",
  "seo.support.title": "Hilfe",
  "seo.support.description": "Hilfe und Antworten rund um Scenic Routes – dein Konto, gespeicherte Routen und die Reiseplanung.",
  "seo.login.title": "Anmelden",
  "seo.login.description": "Melde dich an oder erstelle dein Scenic-Routes-Konto.",
  "seo.myTrips.title": "Meine Reisen",
  "seo.myTrips.description": "Deine gespeicherten Traumstraßen und geplanten Roadtrips.",
  "seo.profile.title": "Profil",
  "seo.profile.description": "Verwalte dein Scenic-Routes-Profil und deine Einstellungen.",
  "seo.resetPassword.title": "Passwort zurücksetzen",
  "seo.resetPassword.description": "Lege ein neues Passwort für dein Scenic-Routes-Konto fest.",
  "seo.trip.title": "Reiseplaner",
  "seo.trip.description": "Stelle deinen Roadtrip Tag für Tag zusammen und bearbeite ihn.",
  "seo.route.fallbackDescription": "{title} – Traumstraße mit Karte, Highlights, bester Reisezeit und praktischen Tipps.",
  "seo.route.notFound": "Route nicht gefunden",

} satisfies Dictionary;
