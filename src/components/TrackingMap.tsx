import { checkoutHref } from "@/lib/checkout";
import { Button } from "@/components/Button";
import { StatusBadge } from "@/components/StatusBadge";
import { satelliteTracks, trackingIntro, trackingMapBounds, type SatelliteTrack } from "@/content/tracking";

const width = 720;
const height = 460;

function project(lat: number, lng: number) {
  const x = ((lng - trackingMapBounds.minLng) / (trackingMapBounds.maxLng - trackingMapBounds.minLng)) * width;
  const y = ((trackingMapBounds.maxLat - lat) / (trackingMapBounds.maxLat - trackingMapBounds.minLat)) * height;
  return { x, y };
}

const stroke = ["#1d4354", "#3a7489", "#488da5"];

export function TrackingMap() {
  return (
    <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
      <div className="relative overflow-hidden rounded-[2rem] bg-ocean-100">
        <span className="absolute right-4 top-4 z-10 rounded-full bg-white px-3 py-1 text-xs font-semibold text-ocean-800">
          {trackingIntro.exampleLabel}
        </span>
        <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-labelledby="track-map-title track-map-desc" className="h-auto w-full">
          <title id="track-map-title">Example satellite tracks around Madeira</title>
          <desc id="track-map-desc">
            A simple map of the waters around Madeira with three example tracks. These positions are not live.
          </desc>
          <rect width={width} height={height} fill="#e1f0f4" />
          {[80, 160, 240, 320, 400].map((y) => (
            <line key={y} x1="0" x2={width} y1={y} y2={y} stroke="#c3e0ea" strokeWidth="1" />
          ))}
          <path
            d="M300 210c18-28 48-36 78-22 22 10 28 8 46-6 16-12 40-8 52 10 10 16 6 34-8 48-18 18-10 28-4 46 8 22-8 40-32 44-28 4-40-8-62-6-20 2-36 18-58 14-24-4-30-24-28-46 2-18-6-32-2-48 6-22 8-28 18-34z"
            fill="#7ebcd1"
          />
          <text x="338" y="248" textAnchor="middle" fill="#1d4354" fontSize="16" fontFamily="Sora, sans-serif">
            Madeira
          </text>
          {satelliteTracks.map((track, index) => {
            const points = track.positions.map((position) => project(position.lat, position.lng));
            const last = points[points.length - 1];
            const line = points.map((point) => `${point.x},${point.y}`).join(" ");
            return (
              <g key={track.id}>
                <polyline
                  points={line}
                  fill="none"
                  stroke={stroke[index]}
                  strokeWidth="3"
                  strokeDasharray={index === 0 ? undefined : "7 6"}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx={last.x} cy={last.y} r="7" fill={stroke[index]} />
                <circle cx={last.x} cy={last.y} r="11" fill="none" stroke={stroke[index]} strokeWidth="2" />
                <text
                  x={last.x > width - 160 ? last.x - 12 : last.x + 12}
                  y={last.y - 12}
                  textAnchor={last.x > width - 160 ? "end" : "start"}
                  fill="#16303b"
                  fontSize="13"
                  fontFamily="DM Sans, sans-serif"
                >
                  Tracked turtle {index + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
      <ul className="flex flex-col gap-4">
        {satelliteTracks.map((track) => (
          <TrackCard key={track.id} track={track} />
        ))}
      </ul>
    </div>
  );
}

function TrackCard({ track }: { track: SatelliteTrack }) {
  return (
    <li className="rounded-3xl border border-neutral-200 bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <h3 className="font-heading text-lg font-medium text-ink">{track.name}</h3>
        <StatusBadge status="tracked" />
      </div>
      <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
        <div>
          <dt className="text-neutral-500">Species</dt>
          <dd className="font-medium text-ink">{track.species}</dd>
        </div>
        <div>
          <dt className="text-neutral-500">Days at sea</dt>
          <dd className="font-medium text-ink">{track.daysAtSea}</dd>
        </div>
        <div>
          <dt className="text-neutral-500">Distance travelled</dt>
          <dd className="font-medium text-ink">{track.distanceKm.toLocaleString("en-GB")} km</dd>
        </div>
        <div>
          <dt className="text-neutral-500">Last position update</dt>
          <dd className="font-medium text-ink">{track.lastUpdate}</dd>
        </div>
      </dl>
      <p className="mt-3 text-xs font-semibold uppercase tracking-[0.14em] text-ocean-700">{trackingIntro.exampleLabel}</p>
      <Button href={checkoutHref({ packageId: "adopt", patientId: track.id, intent: "adopt" })} className="mt-4 w-full">
        Adopt this turtle
      </Button>
    </li>
  );
}
