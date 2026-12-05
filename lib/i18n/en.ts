// Englische Texte – REFERENZ-Sprache.
// "as const" macht die Keys zum Typ TranslationKey (siehe index.ts).
// Die Keys in dieser Datei legen fest, welche Texte es gibt (TranslationKey).
// de.ts und ru.ts muessen exakt dieselben Keys in derselben Reihenfolge haben.
// Anleitung: siehe lib/i18n/index.ts

export const en = {

  // ==================== Gemeinsam (alle Seiten): Navigation, Allgemein, Footer ====================

  // Navigation — auf allen Seiten identisch
  "nav.explore":    "Explore Routes",
  "nav.about":      "About",
  "nav.planTrip":   "Plan Trip",
  "nav.myTrips":    "My Trips",
  "nav.login":      "Login",
  "nav.profile":    "Profile",
  "nav.signOut":    "Sign Out",
  "nav.adminPanel": "Admin Panel",
  "nav.navigate":   "Navigate",
  "nav.account":    "Account",
  "nav.openMenu":      "Open menu",
  "nav.scenicRoadAlt": "Scenic road",

  // Allgemein
  "common.saveChanges":  "Save Changes",
  "common.saving":       "Saving...",
  "common.cancel":       "Cancel",
  "common.theme":        "Theme",
  "common.roleExplorer": "Scenic Route Explorer",
  "common.comingSoon":   "Coming Soon",
  "common.of":               "of",
  "common.routes":           "routes",

  // Footer-Spalten
  "footer.col.explore": "Explore",
  "footer.col.about":   "About",
  "footer.col.support": "Support",
  "footer.col.legal":   "Legal",

 "footer.link.allRoutes":        "All Routes",
"footer.link.myTrips":          "My Trips",
"footer.link.profile":          "Profile",
"footer.link.travellerPass":    "Traveller Pass",
"footer.link.about":            "About",
"footer.link.ourTeam":          "Our Team",
"footer.link.faq":              "FAQ",
"footer.link.contact":          "Contact",
"footer.link.sendFeedback":     "Send Feedback",
"footer.link.termsOfUse":       "Terms of Use",
"footer.link.privacyPolicy":    "Privacy Policy",
"footer.link.imprint":          "Imprint",

  // NEU: Gemeinsamer Footer (SiteFooter) — Statement und Button
  "footer.headline.line1": "The road is",
  "footer.headline.line2": "the destination.",
  "footer.cta":            "Find your next route",


  // ==================== Homepage (/) ====================

  // Homepage — Hero
  "home.hero.line1":    "Start",
  "home.hero.line2":    "your journey",
  "home.hero.subtitle": "Scenic drives. Hidden places. Stories worth the journey.",

  // Homepage — Popular Destinations
  "home.popular.eyebrow":      "Popular Destinations",
  "home.popular.headLine1":    "Roads made",
  "home.popular.headLine2":    "for the journey",
  "home.popular.viewAll":      "View all destinations",
  "home.popular.fallbackType": "Scenic Route",
  "home.popular.fallbackDesc": "One of the world's most scenic driving routes",

  // Homepage — Route-Planner-Teaser
  "home.planTeaser.kicker":   "Route Planner",
  "home.planTeaser.headline": "From A to B — the scenic way",
  "home.planTeaser.subtext":  "Tell us where you start and where you're heading, and we'll show you the curated scenic routes along the way.",
  "home.planTeaser.cta":      "Plan your trip",

  // Homepage — Builder
  "home.builder.eyebrow":   "Build your route",
  "home.builder.headLine1": "Your journey,",
  "home.builder.headLine2": "your way",
  "home.builder.sub":       "Discover handpicked scenic drives and find the route that fits your next adventure.",
  "home.builder.findRoute": "Find Route",

  // Homepage — Destinations Map
  "home.dest.eyebrow": "Destinations",
  "home.dest.heading": "Places that stay with you",
  "home.dest.sub":     "Explore handpicked regions around the world",

  // Homepage — Features
  "home.features.eyebrow":       "Why travel with Scenic Routes",
  "home.features.headLine1":     "Designed for",
  "home.features.headLine2":     "the road ahead",
  "home.features.curated.title": "Curated with care",
  "home.features.curated.text":  "Handpicked routes and places researched by real travelers.",
  "home.features.detail.title":  "Driven by detail",
  "home.features.detail.text":   "Maps, tips, and insights that make every mile smoother.",
  "home.features.freedom.title": "Built for freedom",
  "home.features.freedom.text":  "Flexible plans that adapt to the way you travel.",
  "home.features.stories.title": "Stories that inspire",
  "home.features.stories.text":  "Journeys, guides, and journals to fuel your next adventure.",

  // Homepage — Testimonials
  "home.testimonial.quote1": "Every curve led to something unforgettable. Scenic Routes turned a trip into a story.",
  "home.testimonial.role1":  "Traveler",
  "home.testimonial.quote2": "I've driven roads all over the world. Scenic Routes showed me places I never would have found alone.",
  "home.testimonial.role2":  "Automotive Journalist",
  "home.testimonial.quote3": "The routes, the timing, the hidden gems along the way — absolutely flawless.",
  "home.testimonial.role3":  "World Traveler",

  // Homepage — Footer
  "home.footer.tagline": "Thoughtfully curated road trips for people who value the journey as much as the destination",
  "home.footer.rights":  "All Rights Reserved.",


  // ==================== Explore-Seite (/explore) ====================

  // Explore-Seite — Hero & Suche
  "explore.hero.eyebrow":     "Discover · Explore · Drive",
  "explore.hero.titleLine1":  "Find your",
  "explore.hero.titleLine2":  "perfect route",
  "explore.hero.sub":         "Search through hundreds of handpicked scenic drives — filtered by country, duration.",
  "explore.search.country":       "Country",
  "explore.search.duration":      "Duration",
  "explore.search.chooseDest":    "Choose destination",
  "explore.search.chooseDur":     "Choose duration",
  "explore.search.allCountries":  "All countries",
  "explore.search.anyDuration":   "Any duration",
  "explore.search.destAvailable": "destinations available",
  "explore.search.durAvailable":  "durations available",
  "explore.search.findRoute":     "Find Route",
  "explore.search.searchCountries": "Search for countries",

  // Explore-Seite — Ergebnisse & Filter
  "explore.loading":         "Loading routes…",
  "explore.routesFound":     "routes found",
  "explore.filters":         "Filters",
  "explore.resetAll":        "Reset all",
  "explore.terrain":         "Terrain",
  "explore.minRating":       "Minimum Rating",
  "explore.country":         "Country",
  "explore.clearAll":        "Clear all",
  "explore.clearFilters":    "Clear Filters",
  "explore.noRoutesFound":   "No routes found.",
  "explore.tryAdjusting":    "Try adjusting your filters or search for a different destination.",
  "explore.viewRoute":       "View Route",
  "explore.loadMore":        "Load more routes",

  // NEU: Explore-Seite (neues Design, Präfix xp) – vorher direkt in app/explore/page.tsx
  // Platzhalter wie {n}, {q}, {a}, {b}, {t} werden in der Seite ersetzt. "months" = 12 Kürzel, durch Komma getrennt.
  "explore.xp.eyebrow": "Explore",
  "explore.xp.title1": "Roads worth",
  "explore.xp.title2": "the detour",
  "explore.xp.sub": "Hand-picked drives across the Alps and beyond, chosen for the view from behind the wheel.",
  "explore.xp.searchPlaceholder": "Search a road, pass or region",
  "explore.xp.searchLabel": "Search routes",
  "explore.xp.where": "Where",
  "explore.xp.anyCountry": "Any country",
  "explore.xp.countriesN": "{n} countries",
  "explore.xp.howLong": "How long",
  "explore.xp.driveTimeTitle": "Driving time",
  "explore.xp.driveTimeHint": "Estimated time behind the wheel, without stops.",
  "explore.xp.timeAny": "Any length",
  "explore.xp.timeUnder": "Under {b}",
  "explore.xp.timeOver": "{a}+",
  "explore.xp.timeRange": "{a} – {b}",
  "explore.xp.est": "≈ {t}",
  "explore.xp.qShort": "< 1 h",
  "explore.xp.qMorning": "1–2 h",
  "explore.xp.qHalf": "2–4 h",
  "explore.xp.qLong": "4 h +",
  "explore.xp.unitH": "h",
  "explore.xp.unitMin": "min",
  "explore.xp.anyLength": "Any length",
  "explore.xp.find": "Find routes",
  "explore.xp.hint": "Type a name to jump straight to a route, or narrow it down by country and length.",
  "explore.xp.statRoutes": "routes",
  "explore.xp.statCountries": "countries",
  "explore.xp.statOpen": "open this month",
  "explore.xp.nowShowing": "Now showing",
  "explore.xp.sugRoutes": "Routes",
  "explore.xp.sugRegions": "Regions",
  "explore.xp.sugRoutesCount": "{n} routes",
  "explore.xp.sugAll": "See all results for “{q}”",
  "explore.xp.sugNone": "No route or region matches “{q}”.",
  "explore.xp.findCountry": "Find a country",
  "explore.xp.clear": "Clear",
  "explore.xp.showN": "Show {n} routes",
  "explore.xp.allRoutes": "All routes",
  "explore.xp.allRoutesSub": "Narrow it down on the left, or search for a road by name above.",
  "explore.xp.sortBy": "Sort by",
  "explore.xp.sortPopular": "Most popular",
  "explore.xp.sortName": "Name A–Z",
  "explore.xp.sortShort": "Shortest first",
  "explore.xp.sortLong": "Longest first",
  "explore.xp.list": "List",
  "explore.xp.grid": "Grid",
  "explore.xp.filters": "Filters",
  "explore.xp.country": "Country",
  "explore.xp.moreN": "{n} more",
  "explore.xp.showLess": "Show less",
  "explore.xp.driveTime": "Drive time",
  "explore.xp.anyTime": "Any",
  "explore.xp.month": "Choose the month",
  "explore.xp.anyMonth": "Any month",
  "explore.xp.character": "Character",
  "explore.xp.resetAll": "Reset all",
  "explore.xp.nRoutes": "{n} routes",
  "explore.xp.oneRoute": "1 route",
  "explore.xp.query": "“{q}”",
  "explore.xp.glance": "At a glance",
  "explore.xp.length": "Length",
  "explore.xp.drive": "Drive time",
  "explore.xp.elevation": "Elevation gain",
  "explore.xp.season": "Best season",
  "explore.xp.viewRoute": "View route",
  "explore.xp.save": "Save",
  "explore.xp.unsave": "Remove from saved",
  "explore.xp.showing": "Showing {a} of {b}",
  "explore.xp.showMore": "Show more routes",
  "explore.xp.loading": "Loading routes …",
  "explore.xp.empty": "No routes match these filters.",
  "explore.xp.emptySub": "Remove a filter or try a different name.",
  "explore.xp.close": "Close",
  "explore.xp.months": "Jan,Feb,Mar,Apr,May,Jun,Jul,Aug,Sep,Oct,Nov,Dec",


  // ==================== Route-Detail-Seite (/routes/[slug]) ====================

  // Quick Facts Bar
  "routeDetail.driveTime":   "Drive Time",
  "routeDetail.distance":    "Distance",
  "routeDetail.country":     "Country",
  "routeDetail.bestSeason":  "Best Season",
  "routeDetail.scenicScore": "Scenic Score",
  "routeDetail.viewMap":     "View Map",
  "routeDetail.rating":      "Rating",

  // Hero
  "routeDetail.scroll": "Scroll",
  "routeDetail.back":   "Back",

  // About the Route
  "routeDetail.aboutRoute":              "About the Route",
  // {route} wird client-seitig durch den (bereits sprachabhängigen) Routennamen ersetzt
  // (siehe route-detail-page.tsx). So kann die Wortstellung pro Sprache frei gewählt werden.
  "routeDetail.aboutHeadingWithName": "An Iconic {route} Journey",
  "routeDetail.aboutHeadingNoName":   "An Iconic Journey",

  // Access & Fees / Driving Notes / Route Insights — Kartentitel
  "routeDetail.accessFeesTitle":     "Access & Fees",
  "routeDetail.drivingNotesTitle":   "Driving Notes",
  "routeDetail.routeInsightsTitle":  "Route Insights",

  // Access & Fees — Feldbezeichnungen
  "routeDetail.tollFeeLabel":             "Toll / Fee",
  "routeDetail.accessSeasonLabel":        "Season",
  "routeDetail.openingAccessLabel":       "Opening / Access",
  "routeDetail.vehicleRestrictionsLabel": "Vehicle Restrictions",
  "routeDetail.closurePeriodLabel":       "Closure Period",

  // Driving Notes / Route Insights — Feldbezeichnungen
  "routeDetail.roadSurfaceLabel":    "Road Surface",
  "routeDetail.difficultyLabel":     "Difficulty",
  "routeDetail.trafficLabel":        "Traffic",
  "routeDetail.fuelServicesLabel":   "Fuel / Services",
  "routeDetail.elevationGainLabel":  "Elevation Gain",
  "routeDetail.weatherAdviceLabel":  "Weather Advice",

  // Must-See Stops
  "routeDetail.mustSeeStops": "Must-See Stops",

  // Route Overview / Karte
  "routeDetail.routeWord":       "Route",
  "routeDetail.overviewWord":    "Overview",
  "routeDetail.oneWay":          "One way",
  "routeDetail.viewRoute":       "View Route",
  "routeDetail.navigationLabel": "Navigation",


  // ==================== Plan-Seite (/plan) ====================

  "plan.eyebrow": "Route Planner",
  "plan.title":   "Plan Trip",
  "plan.sub":     "Enter your start and destination — we'll show you the curated scenic routes that lie along the way and turn your selection into a trip.",
  "plan.back":    "Back to home",

  // Eingabeformular
  "plan.form.title":            "Where are you going?",
  "plan.form.start":            "Start",
  "plan.form.end":              "Destination",
  "plan.form.startPlaceholder": "e.g. Munich, Germany",
  "plan.form.endPlaceholder":   "e.g. Venice, Italy",
  "plan.form.calculate":        "Calculate route",
  "plan.form.calculating":      "Calculating...",
  "plan.consentHint":           "Enable Google Maps below to search places and calculate routes.",

  // Karte & Zusammenfassung
  "plan.map.title":      "Your route",
  "plan.map.empty":      "Enter a start and a destination to see your route on the map.",
  "plan.map.distance":   "Total distance",
  "plan.map.duration":   "Driving time",

  // Treffer-Liste
  "plan.matches.title":    "Scenic routes along the way",
  "plan.matches.subtitle": "Curated routes worth a detour, sorted by the extra driving time they actually cost.",
  "plan.matches.count":    "{n} found",
  "plan.matches.selected": "{n} selected",
  "plan.matches.none":     "No curated routes found along this route. Try a different start or destination.",
  "plan.matches.noneWithin": "No scenic route fits within +{pct}% extra driving time. Move the slider to allow a bigger detour.",
  "plan.matches.skipped":  "{n} curated routes have no coordinates yet and are not part of the match.",
  "plan.matches.scoring":  "Measuring the detour for {n} candidates...",

  // Umweg-Regler
  "plan.detour.label": "Extra driving time you'd accept",
  "plan.detour.hint":  "The detour times are measured once per calculated route — moving the slider only re-filters them and sends no new requests.",
  "plan.detour.badge": "Detour +{time} (+{pct}%)",
  "plan.detour.none":  "Almost on the way",
  "plan.detour.unknown": "Detour unknown",
  "plan.select":           "Add",
  "plan.selected":         "Added",

  // Speichern
  "plan.save":        "Save as trip",
  "plan.saving":      "Saving...",
  "plan.saveHint":    "Select at least one scenic route to save a trip.",

  // Fehler
  "plan.error.missingInput": "Please enter both a start and a destination.",
  "plan.error.directions":   "We couldn't calculate a route between these two places.",
  "plan.error.maps":         "The map service is currently unavailable. Please try again later.",
  "plan.error.save":         "The trip couldn't be saved. Please try again.",


  // ==================== Trip Builder (/trip) ====================

  "trip.eyebrow":        "Trip Builder",
  "trip.titlePlaceholder": "Name your trip",
  "trip.day":            "Day",
  "trip.addDay":         "Add day",
  "trip.removeDay":      "Remove day",
  "trip.removeStop":     "Remove route",
  "trip.moveUp":         "Move up",
  "trip.moveDown":       "Move down",
  "trip.emptyDay":       "No routes on this day yet — drag one here.",
  "trip.stats.days":     "Days",
  "trip.stats.routes":   "Routes",
  "trip.backToTrips":    "Back to my trips",
  "trip.addMoreRoutes":  "Add more routes",

  // Autosave-Hinweis
  "trip.saved.saving":     "Saving...",
  "trip.saved.justNow":    "Saved just now",
  "trip.saved.minutesAgo": "Last saved {n} min ago",
  "trip.saved.hoursAgo":   "Last saved {n} h ago",
  "trip.saved.error":      "Couldn't save — retrying on the next change",

  // Lade-/Fehlerzustände
  "trip.loading":       "Loading trip...",
  "trip.notFound":      "This trip doesn't exist or doesn't belong to you.",
  "trip.signInTitle":   "Sign in to open your trip",

  // Ganzen Trip löschen (Issue #32) — Builder und /my-trips
  "trip.delete":             "Delete trip",
  "trip.deleteConfirmTitle": "Delete this trip?",
  "trip.deleteConfirmText":  "“{title}” will be permanently removed together with all its days and routes. This can't be undone.",
  "trip.deleteConfirm":      "Delete",
  "trip.deleteCancel":       "Cancel",
  "trip.deleting":           "Deleting...",
  "trip.deleteError":        "The trip couldn't be deleted. Please try again.",


  // ==================== My Trips (/my-trips) ====================

  // My-Trips-Seite
  "mytrips.eyebrow":         "Your Collection",
  "mytrips.h1":              "My Trips",
  "mytrips.subtitle":        "The journeys you've chosen to remember. Revisit your favorite scenic routes and plan your next adventure.",
  "mytrips.stats.saved":     "Saved Routes",
  "mytrips.stats.countries": "Countries",
  "mytrips.savedTitle":      "Your saved scenic routes",
  "mytrips.savedSuffix":     "saved",

  "mytrips.empty.signInTitle": "Sign in to build your collection.",
  "mytrips.empty.signInText":  "Create an account and save the scenic routes you want to drive later.",
  "mytrips.empty.loginBtn":    "Login →",
  "mytrips.empty.noRoutesTitle": "No saved routes yet.",
  "mytrips.empty.noRoutesText":  "Explore the collection and save the routes that speak to you.",
  "mytrips.empty.exploreBtn":    "Explore Routes →",

  "mytrips.openRoute":       "Open route",
  "mytrips.removeFromSaved": "Remove from saved",
  "mytrips.remove":          "Remove",
  "mytrips.loadMore":        "Load more routes",
  "mytrips.showing":         "Showing",

  // Geplante Trips
  "mytrips.planned.title":     "Your planned trips",
  "mytrips.planned.empty":     "You haven't planned a trip yet.",
  "mytrips.planned.emptyText": "Enter a start and a destination in the route planner and turn the scenic routes along the way into a trip.",
  "mytrips.planned.cta":       "Plan a trip →",
  "mytrips.planned.days":      "days",
  "mytrips.planned.routes":    "routes",
  "mytrips.planned.open":      "Open trip",
  "mytrips.planned.error":     "Your trips couldn't be loaded.",
  "mytrips.planned.errorText": "Your saved trips are safe — this is only a loading problem. Please try again.",
  "mytrips.planned.retry":     "Try again",
  // Umschalter in der Hero-Karte (Issue #32) — sie ist die einzige Trip-Liste
  "mytrips.tabs.saved":        "Saved routes",
  "mytrips.tabs.trips":        "Planned trips",


  // ==================== About-Seite (/about) ====================

  // About-Seite — Hero
  "about.eyebrow":     "About Us",
  "about.h1.line1":    "Built by road lovers,",
  "about.h1.emphasis": "for road lovers.",
  "about.hero.sub":    "We started Scenic Routes because we were tired of GPS apps routing us through motorways. Every trip should feel like an adventure — we map the roads that make you pull over and stare.",
  "about.hero.explore":  "Explore Routes",
  "about.hero.sayHello": "Say Hello",

  // About-Seite — Stats
  "about.stats.routes":      "Curated Routes",
  "about.stats.countries":   "Countries",
  "about.stats.travellers":  "Travellers",
  "about.stats.continents":  "Continents",

  // About-Seite — Values
  "about.values.eyebrow":    "What we believe",
  "about.values.heading1":   "Three principles",
  "about.values.heading2":   "that guide us.",
  "about.values.v1.title":   "Slow Down",
  "about.values.v1.text":    "The fastest route is rarely the best one. We celebrate roads that make you pull over, breathe deep, and stay a little longer.",
  "about.values.v2.title":   "Go Off-Script",
  "about.values.v2.text":    "Every great road trip has an unplanned detour. We build tools that help you discover those moments — not avoid them.",
  "about.values.v3.title":   "Leave It Better",
  "about.values.v3.text":    "We only feature routes where travellers are welcome and nature is respected. Beautiful roads deserve careful guests.",

  // About-Seite — Mission
  "about.mission.eyebrow":  "Our Mission",
  "about.mission.heading1": "Every road tells",
  "about.mission.heading2": "a story.",
  "about.mission.p1":       "We believe the best journeys happen on roads that haven't been optimised for speed.",
  "about.mission.p2":       "is a curated collection of the world's most breathtaking drives — each one handpicked by people who understand that the journey is the destination.",
  "about.mission.p3":       "From alpine passes to coastal curves, we map the roads that reward the curious traveller with moments that GPS will never understand.",

  // About-Seite — Team
  "about.team.eyebrow":    "The Team",
  "about.team.heading1":   "The people behind",
  "about.team.heading2":   "the roads.",
  "about.team.sub":        "A small crew of passionate drivers, designers and engineers building the tool we always wished existed.",
  "about.team.role1":      "Co-Founder & Product",
  "about.team.bio1":       "Road tripper at heart. Built Scenic Routes because every great drive deserves to be discovered.",
  "about.team.role2":      "Co-Founder & Engineering",
  "about.team.bio2":       "The brain behind the tech. Builds every feature from the ground up and keeps everything running smoothly.",
  "about.team.role3":      "Design Manager",
  "about.team.bio3":       "Makes sure every pixel is in its right place. Turns complex ideas into clean, beautiful interfaces.",
  "about.team.smallTeam":  "A small team, big passion for the road.",
  "about.team.joinTeam":   "Join the team",

  // About-Seite — CTA
  "about.cta.eyebrow":       "Ready to explore?",
  "about.cta.heading1":      "Your next great",
  "about.cta.heading2":      "road trip starts here.",
  "about.cta.sub":           "Hundreds of handpicked routes. Endless open road.",
  "about.cta.browseRoutes":  "Browse Routes",
  "about.cta.createAccount": "Create Account",


  // ==================== Login-Seite (/login) ====================

  // Back-Link (abhängig vom redirect-Ziel)
  "login.back.explore":  "← Back to explore",
  "login.back.myTrips":  "← Back to my trips",
  "login.back.route":    "← Back to route",
  "login.back.about":    "← Back to about",
  "login.back.home":     "← Back to home",
  "login.back.default":  "← Go back",

  // Eyebrow & Hero-Text
  "login.eyebrow":    "Member Access",
  "login.h1.line1":   "Roads worth",
  "login.h1.line2":   "remembering",
  "login.sub":        "Sign in to save your favourite routes, build custom journeys, and unlock hidden destinations around the world",

  // Features (linke Spalte)
  "login.feat1.title": "Save your routes",
  "login.feat1.text":  "Bookmark any route and access it anytime, anywhere",
  "login.feat2.title": "Build custom trips",
  "login.feat2.text":  "Plan and personalise multi-day road trips with ease",
  "login.feat3.title": "Discover hidden gems",
  "login.feat3.text":  "Exclusive spots and insider tips for members only",

  // Tabs
  "login.tab.signIn":       "Sign In",
  "login.tab.createAccount": "Create Account",

  // Formulartitel
  "login.form.welcomeTitle": "Welcome back",
  "login.form.welcomeSub":   "Sign in to continue your journey",
  "login.form.joinTitle":    "Join the road",
  "login.form.joinSub":      "Create your free account today",
  "login.form.resetTitle":   "Reset password.",
  "login.form.resetSub":     "Enter your email and we'll send you a reset link",

  // Google-Button
  "login.google.continue": "Continue with Google",
  "login.google.loading":  "Loading Google Sign-In...",
  "login.google.notReady": "Google sign-in isn't ready yet, please try again in a second.",

  // Divider
  "login.divider.or": "or",

  // Platzhalter
  "login.placeholder.fullName": "Full Name",
  "login.placeholder.email":    "Email Address",
  "login.placeholder.password": "Password",

  // Passwort vergessen
  "login.forgotPassword": "Forgot your password?",
  "login.error.enterEmailFirst": "Please enter your email address first.",

  // Submit-Buttons
  "login.submit.signIn":        "Sign In",
  "login.submit.createAccount": "Create Account",
  "login.submit.loading":       "Loading...",
  "login.submit.sendResetLink": "Send Reset Link",
  "login.submit.sending":       "Sending...",

  // Wechsel-Links
  "login.switch.noAccount":    "Don't have an account?",
  "login.switch.signUp":       "Sign Up",
  "login.switch.haveAccount":  "Already have an account?",
  "login.switch.signIn":       "Sign In",
  "login.switch.backToSignIn": "← Back to Sign In",

  // Erfolgsmeldungen
  "login.success.welcomeBack": "Welcome back!",
  "login.error.emailInUse":    "This email is already in use. Please sign in instead.",
  // NEU: Pflichtfelder und verständliche Fehlermeldungen (statt Supabase-Originaltext)
  "login.error.nameRequired":     "Please enter your name.",
  "login.error.emailRequired":    "Please enter your email address.",
  "login.error.emailInvalid":     "This email address doesn't look right.",
  "login.error.passwordRequired": "Please enter a password.",
  "login.error.passwordTooShort": "Your password needs at least 6 characters.",
  "login.error.invalidCredentials": "Email or password is incorrect.",
  "login.error.emailNotConfirmed": "Please confirm your email first. We sent you a link.",
  "login.error.rateLimited":      "Too many attempts. Please wait a moment and try again.",
  "login.error.generic":          "Something went wrong. Please try again.",
  "login.passwordHint":           "At least 6 characters",

  // Bestätigungs-/Reset-Screen nach Registrierung
  "login.confirm.checkEmailTitle":   "Check your email",
  "login.confirm.confirmEmailTitle": "Confirm your email",
  "login.confirm.resetSentText":     "We've sent a password reset link to",
  "login.confirm.confirmSentText":   "We've sent a confirmation link to",
  "login.confirm.checkInbox":        "Please check your inbox to proceed.",
  "login.confirm.backToSignIn":      "Back to Sign In",

  // NEU: Zustimmung zu den Nutzungsbedingungen bei der Registrierung
  "login.terms.before":      "I accept the ",
  "login.terms.termsLink":   "Terms of Use",
  "login.terms.middle":      " and have read the ",
  "login.terms.privacyLink": "Privacy Policy",
  "login.terms.after":       ".",
  "login.terms.required":    "Please accept the Terms of Use to create an account.",
  // GEÄNDERT: ohne "Neu hier?" – der Hinweis steht jetzt bei Anmelden und Registrieren unter dem Google-Button
  "login.terms.googleBefore": "By continuing with Google you accept the ",
  "login.terms.googleMiddle": " and acknowledge the ",
  "login.terms.googleAfter":  ".",


  // ==================== Kontaktseite (/contact) ====================

  // NEU: Kontaktseite (/contact)
  "contact.title":          "Contact",
  "contact.intro":          "Questions, feedback or a legal concern? Write to us — we usually reply within 1–2 working days.",
  "contact.emailAlt":       "You can also email us directly at",
  "contact.field.name":     "Name",
  "contact.field.email":    "Email",
  "contact.field.topic":    "Topic",
  "contact.field.message":  "Message",
  "contact.topic.general":  "General question",
  "contact.topic.feedback": "Feedback & ideas",
  "contact.topic.privacy":  "Privacy / my data",
  "contact.topic.legal":    "Legal notice / report content",
  "contact.placeholder.message": "How can we help?",
  "contact.privacyNote.before": "We use your details only to answer your request. More in our ",
  "contact.privacyNote.link":   "Privacy Policy",
  "contact.submit":         "Send message",
  "contact.sending":        "Sending…",
  "contact.success.title":  "Thank you!",
  "contact.success.text":   "Your message has arrived. We'll get back to you by email as soon as possible.",
  "contact.success.again":  "Send another message",
  "contact.error.name":     "Please enter your name.",
  "contact.error.email":    "Please enter a valid email address.",
  "contact.error.message":  "Please write at least 10 characters.",
  "contact.error.rateLimited": "You've sent several messages in a short time. Please try again later or email us directly.",
  "contact.error.generic":  "Sending failed. Please try again or email us directly.",
  "contact.dsa.title":      "Central contact point (DSA)",
  "contact.dsa.text":       "This form and the email address above are our central contact point for users and authorities under Art. 11 and 12 of the Digital Services Act. Languages: German, English.",


  // ==================== Profil-Seite (/profile) inkl. Einstellungen ====================

  // Preferences-Seite / Preferences-Tab im Profil
  "prefs.title":        "Preferences",
  "prefs.subtitle":     "Units, language, map style and recommendations.",
  "prefs.distanceUnit": "Distance Unit",
  "prefs.language":     "Language",
  "prefs.startPage":    "Start Page",
  "prefs.mapStyle":     "Default Map Style",
  "prefs.km":           "Kilometers",
  "prefs.mi":           "Miles",
  "prefs.scenic":       "Scenic",
  "prefs.satellite":    "Satellite",

  // Subtab-Überschriften (Titel + Untertitel im Header der Megacard)
  "profile.subtab.profile.title":         "Profile",
  "profile.subtab.profile.subtitle":      "Manage your personal information.",
  "profile.subtab.pass.title":            "Traveller Pass",
  "profile.subtab.pass.subtitle":         "Your digital passport — stamps, routes and identity.",
  "profile.subtab.email.title":           "Email Address",
  "profile.subtab.email.subtitle":        "Manage your email address associated with your account.",
  "profile.subtab.password.title":        "Password",
  "profile.subtab.password.subtitle":     "Change the password used to sign in.",
  "profile.subtab.twofa.title":           "Two-Factor Authentication",
  "profile.subtab.twofa.subtitle":        "Add an extra layer of security to your account.",
  "profile.subtab.sessions.title":        "Sessions",
  "profile.subtab.sessions.subtitle":     "See where you're signed in and manage active sessions.",
  "profile.subtab.notifications.title":   "Notifications",
  "profile.subtab.notifications.subtitle": "Choose what you want to be notified about.",
  "profile.subtab.privacy.title":         "Privacy",
  "profile.subtab.privacy.subtitle":      "Control your visibility and data.",
  "profile.subtab.support.title":         "Support & Feedback",
  "profile.subtab.support.subtitle":      "Get help or send us your feedback.",
  "profile.subtab.about.title":           "About",
  "profile.subtab.about.subtitle":        "Version, legal and app information.",

  // Profile-Avatar
  "profile.avatar.change": "Change photo",
  "profile.avatar.upload": "Upload photo",
  "profile.avatar.remove": "Remove photo",
  "profile.avatar.confirmRemove": "Remove your current photo?",
  "profile.avatar.cancel": "Cancel",
  "profile.avatar.save": "Save",
  "profile.avatar.adjust": "Adjust photo",
  "profile.avatar.uploadError": "Couldn't upload photo",
  "profile.avatar.removeError": "Couldn't remove photo",


  // Sub-Navigation (Sidebar / mobile Tab-Leiste)
  "profile.nav.settings":     "Settings",
  "profile.nav.account":      "Account",
  "profile.nav.security":     "Security",
  "profile.nav.more":         "More",
  "profile.nav.emailShort":   "Email",
  "profile.nav.passwordShort": "Password",
  "profile.nav.twofaShort":   "2FA",
  "profile.nav.sessionsShort": "Sessions",
  "profile.nav.passShort":    "Pass",
  "profile.nav.notificationsShort": "Notifications",
  "profile.nav.privacyShort": "Privacy",
  "profile.nav.supportShort": "Support",
  "profile.nav.aboutShort":   "About",
  "profile.nav.myTrips":      "My Trips",

  // Mobile-Menü-Abschnitte
  "profile.mobile.navigate": "Navigate",
  "profile.mobile.account":  "Account",
  "profile.mobile.security": "Security",
  "profile.mobile.more":     "More",

  // Save-Button
  "profile.save.saving": "Saving...",

  // Profile-Info-Karte
  "profile.info.title":         "Profile Information",
  "profile.info.displayName":   "Display Name",
  "profile.info.displayNamePh": "Your display name",
  "profile.info.username":      "Username",
  "profile.info.usernamePh":    "Your username",
  "profile.info.country":       "Country",
  "profile.info.selectCountry": "Select country",
  // NEU: Land-Auswahl im Profil – „keine Angabe“ statt „Alle Länder“ und übersetzte Leer-Meldung
  "profile.info.noCountry":         "Not specified",
  "profile.info.noCountriesFound":  "No countries found",
  "profile.info.city":          "Your City",
  "profile.info.aboutYou":      "About You",
  "profile.info.aboutYouPh":    "Mountain lover. Scenic roads enthusiast.",
  "profile.info.memberSince":   "Member since",

  // Traveller-Stats-Karte
  "profile.stats.title":     "Traveller Stats",
  "profile.stats.trips":     "Trips",
  "profile.stats.countries": "Countries",
  "profile.stats.saved":     "Saved Routes",
  "profile.stats.distance":  "Distance Traveled",

  // Profile-Completion-Karte
  "profile.completion.title":       "Profile Completion",
  "profile.completion.hint":        "Complete your profile to unlock badges and personalize your experience.",
  "profile.completion.addPhoto":    "Add profile picture",
  "profile.completion.addAbout":    "Add about you",
  "profile.completion.addCountry":  "Add country",
  "profile.completion.connectEmail": "Connect your email",
  "profile.completion.setPreferences": "Set preferences",

  // Traveller-Pass-Mini-Karte
  "profile.passMini.title": "Traveller Pass",
  "profile.passMini.sub":   "Your passport to explore the world.",
  "profile.passMini.active": "Active",
  "profile.passMini.view":  "View My Passport",

  // Traveller Pass — Coming-Soon-Overlay (Feature noch nicht fertig, siehe TravellerPass.tsx)
  "profile.pass.comingSoonTitle": "Traveller Pass is on its way",
  "profile.pass.comingSoonText":  "We're putting the finishing touches on your digital passport. Check back soon.",

  // Danger Zone
  "profile.danger.title":  "Danger Zone",
  "profile.danger.text":   "Permanently delete your account and all of your data. This action cannot be undone.",
  "profile.danger.delete": "Delete Account",

  // Email-Tab
  "profile.email.current":    "Current Email Address",
  "profile.email.verified":   "Verified",
  "profile.email.unverified": "Unverified",
  "profile.email.newTitle":   "New Email Address",
  "profile.email.newPh":      "Enter new email address",
  "profile.email.confirmTitle": "Confirm With Password",
  "profile.email.confirmPh":  "Enter your current password",
  "profile.email.info":       "We will send a verification link to your new email address.",
  "profile.email.change":     "Change Email",
  "profile.email.sending":    "Sending...",
  "profile.email.currentPasswordRequired": "Please enter your current password to confirm.",
  "profile.email.newEmailRequired":        "Please enter a new email address.",
  "profile.email.incorrectPassword":       "Incorrect password.",
  "profile.email.verificationSent":        "A verification link has been sent to your new email address.",

  // Password-Tab
  "profile.password.title":     "Change Password",
  "profile.password.new":       "New Password",
  "profile.password.newPh":     "Enter a new password",
  "profile.password.confirm":   "Confirm New Password",
  "profile.password.confirmPh": "Confirm new password",
  "profile.password.change":    "Change Password",
  "profile.password.saving":    "Saving...",
  "profile.password.fillBothFields": "Please fill in both fields.",
  "profile.password.mismatch":       "Passwords do not match.",
  "profile.password.tooShort":       "Password must be at least 6 characters.",
  "profile.password.updateSuccess":  "Password updated successfully.",

  // 2FA-Tab
  "profile.twofa.title":      "Two-Factor Authentication",
  "profile.twofa.app":        "Authenticator App",
  "profile.twofa.comingSoon": "Coming soon — we're working on adding two-factor authentication.",

  // Sessions-Tab
  "profile.sessions.title":          "Active Sessions",
  "profile.sessions.thisDevice":     "This device",
  "profile.sessions.currentSession": "Current session · Active now",
  "profile.sessions.active":         "Active",
  "profile.sessions.signOutOthers":  "Sign Out Of All Other Sessions",
  "profile.sessions.signingOut":     "Signing out...",
  "profile.sessions.signedOutOthers": "Signed out of all other sessions.",

  // Notifications-Tab
  "profile.notif.title":          "Notifications",
  "profile.notif.nearby":         "New Routes Nearby",
  "profile.notif.nearbyText":     "Get notified about newly recommended routes near you.",
  "profile.notif.reminders":      "Trip Reminders",
  "profile.notif.remindersText":  "Get reminders for upcoming planned trips.",
  "profile.notif.community":      "Community Updates",
  "profile.notif.communityText":  "News and updates from Scenic Routes.",
  "profile.notif.emailSettings":  "Email Settings",

  // Privacy-Tab
  "profile.privacy.title":     "Privacy & Security",
  "profile.privacy.maps":      "Google Maps",
  "profile.privacy.mapsText":  "Load maps from Google Maps on route pages. Google may process your IP address and device information.",
  "profile.privacy.track":     "Track Activity",
  "profile.privacy.trackText": "Save your activity for personal statistics.",

  // Support-Tab
  "profile.support.title":     "Support & Feedback",
  "profile.support.faq":       "FAQ",
  "profile.support.contact":   "Contact Us",
  "profile.support.tutorials": "Tutorials & Help Articles",
  "profile.support.feedback":  "Send Feedback",

  // Support-Tab — Contact/Feedback-Einleitungstexte
  // GEÄNDERT: Verweis auf das Kontaktformular statt nur E-Mail
  "profile.support.contact.intro":  "Have a question or need help? Use our contact form — or email us directly.",
  "profile.support.feedback.intro": "We'd love to hear your feedback, ideas, or bug reports — send them via the form or by email.",
  // NEU: Buttons zum Kontaktformular
  "profile.support.contact.formButton":  "Open contact form",
  "profile.support.feedback.formButton": "Send feedback",

  // Support-Tab — FAQ-Einträge (Fragen & Antworten)
  "profile.support.faq.q1": "How do I save a route to “My Trips”?",
  "profile.support.faq.a1": "Open a route and tap the bookmark icon. It will then appear in your “My Trips” section.",
  "profile.support.faq.q2": "How do I change my account details?",
  "profile.support.faq.a2": "Go to Settings → Account → Profile, where you can edit your display name, country, and more.",
  "profile.support.faq.q3": "How do I delete my account?",
  "profile.support.faq.a3": "In Settings → Account → Profile, you'll find the “Danger Zone” with the option to permanently delete your account.",

  // About-Tab
  "profile.about.title":   "About",
  "profile.about.version": "Version",
  "profile.about.terms":   "Terms of Use",
  "profile.about.privacy": "Privacy Policy",
  "profile.about.imprint": "Impressum",

  // Konto-Löschen-Dialog
  "profile.delete.title":        "Delete your account?",
  "profile.delete.text":         "This will permanently delete your account, saved routes, and profile data. This action cannot be undone.",
  "profile.delete.typeConfirm":  "Type DELETE to confirm",
  "profile.delete.deleting":     "Deleting…",
  "profile.delete.sessionExpired": "Your session has expired. Please log in again.",
  "profile.delete.genericError":   "Something went wrong while deleting your account.",

  // Profile-Tab — allgemeine Fehler-/Erfolgsmeldungen beim Speichern
  "profile.avatarUploadError": "Error uploading avatar:",
  "profile.updateSuccess":     "Profile updated successfully!",

  // ==================== SEO: Seitentitel und Beschreibungen (Metadaten, Issue #40) ====================
  // Server-seitig über translate() in lib/seo.ts bzw. lib/routeSeo.ts. Titel ohne " | Scenic Routes"
  // (ergänzt das Title-Template), ausser seo.home.title. {title} wird ersetzt.
  "seo.home.title": "Scenic Routes – The World's Most Beautiful Driving Routes",
  "seo.home.description": "Discover the world's most breathtaking driving routes – alpine passes, coastal roads and scenic drives with maps, highlights and travel tips.",
  "seo.ogAlt": "Scenic Routes – the world's most beautiful driving routes",
  "seo.explore.title": "Explore Scenic Driving Routes",
  "seo.explore.description": "Browse scenic drives worldwide – filter alpine passes, coastal roads and road trips by country, duration and scenery.",
  "seo.plan.title": "Plan Your Road Trip",
  "seo.plan.description": "Plan your road trip along the world's most scenic routes – combine passes, coastal roads and stops into your own itinerary.",
  "seo.about.title": "About Us",
  "seo.about.description": "The story behind Scenic Routes: a hand-picked collection of the world's most beautiful roads, curated by people who love to drive.",
  "seo.contact.title": "Contact",
  "seo.contact.description": "Get in touch with the Scenic Routes team – questions, feedback, route suggestions or press enquiries.",
  "seo.support.title": "Support",
  "seo.support.description": "Help and answers around Scenic Routes – your account, saved routes and trip planning.",
  "seo.login.title": "Log In",
  "seo.login.description": "Log in or create your Scenic Routes account.",
  "seo.myTrips.title": "My Trips",
  "seo.myTrips.description": "Your saved scenic routes and planned road trips.",
  "seo.profile.title": "Profile",
  "seo.profile.description": "Manage your Scenic Routes profile and settings.",
  "seo.resetPassword.title": "Reset Password",
  "seo.resetPassword.description": "Set a new password for your Scenic Routes account.",
  "seo.trip.title": "Trip Builder",
  "seo.trip.description": "Build and edit your road trip day by day.",
  "seo.route.fallbackDescription": "{title} – scenic driving route with map, highlights, best season and practical tips.",
  "seo.route.notFound": "Route not found",

} as const;
