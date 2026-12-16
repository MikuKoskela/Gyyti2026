import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowDown,
  ArrowRight,
  Building2,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  Dumbbell,
  GraduationCap,
  Leaf,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Monitor,
  Moon,
  Palette,
  RouteIcon,
  ShieldCheck,
  Sparkles,
  Sun,
  Ticket,
  Users,
  X,
} from "lucide-react";
import { useEffect, useState } from "react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { RideWebApp } from "@/components/RideWebApp";
import { RoutePlanningAnimation } from "@/components/RoutePlanningAnimation";
import { detectLang, storeUrl, translations, type Lang } from "@/lib/i18n";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Gyyti – Kimppakyydit ja kyydit Suomessa" },
      {
        name: "description",
        content: "Etsi kimppakyytejä ja tarjoa vapaita paikkoja Suomessa. Hae kyytiä esimerkiksi reitille Tampereelta Turkuun tai kaupunkien välillä.",
      },
      { property: "og:title", content: "Gyyti – Kimppakyydit ja kyydit Suomessa" },
      {
        property: "og:description",
        content: "Etsi kimppakyytejä ja tarjoa vapaita paikkoja Suomessa. Hae kyytiä esimerkiksi reitille Tampereelta Turkuun tai kaupunkien välillä.",
      },
      { property: "og:type", content: "website" },
      { property: "og:site_name", content: "Gyyti" },
      { property: "og:url", content: "https://gyyti.com/" },
      { property: "og:locale", content: "fi_FI" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Gyyti – Kimppakyydit ja kyydit Suomessa" },
      {
        name: "twitter:description",
        content: "Etsi kimppakyytejä ja tarjoa vapaita paikkoja Suomessa. Hae kyytiä esimerkiksi reitille Tampereelta Turkuun tai kaupunkien välillä.",
      },
    ],
    links: [{ rel: "canonical", href: "https://gyyti.com/" }],
  }),
  component: Index,
});

const useCaseIcons: LucideIcon[] = [CalendarDays, Building2, Dumbbell, GraduationCap, Users];
const useCaseImages = [
  "/use-case-events.webp",
  "/use-case-commuting.webp",
  "/use-case-workouts.webp",
  "/use-case-universities.webp",
  "/use-case-housing.webp",
];
const useCasePhotoUrls = [
  "https://unsplash.com/photos/people-gathering-on-concert-during-daytime-eiQqGBAMgIE",
  "https://unsplash.com/photos/a-group-of-people-walking-down-a-street-next-to-tall-buildings-DanOxaF3CsY",
  "https://unsplash.com/photos/men-and-women-running-on-sea-shore-c59hEeerAaI",
  "https://unsplash.com/photos/students-talking-and-laughing-in-a-lecture-hall-TB5HpfJf7mA",
  "https://unsplash.com/photos/a-group-of-people-sitting-on-a-couch-in-a-living-room-W5phBffrIH4",
];
const eventCardPhotos = [
  "/event-winter-concert.webp",
  "/event-hockey-night.webp",
  "/event-spring-festival.webp",
] as const;
const featureIcons: LucideIcon[] = [Sparkles, RouteIcon, MessageCircle, Check, Users, Clock3, ShieldCheck, Leaf];
type Theme = "system" | "light" | "dark";
type GeoSeoContent = {
  heading: string;
  intro: string;
  routesHeading: string;
  routes: string[];
  availability: string;
  faqHeading: string;
  faqs: { question: string; answer: string }[];
};

