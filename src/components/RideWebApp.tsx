import { useCallback, useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Clock3,
  MapPin,
  Search,
  Users,
} from "lucide-react";
import type { Lang } from "@/lib/i18n";

interface RideStop {
  name: string;
  time?: string;
  order?: number;
}

interface DriverRide {
  id: string;
  price: number;
  capacity: number;
  route: { stops: RideStop[] };
}

const API_URL = (import.meta.env["VITE_GYYTI_API_URL"] || "https://api.gyyti.com/api").replace(
  /\/+$/,
  "",
);

const copy = {
  fi: {
    eyebrow: "Gyyti verkossa",
    title: "Löydä kimppakyyti",
    accent: "Suomessa.",
    intro:
      "Löydä kimppakyyti Suomessa. Tutustu lähteviin kyyteihin suoraan sovelluksesta.",
    download: "Lataa Gyyti",
    liveLabel: "Suomen reitit",
    from: "Mistä",
    to: "Minne",
    fromPlaceholder: "Lähtö sijainti",
    toPlaceholder: "Kaupunki tai paikkakunta",
    search: "Suodata kyytejä",
    loading: "Ladataan kyytejä…",
    noRides: "Näillä hakuehdoilla ei löytynyt kyytejä.",
    noData: "Avoimia kyytejä ei juuri nyt löytynyt.",
    loadError: "Kyytejä ei voitu ladata. Tarkista yhteys ja yritä uudelleen.",
    seats: "paikkaa",
    price: "€/hlö",
    departure: "Lähtö",
    untimed: "Aika ei tiedossa",
    count: (count: number) => `${count} avointa kyytiä`,
    retry: "Yritä uudelleen",
    requestRideAlt: "Gyyti-sovelluksen näkymä",
    previousPhoto: "Edellinen kuva",
    nextPhoto: "Seuraava kuva",
    photo: (number: number) => `Kuva ${number}`,
  },
  en: {
    eyebrow: "Gyyti on the web",
    title: "Find a shared ride",
    accent: "in Finland.",
    intro: "Find a car-pool in Finland. Explore upcoming trips in the app.",
    download: "Download Gyyti",
    liveLabel: "Routes across Finland",
    from: "From",
    to: "To",
    fromPlaceholder: "Location",
    toPlaceholder: "Location",
    search: "Filter rides",
    loading: "Loading rides…",
    noRides: "No rides match these filters.",
    noData: "There are no open rides right now.",
    loadError: "Couldn't load rides. Check your connection and try again.",
    seats: "seats",
    price: "€/person",
    departure: "Departure",
    untimed: "Time not available",
    count: (count: number) => `${count} open ${count === 1 ? "ride" : "rides"}`,
    retry: "Try again",
    requestRideAlt: "Gyyti app screen",
    previousPhoto: "Previous photo",
    nextPhoto: "Next photo",
    photo: (number: number) => `Photo ${number}`,
  },
} satisfies Record<Lang, object>;

const carouselPhotos = {
  light: [
    "/ride-photos/light/home-light-normal-eng.png",
    "/ride-photos/light/pickpassenger-light-normal-eng.png",
    "/ride-photos/light/profile-light-normal-eng.png",
    "/ride-photos/light/rides-light-normal-eng.png",
    "/ride-photos/light/chat-light-normal-eng.png",
  ],
  dark: [
    "/ride-photos/dark/home-dark-normal-eng.png",
    "/ride-photos/dark/pickpassenger-dark-normal-eng.png",
    "/ride-photos/dark/profile-dark-normal-eng.png",
    "/ride-photos/dark/rides-dark-normal-eng.png",
    "/ride-photos/dark/chat-dark-normal-eng.png",
  ],
} as const;
const carouselPhotoCount = carouselPhotos.light.length;

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isRideStop(value: unknown): value is RideStop {
  return (
    isRecord(value) &&
    typeof value["name"] === "string" &&
    (value["time"] === undefined || typeof value["time"] === "string") &&
    (value["order"] === undefined || typeof value["order"] === "number")
  );
}

function isDriverRide(value: unknown): value is DriverRide {
  if (!isRecord(value) || !isRecord(value["route"])) return false;
  const stops = value["route"]["stops"];
  return (
    typeof value["id"] === "string" &&
    typeof value["price"] === "number" &&
    typeof value["capacity"] === "number" &&
    Array.isArray(stops) &&
    stops.length >= 2 &&
    stops.every(isRideStop)
  );
}

function getStops(ride: DriverRide) {
  return [...ride.route.stops].sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
}

