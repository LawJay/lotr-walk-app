import {
  MapContainer,
  ImageOverlay,
  Marker,
  Popup,
  Polyline,
  useMap,
  useMapEvents,
} from "react-leaflet";

import L from "leaflet";

import "leaflet/dist/leaflet.css";

import iconUrl from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";

// ======================================
// FIX LEAFLET ICONS
// ======================================

const DefaultIcon = L.icon({
  iconUrl,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

// ======================================
// IMAGE SIZE
// ======================================

const imageWidth = 1600;
const imageHeight = 1200;

// ======================================
// PIXEL COORD CONVERTER
// ======================================

function px(x, y) {
  return [imageHeight - y, x];
}

// ======================================
// ROUTE
// ======================================

const route = [
  { name: "Hobbiton", coords: px(430, 350) },

  { name: "Bree", coords: px(590, 370) },

  { name: "Weathertop", coords: px(720, 360) },

  { name: "Rivendell", coords: px(860, 340) },

  { name: "Moria", coords: px(820, 520) },

  { name: "Lothlorien", coords: px(950, 560) },

  { name: "Amon Hen", coords: px(1010, 690) },

  { name: "Rohan", coords: px(900, 760) },

  { name: "Isengard", coords: px(760, 680) },

  { name: "Minas Tirith", coords: px(980, 900) },

  { name: "Osgiliath", coords: px(1080, 910) },

  { name: "Minas Morgul", coords: px(1160, 930) },

  { name: "Cirith Ungol", coords: px(1220, 880) },

  { name: "Mount Doom", coords: px(1290, 840) },
];

// ======================================
// DEBUG TOOL
// ======================================

function DebugClicks() {
  useMapEvents({
    click(e) {
      console.log(
        `X: ${Math.round(e.latlng.lng)} | Y: ${Math.round(
          imageHeight - e.latlng.lat
        )}`
      );
    },
  });

  return null;
}

// ======================================
// AUTO FIT
// ======================================

function FitBounds({ bounds }) {
  const map = useMap();

  map.fitBounds(bounds);

  return null;
}

// ======================================
// MAIN APP
// ======================================

export default function App() {
  const bounds = [
    [0, 0],
    [imageHeight, imageWidth],
  ];

  // ======================================
  // USER PROGRESS
  // ======================================

  const progress = 0.42;

  const totalDistanceKm = 2900;
  const currentDistanceKm = Math.floor(
    totalDistanceKm * progress
  );

  const stepCount = 14238;

  // ======================================
  // PLAYER POSITION
  // ======================================

  const segmentCount = route.length - 1;

  const scaledProgress = progress * segmentCount;

  const currentSegment = Math.floor(
    scaledProgress
  );

  const segmentProgress =
    scaledProgress - currentSegment;

  const start =
    route[currentSegment]?.coords ||
    route[0].coords;

  const end =
    route[currentSegment + 1]?.coords ||
    route[route.length - 1].coords;

  const playerPosition = [
    start[0] +
      (end[0] - start[0]) *
        segmentProgress,

    start[1] +
      (end[1] - start[1]) *
        segmentProgress,
  ];

  // ======================================
  // PLAYER ICON
  // ======================================

  const playerIcon = L.divIcon({
    html: `
      <div
        style="
          width:26px;
          height:26px;
          background:#facc15;
          border:4px solid white;
          border-radius:9999px;
          box-shadow:0 0 16px rgba(250,204,21,0.9);
        "
      ></div>
    `,
    className: "",
    iconSize: [26, 26],
    iconAnchor: [13, 13],
  });

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        background: "#0c0a09",
      }}
    >
      {/* ====================================== */}
      {/* SIDEBAR */}
      {/* ====================================== */}

      <div
        style={{
          width: "320px",
          background: "#1c1917",
          color: "white",
          padding: "24px",
          borderRight: "1px solid #444",
          overflowY: "auto",
          fontFamily: "serif",
        }}
      >
        <h1
          style={{
            fontSize: "32px",
            marginBottom: "24px",
          }}
        >
          Fellowship Journey
        </h1>

        {/* Progress */}
        <div style={{ marginBottom: "28px" }}>
          <p
            style={{
              color: "#aaa",
              marginBottom: "8px",
            }}
          >
            Journey Progress
          </p>

          <div
            style={{
              width: "100%",
              height: "14px",
              background: "#444",
              borderRadius: "999px",
              overflow: "hidden",
            }}
          >
            <div
              style={{
                width: `${progress * 100}%`,
                height: "100%",
                background: "#facc15",
              }}
            />
          </div>

          <p
            style={{
              marginTop: "10px",
              color: "#fde68a",
              fontWeight: "bold",
            }}
          >
            {(progress * 100).toFixed(1)}%
          </p>
        </div>

        {/* Current Location */}
        <div style={{ marginBottom: "24px" }}>
          <p style={{ color: "#aaa" }}>
            Current Region
          </p>

          <h2>{route[currentSegment].name}</h2>
        </div>

        {/* Next */}
        <div style={{ marginBottom: "24px" }}>
          <p style={{ color: "#aaa" }}>
            Next Destination
          </p>

          <h2>
            {
              route[
                Math.min(
                  currentSegment + 1,
                  route.length - 1
                )
              ].name
            }
          </h2>
        </div>

        {/* Distance */}
        <div style={{ marginBottom: "24px" }}>
          <p style={{ color: "#aaa" }}>
            Distance Walked
          </p>

          <h2>{currentDistanceKm} km</h2>
        </div>

        {/* Steps */}
        <div style={{ marginBottom: "24px" }}>
          <p style={{ color: "#aaa" }}>
            Daily Steps
          </p>

          <h2
            style={{
              color: "#facc15",
              fontSize: "36px",
            }}
          >
            {stepCount.toLocaleString()}
          </h2>
        </div>

        {/* Flavor */}
        <div
          style={{
            marginTop: "40px",
            color: "#888",
            lineHeight: 1.6,
          }}
        >
          Your steps move you across
          Middle-earth. Continue your
          journey toward Mordor.
        </div>
      </div>

      {/* ====================================== */}
      {/* MAP */}
      {/* ====================================== */}

      <div
        style={{
          flex: 1,
        }}
      >
        <MapContainer
          crs={L.CRS.Simple}
          minZoom={-2}
          maxZoom={2}
          zoom={0}
          style={{
            width: "100%",
            height: "100%",
            background: "#111",
          }}
        >
          <FitBounds bounds={bounds} />

          <DebugClicks />

          {/* MAP IMAGE */}
          <ImageOverlay
            url="/middle-earth-map.jpg"
            bounds={bounds}
          />

          {/* ROUTE */}
          <Polyline
            positions={route.map(
              (p) => p.coords
            )}
            color="#facc15"
            weight={5}
            opacity={0.9}
          />

          {/* CHECKPOINTS */}
          {route.map((point, index) => (
            <Marker
              key={index}
              position={point.coords}
            >
              <Popup>{point.name}</Popup>
            </Marker>
          ))}

          {/* PLAYER */}
          <Marker
            position={playerPosition}
            icon={playerIcon}
          >
            <Popup>
              <strong>You are here</strong>

              <div>
                {(progress * 100).toFixed(1)}%
                complete
              </div>
            </Popup>
          </Marker>
        </MapContainer>
      </div>
    </div>
  );
}