const geoSeoContent: Record<Lang, GeoSeoContent> = {
  fi: {
    heading: "Kimppakyydit ja kyydit Suomessa",
    intro: "Etsitkö kyytiä kaupungista toiseen tai matkaseuraa samalle reitille? Gyyti auttaa etsimään avoimia kyytejä ja yhdistämään samaan suuntaan kulkevia ihmisiä Suomessa.",
    routesHeading: "Esimerkkejä kaupunkien välisistä reittihauista",
    routes: [
      "Tampereelta Turkuun",
      "Turusta Tampereelle",
      "Helsingistä Tampereelle",
      "Tampereelta Helsinkiin",
      "Jyväskylästä Helsinkiin",
      "Oulusta Kuopioon",
    ],
    availability: "Nämä ovat esimerkkejä hakureiteistä, eivät lupaus saatavilla olevista kyydeistä. Avoimet kyydit riippuvat käyttäjien kulloinkin julkaisemista matkoista.",
    faqHeading: "Usein kysyttyä kimppakyydeistä",
    faqs: [
      {
        question: "Mikä kimppakyyti on?",
        answer: "Kimppakyydissä samaan suuntaan matkustavat jakavat automatkan. Kuljettaja voi tarjota vapaita paikkoja, ja matkustaja voi etsiä itselleen sopivaa kyytiä.",
      },
      {
        question: "Miten löydän kyydin Tampereelta Turkuun?",
        answer: "Hae Gyyti-kyydinhaussa lähtöpaikaksi Tampere ja määränpääksi Turku. Näet ilmoitetut avoimet kyydit, jos niitä on saatavilla. Reitti on esimerkki hakutavasta, eikä se tarkoita, että kyseiselle välille olisi aina kyytejä.",
      },
      {
        question: "Voinko etsiä kyytejä eri kaupunkien välillä?",
        answer: "Voit hakea esimerkiksi reittejä Helsingistä Tampereelle, Turusta Tampereelle tai Jyväskylästä Helsinkiin. Kyydit perustuvat käyttäjien julkaisemiin matkoihin, joten tarjonta ja saatavuus vaihtelevat.",
      },
    ],
  },
  en: {
    heading: "Shared rides and carpooling in Finland",
    intro: "Looking for a ride between cities or someone travelling the same way? Gyyti helps people find open rides and connect with others travelling in the same direction in Finland.",
    routesHeading: "Examples of city-to-city ride searches",
    routes: [
      "Tampere to Turku",
      "Turku to Tampere",
      "Helsinki to Tampere",
      "Tampere to Helsinki",
      "Jyväskylä to Helsinki",
      "Oulu to Kuopio",
    ],
    availability: "These are example searches, not a promise that rides are available. Open rides depend on trips currently posted by users.",
    faqHeading: "Frequently asked questions about shared rides",
    faqs: [
      {
        question: "What is a shared ride?",
        answer: "A shared ride is a car journey shared by people travelling in the same direction. Drivers can offer spare seats, and passengers can look for a ride that suits them.",
      },
      {
        question: "How do I find a ride from Tampere to Turku?",
        answer: "Search Gyyti for Tampere as your starting point and Turku as your destination. You can see posted open rides if any are available. This route is an example search, not a guarantee of rides on that route.",
      },
      {
        question: "Can I search for rides between different Finnish cities?",
        answer: "You can search routes such as Helsinki to Tampere, Turku to Tampere or Jyväskylä to Helsinki. Rides depend on trips posted by users, so availability varies.",
      },
    ],
  },
};

function BrandMark() {
  return (
    <a className="brand-mark-link" href="/" aria-label="Gyyti">
      <img className="brand-logo" src="/Gyyti-light.png" alt="Gyyti" />
    </a>
  );
}

function RoadNetwork({ dense = false }: { dense?: boolean }) {
  return (
    <svg className="road-network" viewBox="0 0 1440 900" aria-hidden="true">
      <g className="roads-static">
        <path d="M-60 690 C190 640 282 365 500 402 S790 720 1510 460" />
        <path d="M110 960 C230 680 430 620 566 334 S810 120 940 -40" />
        <path d="M-20 250 C240 180 430 250 610 188 S910 230 1460 78" />
        <path d="M1040 940 C970 700 1090 590 1010 410 S810 260 730 -30" />
        {dense && <path d="M-40 520 C240 470 350 760 680 648 S1090 550 1490 720" />}
      </g>
      <g className="roads-pulse">
        <path d="M-60 690 C190 640 282 365 500 402 S790 720 1510 460" />
        <path d="M110 960 C230 680 430 620 566 334 S810 120 940 -40" />
        <path d="M-20 250 C240 180 430 250 610 188 S910 230 1460 78" />
      </g>
      <g className="route-points">
        <circle cx="500" cy="402" r="5" />
        <circle cx="1010" cy="410" r="5" />
        <circle cx="610" cy="188" r="5" />
      </g>
    </svg>
  );
}

