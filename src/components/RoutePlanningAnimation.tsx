import { useEffect, useRef } from "react";

type RoutePlanningAnimationProps = {
  label: string;
  description: string;
  originLabel: string;
  destinationLabel: string;
  pickupLabel: string;
};

const routePath =
  "M90 284C145 284 205 276 253 253 273 243 291 230 308 212 335 188 351 153 381 137 424 112 465 132 535 169";

export function RoutePlanningAnimation({
  label,
  description,
  originLabel,
  destinationLabel,
  pickupLabel,
}: RoutePlanningAnimationProps) {
  const routeRef = useRef<SVGPathElement>(null);
  const newRouteRef = useRef<SVGPathElement>(null);
  const pickupRef = useRef<SVGGElement>(null);
  const carRef = useRef<SVGGElement>(null);

  useEffect(() => {
    const route = routeRef.current;
    const newRoute = newRouteRef.current;
    const pickup = pickupRef.current;
    const car = carRef.current;
    if (!route || !newRoute || !pickup || !car) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      newRoute.style.strokeDashoffset = "0";
      pickup.style.opacity = "1";
      car.style.opacity = "1";
      return;
    }

    const routeLength = route.getTotalLength();
    const duration = 14_000;
    const stopProgress = 0.33;
    const pickupProgress = 0.6742;
    let frame = 0;
    const startTime = performance.now();

    const animateCar = (now: number) => {
      const progress = ((now - startTime) % duration) / duration;
      let distanceProgress: number;

      if (progress < 0.27) {
        distanceProgress = 0;
      } else if (progress < 0.42) {
        distanceProgress = ((progress - 0.27) / 0.15) * stopProgress;
      } else if (progress < 0.5) {
        distanceProgress = stopProgress;
      } else if (progress < 0.66) {
        distanceProgress =
          stopProgress + ((progress - 0.5) / 0.16) * (pickupProgress - stopProgress);
      } else if (progress < 0.72) {
        distanceProgress = pickupProgress;
      } else {
        distanceProgress = pickupProgress + ((progress - 0.72) / 0.28) * (1 - pickupProgress);
      }

      const routeDrawProgress = Math.min(progress / 0.12, 1);
      newRoute.style.strokeDashoffset = String(1 - routeDrawProgress);

      const pickupRevealProgress =
        progress < 0.42
          ? 0
          : progress < 0.48
            ? (progress - 0.42) / 0.06
            : progress < 0.9
              ? 1
              : progress < 0.97
                ? 1 - (progress - 0.9) / 0.07
                : 0;
      pickup.style.opacity = String(pickupRevealProgress);
      pickup.style.transform = `scale(${0.7 + pickupRevealProgress * 0.3})`;
      car.style.opacity = progress >= 0.25 && progress < 0.98 ? "1" : "0";

      const distance = routeLength * distanceProgress;
      const point = route.getPointAtLength(distance);
      const before = route.getPointAtLength(Math.max(0, distance - 1));
      const after = route.getPointAtLength(Math.min(routeLength, distance + 1));
      const angle = (Math.atan2(after.y - before.y, after.x - before.x) * 180) / Math.PI;

      car.setAttribute("transform", `translate(${point.x} ${point.y}) rotate(${angle})`);
      frame = requestAnimationFrame(animateCar);
    };

    frame = requestAnimationFrame(animateCar);
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <div
      className="visual-panel visual-panel-routes"
      role="img"
      aria-label={`${label}. ${description}`}
    >
      <div className="visual-panel-heading">
        <span className="status-dot" />
        {label}
      </div>
      <svg className="route-planning-animation" viewBox="0 0 640 440" aria-hidden="true">
        <defs>
          <linearGradient id="route-planning-highlight" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="var(--brand-blue)" stopOpacity=".45" />
            <stop offset="100%" stopColor="var(--accent)" />
          </linearGradient>
        </defs>

        <g className="route-planning-grid">
          <path d="M40 95H600M40 145H600M40 195H600M40 245H600M40 295H600M40 345H600M90 75V365M170 75V365M250 75V365M330 75V365M410 75V365M490 75V365M570 75V365" />
        </g>
        <g className="route-planning-roads">
          <path d="M60 170C140 190 200 180 250 210S340 260 410 230C455 210 500 169 535 169S570 169 590 205" />
          <path d="M115 370C175 320 205 260 245 200S340 100 420 95 510 120 570 90" />
          <path ref={routeRef} className="route-planning-road" d={routePath} />
        </g>

        <path
          ref={newRouteRef}
          id="route-planning-new-route"
          className="route-planning-new-route"
          pathLength="1"
          d={routePath}
        />

        <g className="route-planning-origin">
          <circle cx="90" cy="284" r="13" />
          <circle cx="90" cy="284" r="4" />
          <text x="90" y="316" textAnchor="middle">
            {originLabel}
          </text>
        </g>
        <g className="route-planning-destination">
          <circle cx="535" cy="169" r="13" />
          <circle cx="535" cy="169" r="4" />
          <text x="535" y="198" textAnchor="middle">
            {destinationLabel}
          </text>
        </g>

        <g ref={pickupRef} className="route-planning-pickup">
          <circle className="route-planning-pickup-pulse" cx="381" cy="137" r="23" />
          <path d="M381 122c-8 0-14 6-14 14 0 10 14 25 14 25s14-15 14-25c0-8-6-14-14-14Zm0 19a5 5 0 1 1 0-10 5 5 0 0 1 0 10Z" />
          <text x="381" y="177" textAnchor="middle">
            {pickupLabel}
          </text>
        </g>

        <g ref={carRef} className="route-planning-car" transform="translate(90 284)">
          <path
            className="route-planning-car-body"
            d="M-19-5-16-10Q-15-12-10-12H7Q13-12 16-7L19-2V5L15 10H-14Q-18 9-19 5Z"
          />
          <path
            className="route-planning-car-windshield"
            d="M5-8H7Q10-8 12-4L14 0 12 4Q10 8 7 8H5Z"
          />
          <rect
            className="route-planning-car-wheel"
            x="-11"
            y="-14"
            width="7"
            height="4"
            rx="1.5"
          />
          <rect className="route-planning-car-wheel" x="7" y="-14" width="7" height="4" rx="1.5" />
          <rect className="route-planning-car-wheel" x="-11" y="10" width="7" height="4" rx="1.5" />
          <rect className="route-planning-car-wheel" x="7" y="10" width="7" height="4" rx="1.5" />
          <path className="route-planning-car-lights" d="M16-5h2v3h-2ZM16 4h2v3h-2Z" />
          <path className="route-planning-car-taillights" d="M-18-6h2v3h-2ZM-18 4h2v3h-2Z" />
        </g>
      </svg>
    </div>
  );
}