function formatDeparture(value: string | undefined, lang: Lang) {
  if (!value) return copy[lang].untimed;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return copy[lang].untimed;
  return new Intl.DateTimeFormat(lang === "fi" ? "fi-FI" : "en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function RideWebApp({ lang, onDownload }: { lang: Lang; onDownload: () => void }) {
  const text = copy[lang];
  const [rides, setRides] = useState<DriverRide[]>([]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [activePhoto, setActivePhoto] = useState(0);
  const [photoTheme, setPhotoTheme] = useState<"light" | "dark">("light");
  const [photoDirection, setPhotoDirection] = useState<-1 | 1>(1);
  const [exitingPhoto, setExitingPhoto] = useState<{ src: string; id: number; direction: -1 | 1 } | null>(null);
  const [carouselControlsVisible, setCarouselControlsVisible] = useState(false);
  const pointerStartX = useRef<number | null>(null);
  const controlsTimeout = useRef<number | null>(null);
  const photoTransitionId = useRef(0);

  const revealCarouselControls = () => {
    setCarouselControlsVisible(true);
    if (controlsTimeout.current !== null) window.clearTimeout(controlsTimeout.current);
    controlsTimeout.current = window.setTimeout(() => {
      setCarouselControlsVisible(false);
      controlsTimeout.current = null;
    }, 1500);
  };

  const hideCarouselControls = () => {
    if (controlsTimeout.current !== null) window.clearTimeout(controlsTimeout.current);
    controlsTimeout.current = null;
    setCarouselControlsVisible(false);
  };

  useEffect(() => {
    const root = document.documentElement;
    const updatePhotoTheme = () => {
      setPhotoTheme(root.classList.contains("dark") ? "dark" : "light");
    };
    const observer = new MutationObserver(updatePhotoTheme);

    updatePhotoTheme();
    observer.observe(root, { attributes: true, attributeFilter: ["class"] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => () => {
    if (controlsTimeout.current !== null) window.clearTimeout(controlsTimeout.current);
  }, []);

  const changePhoto = useCallback((index: number, direction: -1 | 1) => {
    if (index === activePhoto) return;
    setExitingPhoto({
      src: carouselPhotos[photoTheme][activePhoto],
      id: ++photoTransitionId.current,
      direction,
    });
    setPhotoDirection(direction);
    setActivePhoto(index);
  }, [activePhoto, photoTheme]);

  const movePhoto = useCallback((direction: -1 | 1) => {
    changePhoto((activePhoto + direction + carouselPhotoCount) % carouselPhotoCount, direction);
  }, [activePhoto, changePhoto]);

  const selectPhoto = useCallback((index: number) => {
    const distance = (index - activePhoto + carouselPhotoCount) % carouselPhotoCount;
    changePhoto(index, distance <= carouselPhotoCount / 2 ? 1 : -1);
  }, [activePhoto, changePhoto]);

  useEffect(() => {
    const interval = window.setInterval(() => movePhoto(1), 5000);
    return () => window.clearInterval(interval);
  }, [movePhoto]);

  const loadRides = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const departure = encodeURIComponent(new Date().toISOString());
      const response = await fetch(`${API_URL}/booking/driver/search?originMinDate=${departure}`);
      if (!response.ok) throw new Error(`Ride search failed (${response.status})`);
      const payload: unknown = await response.json();
      if (!Array.isArray(payload) || !payload.every(isDriverRide)) {
        throw new Error("Ride search returned an unexpected response");
      }
      setRides(payload);
    } catch (requestError) {
      console.error("[Gyyti] Ride search failed", requestError);
      setError(true);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadRides();
  }, [loadRides]);

  const visibleRides = useMemo(() => {
    const originQuery = from.trim().toLocaleLowerCase(lang);
    const destinationQuery = to.trim().toLocaleLowerCase(lang);
    return rides.filter((ride) => {
      const stops = getStops(ride);
      const origin = stops[0]?.name.toLocaleLowerCase(lang) ?? "";
      const destination = stops[stops.length - 1]?.name.toLocaleLowerCase(lang) ?? "";
      return origin.includes(originQuery) && destination.includes(destinationQuery);
    });
  }, [from, lang, rides, to]);

  const submitFilters = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  const rideResultsPanel = (
    <div className="ride-web-results-panel">
      <form className="ride-web-search" onSubmit={submitFilters}>
        <label>
          <span>{text.from}</span>
          <span className="ride-web-input-wrap">
            <MapPin size={17} />
            <input
              value={from}
              onChange={(event) => setFrom(event.target.value)}
              placeholder={text.fromPlaceholder}
            />
          </span>
        </label>
        <label>
          <span>{text.to}</span>
          <span className="ride-web-input-wrap">
            <MapPin size={17} />
            <input
              value={to}
              onChange={(event) => setTo(event.target.value)}
              placeholder={text.toPlaceholder}
            />
          </span>
        </label>
        <button type="submit" className="ride-web-search-button">
          <Search size={16} /> {text.search}
        </button>
      </form>

      <div className="ride-web-results-heading">
        <span>{text.count(visibleRides.length)}</span>
        <span className="ride-web-live-status">
          <i />
          {text.liveLabel}
        </span>
      </div>

      {loading ? (
        <div className="ride-web-feedback" role="status">
          {text.loading}
        </div>
      ) : error ? (
        <div className="ride-web-feedback ride-web-error" role="alert">
          <p>{text.loadError}</p>
          <button type="button" onClick={() => void loadRides()}>
            {text.retry}
          </button>
        </div>
      ) : visibleRides.length === 0 ? (
        <div className="ride-web-feedback">
          {rides.length === 0 ? text.noData : text.noRides}
        </div>
      ) : (
        <div className="ride-web-ride-list">
          {visibleRides.map((ride) => {
            const stops = getStops(ride);
            const origin = stops[0];
            const destination = stops[stops.length - 1];
            return (
              <article className="ride-web-ride-card" key={ride.id}>
                <div className="ride-web-ride-topline">
                  <span>
                    <Clock3 size={14} />
                    {text.departure}
                  </span>
                  <strong>{formatDeparture(origin?.time, lang)}</strong>
                </div>
                <div className="ride-web-ride-route">
                  <span className="ride-web-route-dots" aria-hidden="true">
                    <i />
                    <i />
                  </span>
                  <div>
                    <strong>{origin?.name}</strong>
                    <strong>{destination?.name}</strong>
                  </div>
                  <ArrowRight size={17} aria-hidden="true" />
                </div>
                <div className="ride-web-ride-bottomline">
                  <span>
                    <Users size={15} />
                    {ride.capacity} {text.seats}
                  </span>
                  <strong>
                    {ride.price} <small>{text.price}</small>
                  </strong>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );

  return (
    <section className="ride-web-section">
      <div className="ride-web-intro animate-stage-in">
        <div className="ride-web-intro-copy">
          <p className="eyebrow">{text.eyebrow}</p>
          <h1 className="font-display">
            {text.title} <span>{text.accent}</span>
          </h1>
          <p className="ride-web-intro-text">{text.intro}</p>
          <button type="button" className="ride-web-primary" onClick={onDownload}>
            {text.download} <ArrowRight size={17} />
          </button>

          <div className="ride-web-trust">
            <span>
              <MapPin size={15} />
              {text.liveLabel}
            </span>
            <span>
              <Users size={15} />
              {loading ? text.loading : text.count(rides.length)}
            </span>
          </div>
        </div>
        <div className="ride-web-hero-product">
          {rideResultsPanel}
          <div className="ride-web-request-ride">
            <div
              className={`ride-web-carousel${carouselControlsVisible ? " ride-web-carousel-controls-visible" : ""}`}
              role="region"
              aria-roledescription="carousel"
              aria-label={text.requestRideAlt}
              onPointerEnter={(event) => {
                if (event.pointerType === "mouse") revealCarouselControls();
              }}
              onPointerMove={(event) => {
                if (event.pointerType === "mouse") revealCarouselControls();
              }}
              onPointerLeave={hideCarouselControls}
              onPointerDown={(event) => {
                if (event.pointerType === "mouse") revealCarouselControls();
                if (event.pointerType === "mouse" && event.button !== 0) return;
                if (event.target instanceof Element && event.target.closest("button")) return;
                pointerStartX.current = event.clientX;
                event.currentTarget.setPointerCapture(event.pointerId);
              }}
              onPointerUp={(event) => {
                if (pointerStartX.current === null) return;
                const distance = event.clientX - pointerStartX.current;
                pointerStartX.current = null;
                if (Math.abs(distance) > 40) movePhoto(distance < 0 ? 1 : -1);
              }}
              onPointerCancel={() => {
                pointerStartX.current = null;
              }}
            >
              {exitingPhoto && (
                <img
                  key={exitingPhoto.id}
                  className={`ride-web-carousel-slide-exit-${exitingPhoto.direction === 1 ? "next" : "previous"}`}
                  src={exitingPhoto.src}
                  alt=""
                  aria-hidden="true"
                  draggable={false}
                  onAnimationEnd={() => {
                    setExitingPhoto((current) => current?.id === exitingPhoto.id ? null : current);
                  }}
                />
              )}
              <img
                key={`${photoTheme}-${activePhoto}`}
                className={`ride-web-carousel-image ride-web-carousel-slide-${photoDirection === 1 ? "next" : "previous"}`}
                src={carouselPhotos[photoTheme][activePhoto]}
                alt={text.requestRideAlt}
                draggable={false}
              />
              <button
                type="button"
                className="ride-web-carousel-edge ride-web-carousel-previous"
                aria-label={text.previousPhoto}
                onClick={() => movePhoto(-1)}
              >
                <ChevronLeft size={22} />
              </button>
              <button
                type="button"
                className="ride-web-carousel-edge ride-web-carousel-next"
                aria-label={text.nextPhoto}
                onClick={() => movePhoto(1)}
              >
                <ChevronRight size={22} />
              </button>
              <div className="ride-web-carousel-pagination">
                {Array.from({ length: carouselPhotoCount }, (_, index) => (
                  <button
                    key={index}
                    type="button"
                    aria-label={text.photo(index + 1)}
                    aria-pressed={activePhoto === index}
                    onClick={() => selectPhoto(index)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