function ScopeImpactIllustration({ title }: { title: string }) {
  return (
    <svg
      className="scope-impact-illustration"
      viewBox="0 0 560 390"
      role="img"
      aria-labelledby="scope-illustration-title scope-illustration-description"
    >
      <title id="scope-illustration-title">{title}</title>
      <desc id="scope-illustration-description">{title}</desc>
      <defs>
        <linearGradient id="scope-card-fill" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--scope-card-start)" />
          <stop offset="100%" stopColor="var(--scope-card-end)" />
        </linearGradient>
        <linearGradient id="scope-route-stroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="var(--brand-blue)" stopOpacity=".2" />
          <stop offset="50%" stopColor="var(--scope-route)" />
          <stop offset="100%" stopColor="var(--brand-blue)" stopOpacity=".25" />
        </linearGradient>
        <radialGradient id="scope-glow">
          <stop offset="0%" stopColor="var(--map-glow)" stopOpacity=".2" />
          <stop offset="100%" stopColor="var(--map-glow)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect x="1" y="1" width="558" height="388" rx="26" fill="url(#scope-card-fill)" stroke="var(--scope-route)" strokeOpacity=".3" />
      <circle cx="468" cy="88" r="142" fill="url(#scope-glow)" />
      <path d="M32 280H528M32 310H528M32 340H528M80 250V360M160 250V360M240 250V360M320 250V360M400 250V360M480 250V360" stroke="var(--scope-route)" strokeOpacity=".12" />
      <text x="36" y="47" fill="var(--scope-label)" fontFamily="Space Grotesk, sans-serif" fontSize="11" fontWeight="600" letterSpacing="2.2">{title.toLocaleUpperCase()}</text>
      <path d="M91 164C144 164 159 137 214 137s75 53 131 53 73-26 124-26" fill="none" stroke="var(--scope-card-end)" strokeWidth="13" strokeLinecap="round" />
      <path d="M91 164C144 164 159 137 214 137s75 53 131 53 73-26 124-26" fill="none" stroke="url(#scope-route-stroke)" strokeWidth="2.5" strokeLinecap="round" />
      {[91, 214, 345, 469].map((x, index) => (
        <circle key={x} cx={x} cy={[164, 137, 190, 164][index]} r={index === 1 || index === 2 ? 4 : 3} fill="var(--scope-node)" />
      ))}
      {["01", "02", "03"].map((number, index) => (
        <g key={number} transform={`translate(${[20, 209, 398][index]} 222)`}>
          <rect width="142" height="96" rx="15" fill="var(--scope-card-end)" fillOpacity=".82" stroke="var(--scope-route)" strokeOpacity=".35" />
          <text x="16" y="38" fill="var(--scope-node)" fontFamily="Space Grotesk, sans-serif" fontSize="12" fontWeight="700" letterSpacing="1.5">{`SCOPE ${number}`}</text>
          <path d="M16 67H126" stroke="var(--scope-route)" strokeOpacity=".3" />
          <circle cx="120" cy="67" r="3" fill="var(--scope-route)" fillOpacity=".8" />
        </g>
      ))}
    </svg>
  );
}


function Index() {
  const [lang, setLang] = useState<Lang>("fi");
  const [theme, setTheme] = useState<Theme>("system");
  const [menuOpen, setMenuOpen] = useState(false);
  const [reportOpen, setReportOpen] = useState(false);
  const [contactOpen, setContactOpen] = useState(false);
  const [eventView, setEventView] = useState<"participants" | "planners">("participants");
  const [openUseCases, setOpenUseCases] = useState<number[]>([]);
  const t = translations[lang];
  const planner = t.events.plannerShowcase;
  const geoContent = geoSeoContent[lang];

  useEffect(() => { setLang(detectLang()); }, []);
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem("gyyti-theme");
      if (savedTheme === "system" || savedTheme === "light" || savedTheme === "dark") {
        setTheme(savedTheme);
      }
    } catch (error) {
      console.warn("[Gyyti] Could not read the saved color theme", error);
    }
  }, []);
  useEffect(() => {
    const systemTheme = window.matchMedia("(prefers-color-scheme: dark)");
    const applyTheme = () => {
      const isDark = theme === "dark" || (theme === "system" && systemTheme.matches);
      document.documentElement.classList.toggle("dark", isDark);
      document.documentElement.style.colorScheme = isDark ? "dark" : "light";
    };

    applyTheme();
    systemTheme.addEventListener("change", applyTheme);
    return () => systemTheme.removeEventListener("change", applyTheme);
  }, [theme]);
  const changeLang = (next: Lang) => {
    setLang(next);
    try { localStorage.setItem("gyyti-lang", next); } catch {}
  };

  const changeTheme = (next: Theme) => {
    setTheme(next);
    try {
      localStorage.setItem("gyyti-theme", next);
    } catch (error) {
      console.warn("[Gyyti] Could not save the color theme", error);
    }
  };

  const logAction = (action: string) => console.log(`[Gyyti] ${action}`);
  const openStore = () => {
    const url = storeUrl();
    logAction(`Avaa sovelluskauppa: ${url}`);
    window.open(url, "_blank", "noopener");
  };

  const LangSwitch = (
    <div className="lang-switch" role="group" aria-label={t.langLabel}>
      {(["fi", "en"] as const).map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => changeLang(l)}>{l.toUpperCase()}</button>
      ))}
    </div>
  );
  const ThemeSwitch = (
    <div className="theme-switch" role="group" aria-label={lang === "fi" ? "Väriteema" : "Color theme"}>
      <button
        type="button"
        aria-label={lang === "fi" ? "Laitteen teema" : "System theme"}
        title={lang === "fi" ? "Laitteen teema" : "System theme"}
        aria-pressed={theme === "system"}
        onClick={() => changeTheme("system")}
      >
        <Monitor size={14} aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label={lang === "fi" ? "Vaalea teema" : "Light theme"}
        title={lang === "fi" ? "Vaalea teema" : "Light theme"}
        aria-pressed={theme === "light"}
        onClick={() => changeTheme("light")}
      >
        <Sun size={14} aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label={lang === "fi" ? "Tumma teema" : "Dark theme"}
        title={lang === "fi" ? "Tumma teema" : "Dark theme"}
        aria-pressed={theme === "dark"}
        onClick={() => changeTheme("dark")}
      >
        <Moon size={14} aria-hidden="true" />
      </button>
    </div>
  );

  return (
    <main className="site-shell min-h-screen overflow-hidden bg-background text-foreground">
      <div className="site-background-area">
        <header className="glass-nav">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
          <BrandMark />
          <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
            <a href="#ominaisuudet">{t.nav.service}</a>
            <a href="#optimointi">{t.nav.tech}</a>
            <a href="#kayttokohteet">{t.nav.useCases}</a>
            <a href="#yhteiso">{t.nav.community}</a>
          </nav>
          <div className="flex items-center gap-3">
            {LangSwitch}
            {ThemeSwitch}
            <div className="hidden md:block">
              <Button onClick={openStore}>{t.download} <ArrowRight size={16} /></Button>
            </div>
            <Button
              variant="ghost"
              className="size-11 px-0 md:hidden"
              aria-label={menuOpen ? t.menuClose : t.menuOpen}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>
        {menuOpen && (
          <nav className="mobile-menu" aria-label="Mobile">
            <a href="#ominaisuudet" onClick={() => setMenuOpen(false)}>{t.nav.service}</a>
            <a href="#optimointi" onClick={() => setMenuOpen(false)}>{t.nav.tech}</a>
            <a href="#kayttokohteet" onClick={() => setMenuOpen(false)}>{t.nav.useCases}</a>
            <a href="#yhteiso" onClick={() => setMenuOpen(false)}>{t.nav.community}</a>
          </nav>
        )}
      </header>

      <RideWebApp lang={lang} onDownload={openStore} />

      <section id="events" className="content-section event-section bg-secondary">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="section-heading event-heading">
            <div>
              <p className="eyebrow">{t.events.eyebrow}</p>
              <h2>{t.events.title}</h2>
            </div>
            <p>{t.events.intro}</p>
          </div>
          <div className="event-view-switch" role="group" aria-label={t.events.viewLabel}>
            <button type="button" aria-pressed={eventView === "participants"} onClick={() => setEventView("participants")}>
              <Users size={16} aria-hidden="true" />{t.events.participants}
            </button>
            <button type="button" aria-pressed={eventView === "planners"} onClick={() => setEventView("planners")}>
              <Palette size={16} aria-hidden="true" />{t.events.planners}
            </button>
          </div>
          {eventView === "participants" ? (
            <div className="event-participant-layout">
              <div className="event-showcase">
                <div className="event-showcase-heading">
                  <div><p className="event-overline">{t.events.upcoming}</p><h3>{t.events.discover}</h3></div>
                  <CalendarDays size={22} aria-hidden="true" />
                </div>
                <div className="event-card-grid">
                  {t.events.cards.map((event, index) => {
                    const photo = eventCardPhotos[index] ?? eventCardPhotos[0];
                    return (
                      <article className={`event-card event-card-${index + 1}`} key={event.title}>
                        <img className="event-card-image" src={photo} alt="" loading="lazy" decoding="async" />
                        <div className="event-card-topline"><span>{event.kind}</span><span>{event.date}</span></div>
                        <div className="event-card-content">
                          <h4>{event.title}</h4>
                          <p><MapPin size={14} aria-hidden="true" />{event.place}</p>
                        </div>
                        <div className="event-card-groups"><Users size={14} aria-hidden="true" />{event.groups}</div>
                      </article>
                    );
                  })}
                </div>
              </div>
              <aside className="event-group-panel">
                <span className="event-panel-icon"><Users size={20} aria-hidden="true" /></span>
                <p className="eyebrow">{t.events.groupEyebrow}</p>
                <h3>{t.events.groupTitle}</h3>
                <p>{t.events.groupText}</p>
                <div className="event-group-route">
                  <span><i />{t.events.groupStart}</span>
                  <span className="event-route-line" aria-hidden="true" />
                  <span><i />{t.events.groupEnd}</span>
                </div>
                <p className="event-group-note">{t.events.groupNote}</p>
              </aside>
            </div>
          ) : (
            <div className="planner-event-content">
              <section className="planner-campaign-hero" aria-labelledby="planner-campaign-title">
                <div className="planner-campaign-copy">
                  <p className="planner-campaign-eyebrow">{planner.eyebrow}</p>
                  <h3 id="planner-campaign-title"><span>{planner.headlineLead}</span> <span>{planner.headlineAccent}</span></h3>
                  <p className="planner-campaign-intro">{planner.intro}</p>
                  <div className="planner-campaign-actions">
                    <button className="planner-book-button" type="button" onClick={() => setContactOpen(true)}>
                      {planner.bookDemo}<ArrowRight size={17} aria-hidden="true" />
                    </button>
                    <button
                      className="planner-themes-button"
                      type="button"
                      aria-controls="planner-theme-gallery"
                      onClick={() => {
                        const themeGallery = document.getElementById("planner-theme-gallery");
                        if (!themeGallery) return;
                        themeGallery.scrollIntoView({
                          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth",
                          block: "start",
                        });
                        themeGallery.focus({ preventScroll: true });
                      }}
                    >
                      {planner.browseThemes}<ArrowDown size={16} aria-hidden="true" />
                    </button>
                  </div>
                  <p className="planner-campaign-audience">{planner.audience}</p>
                </div>
                <div className="planner-phone-stage" role="img" aria-label={planner.previewAlt}>
                  <img
                    className="planner-event-photo"
                    src="/Eventphoto.PNG"
                    alt=""
                    decoding="async"
                  />
                </div>
              </section>
              <section className="planner-metrics" aria-label={planner.metricsLabel}>
                {planner.metrics.map((metric) => (
                  <article className="planner-metric-card" key={metric.value}>
                    <strong className="planner-metric-value">{metric.value}</strong>
                    <p>{metric.text}</p>
                    {metric.source && <small>{metric.source}</small>}
                  </article>
                ))}
              </section>
              <section id="planner-theme-gallery" className="planner-theme-gallery" tabIndex={-1} aria-labelledby="planner-theme-title">
                <div className="planner-theme-heading">
                  <div><p className="planner-campaign-eyebrow">{planner.demoLabel}</p><h4 id="planner-theme-title">{planner.themesTitle}</h4></div>
                  <p>{planner.themesIntro}</p>
                </div>
                <div className="planner-theme-grid">
                  {planner.themes.map((theme, index) => (
                    <article className={`planner-theme-card planner-theme-card-${index + 1}`} key={theme.title}>
                      <span className="planner-theme-art" aria-hidden="true"><i /><i /><i /></span>
                      <div><h5>{theme.title}</h5><p>{theme.text}</p></div>
                      <ArrowRight size={17} aria-hidden="true" />
                    </article>
                  ))}
                </div>
              </section>
              <p className="planner-demo-note">{planner.demoNote}</p>
            </div>
          )}
        </div>
      </section>

      <section id="ominaisuudet" className="content-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="section-heading">
            <div><p className="eyebrow">{t.features.eyebrow}</p><h2>{t.features.title}</h2></div>
            <p>{t.features.text}</p>
          </div>
          <div className="feature-grid">
            {t.features.items.map(([title, text], index) => {
              const Icon = featureIcons[index] ?? Sparkles;
              return (
                <article className="feature-item" key={title}>
                  <span className="feature-index">{String(index + 1).padStart(2, "0")}</span>
                  <Icon size={22} />
                  <h3>{title}</h3>
                  <p>{text}</p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="optimointi" className="content-section bg-secondary">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-2">
          <RoutePlanningAnimation
            label={t.optim.visual}
            description={t.optim.text}
            originLabel={t.optim.visualOrigin}
            destinationLabel={t.optim.visualDestination}
            pickupLabel={t.optim.visualPickup}
          />
          <div>
            <p className="eyebrow">{t.optim.eyebrow}</p>
            <h2>{t.optim.title}</h2>
            <p className="section-copy">{t.optim.text}</p>
            <div className="metric-row"><span><b>01</b> {t.optim.m1}</span><span><b>02</b> {t.optim.m2}</span></div>
          </div>
        </div>
      </section>

      <section id="kayttokohteet" className="content-section">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="section-heading">
            <div><p className="eyebrow">{t.useCases.eyebrow}</p><h2>{t.useCases.title}</h2></div>
            <p>{t.useCases.intro}</p>
          </div>
          <div className="use-case-list">
            {t.useCases.items.map((item, index) => {
              const Icon = useCaseIcons[index] ?? Users;
              const isOpen = openUseCases.includes(index);
              const triggerId = `use-case-trigger-${index}`;
              const panelId = `use-case-panel-${index}`;
              return (
                <article className={`use-case-entry${isOpen ? " is-open" : ""}`} key={item.title}>
                  <button
                    id={triggerId}
                    type="button"
                    className="use-case-trigger"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenUseCases((open) => (
                      open.includes(index) ? open.filter((itemIndex) => itemIndex !== index) : [...open, index]
                    ))}
                  >
                    <span className="use-case-number">{String(index + 1).padStart(2, "0")}</span>
                    <Icon size={23} aria-hidden="true" />
                    <strong>{item.title}</strong>
                    <span className="use-case-toggle-label">{isOpen ? t.useCases.close : t.useCases.open}</span>
                    <ChevronRight className="use-case-chevron" size={20} aria-hidden="true" />
                  </button>
                  <div id={panelId} className="use-case-panel" role="region" aria-labelledby={triggerId} hidden={!isOpen}>
                    <div className="use-case-photo">
                      <img src={useCaseImages[index]} alt={item.imageAlt} loading="lazy" />
                      <a href={useCasePhotoUrls[index]} target="_blank" rel="noreferrer">{t.useCases.photoCredit}</a>
                    </div>
                    <div className="use-case-copy">
                      <p className="use-case-badge"><span />{t.useCases.sharedRide}</p>
                      <h3>{item.lead}</h3>
                      <p>{item.description}</p>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="content-section bg-secondary">
        <div className="scope-content mx-auto max-w-7xl px-5 sm:px-8">
          <div className="scope-copy">
            <p className="eyebrow">Scope 1–3</p>
            <h2>{t.scope.title}</h2>
            <p className="section-copy">{t.scope.text}</p>
          </div>
          <div className="scope-visual">
            <ScopeImpactIllustration title={t.scope.illustrationTitle} />
          </div>
        </div>
        <div className="scope-details mx-auto max-w-7xl px-5 sm:px-8">
          {t.scope.items.map((item, index) => (
            <article className="scope-detail" key={item.name}>
              <p className="scope-detail-label"><span>{`0${index + 1}`}</span>{item.name}</p>
              <p className="scope-detail-title">{item.category}</p>
              <p className="scope-detail-description">{item.description}</p>
              <p className={`scope-influence scope-influence-${index + 1}`}><span />{item.influence}</p>
            </article>
          ))}
        </div>
        <div className="scope-actions mx-auto mt-8 flex max-w-7xl flex-wrap gap-3 px-5 sm:px-8">
          <Button variant="outline" onClick={() => logAction("Pyydä raportoinnin esittely")}>{t.scope.cta} <ArrowRight size={16} /></Button>
          <Button onClick={() => setReportOpen(true)}>{t.scope.report} <ArrowRight size={16} /></Button>
        </div>
      </section>

      <Dialog open={reportOpen} onOpenChange={setReportOpen}>
        <DialogContent className="h-[92vh] w-[min(96vw,1100px)] max-w-none grid-rows-[auto_minmax(0,1fr)] gap-3 overflow-hidden p-5 sm:p-6">
          <DialogHeader>
            <DialogTitle>{t.scope.title}</DialogTitle>
          </DialogHeader>
          <iframe
            className="h-full min-h-0 w-full rounded-md border-0"
            src="/GyytiRaportointi.pdf"
            title={t.scope.report}
          />
        </DialogContent>
      </Dialog>

      <Dialog open={contactOpen} onOpenChange={setContactOpen}>
        <DialogContent closeLabel={lang === "fi" ? "Sulje" : "Close"} className="contact-dialog w-[min(94vw,800px)] max-h-[90vh] grid-rows-[auto_auto_auto_minmax(0,1fr)_auto] gap-0 overflow-y-auto p-0">
          <div className="contact-dialog-art" aria-hidden="true">
            <span className="contact-dialog-art-mark">G</span>
            <i className="contact-dialog-art-line contact-dialog-art-line-one" />
            <i className="contact-dialog-art-line contact-dialog-art-line-two" />
          </div>
          <DialogHeader className="px-6 pt-5">
            <p className="eyebrow">{t.footer.contact}</p>
            <DialogTitle>{t.footer.formTitle}</DialogTitle>
            <DialogDescription>{t.footer.formDescription}</DialogDescription>
          </DialogHeader>
          <iframe
            key={lang}
            className="contact-form-embed mx-auto w-full border-0 px-4 pt-3"
            src={`https://tally.so/embed/${lang === "fi" ? "Z9jvrv" : "jeaYL9"}?alignLeft=1&hideTitle=1&transparentBackground=1`}
            title={t.footer.formTitle}
            loading="eager"
          />
          <p className="px-6 pb-2 text-sm text-muted-foreground">{t.footer.privacyFormNotice}</p>
          <p className="px-6 pb-6 text-sm">
            <Link to="/privacy" className="font-medium underline underline-offset-2">{t.footer.privacy}</Link>
          </p>
        </DialogContent>
      </Dialog>

      <section className="content-section bg-secondary" aria-labelledby="geo-seo-heading">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{lang === "fi" ? "Kimppakyydit Suomessa" : "Shared rides in Finland"}</p>
              <h2 id="geo-seo-heading">{geoContent.heading}</h2>
            </div>
            <p>{geoContent.intro}</p>
          </div>
          <div className="grid gap-8 lg:grid-cols-2">
            <section aria-labelledby="geo-routes-heading">
              <h3 id="geo-routes-heading" className="text-xl font-semibold">{geoContent.routesHeading}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {geoContent.routes.map((route) => (
                  <li className="rounded-full border border-border bg-background px-4 py-2 text-sm" key={route}>{route}</li>
                ))}
              </ul>
              <p className="mt-4 text-sm leading-6 text-muted-foreground">{geoContent.availability}</p>
            </section>
            <section aria-labelledby="geo-faq-heading">
              <h3 id="geo-faq-heading" className="text-xl font-semibold">{geoContent.faqHeading}</h3>
              <div className="mt-4 space-y-5">
                {geoContent.faqs.map((faq) => (
                  <article key={faq.question}>
                    <h4 className="font-semibold">{faq.question}</h4>
                    <p className="mt-1 text-sm leading-6 text-muted-foreground">{faq.answer}</p>
                  </article>
                ))}
              </div>
            </section>
          </div>
        </div>
      </section>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "Organization",
                "@id": "https://gyyti.com/#organization",
                name: "Gyyti",
                url: "https://gyyti.com/",
                email: "hello@gyyti.com",
                sameAs: [
                  "https://www.instagram.com/gyytiapp/",
                  "https://www.tiktok.com/@gyytiapp",
                ],
              },
              {
                "@type": "WebSite",
                "@id": "https://gyyti.com/#website",
                name: "Gyyti",
                url: "https://gyyti.com/",
                inLanguage: "fi",
                publisher: { "@id": "https://gyyti.com/#organization" },
              },
              {
                "@type": "FAQPage",
                mainEntity: geoSeoContent.fi.faqs.map(({ question, answer }) => ({
                  "@type": "Question",
                  name: question,
                  acceptedAnswer: { "@type": "Answer", text: answer },
                })),
              },
            ],
          }),
        }}
      />
      </div>

      <section id="yhteiso" className="community-section">
        <div className="relative z-10 mx-auto max-w-3xl px-5 text-center">
          <p className="eyebrow text-primary-foreground/70">{t.community.eyebrow}</p>
          <h2>{t.community.title}</h2>
          <p>{t.community.text}</p>
          <a className="community-link" href="https://chat.whatsapp.com/LW6NozXnVJZ65P5m5cbIGP" target="_blank" rel="noreferrer" onClick={() => logAction("Liity WhatsApp-yhteisöön")}>
            <MessageCircle size={19} /> {t.community.cta} <ArrowRight size={17} />
          </a>
        </div>
      </section>

      <footer className="site-footer">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 sm:px-8 lg:grid-cols-[1.6fr_repeat(3,1fr)]">
          <div><BrandMark /><p className="footer-description mt-5 max-w-sm text-sm leading-6 text-muted-foreground">{t.footer.text}</p></div>
          <div><h3>{t.download}</h3><button onClick={openStore}>App Store</button><button onClick={openStore}>Google Play</button></div>
          <div>
            <h3>{t.footer.contact}</h3>
            <button type="button" onClick={() => setContactOpen(true)}>{t.footer.form}</button>
            <span className="footer-email"><Mail size={14} /> hello@gyyti.com</span>
            <Link to="/privacy">{t.footer.privacy}</Link>
          </div>
          <div >
            <h3>{t.footer.follow}</h3>
            <a href="https://www.instagram.com/gyytiapp/" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://www.tiktok.com/@gyytiapp?lang=en" target="_blank" rel="noreferrer">TikTok</a>
          </div>
        </div>
        <div className="footer-base"><span>© 2026 Gyyti</span><span>{t.footer.made}</span></div>
      </footer>

    </main>
  );
}
