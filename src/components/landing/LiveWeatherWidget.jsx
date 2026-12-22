import React, { useState, useEffect, useRef } from "react";
import {
  MapPin,
  Search,
  LocateFixed,
  Wind,
  Droplets,
  Gauge,
  Cloud,
  Sun,
  Moon,
  CloudSun,
  CloudRain,
  CloudLightning,
  CloudFog,
  CloudSnow,
  RefreshCw,
  AlertCircle
} from "lucide-react";

const QUICK_STATIONS = [
  { name: "New Delhi", admin1: "Delhi", country: "India", latitude: 28.6139, longitude: 77.209 },
  { name: "Mumbai", admin1: "Maharashtra", country: "India", latitude: 19.076, longitude: 72.8777 },
  { name: "Jaipur", admin1: "Rajasthan", country: "India", latitude: 26.9124, longitude: 75.7873 },
  { name: "Chennai", admin1: "Tamil Nadu", country: "India", latitude: 13.0827, longitude: 80.2707 },
  { name: "Bengaluru", admin1: "Karnataka", country: "India", latitude: 12.9716, longitude: 77.5946 }
];

const COMPASS_SECTORS = ["N", "NE", "E", "SE", "S", "SW", "W", "NW"];

const degToCompass = (deg) => {
  if (typeof deg !== "number" || Number.isNaN(deg)) return "—";
  return COMPASS_SECTORS[Math.round(((deg % 360) + 360) % 360 / 45) % 8];
};

const describeWmoCode = (code, windSpeed = 0) => {
  if (code === 0) {
    return {
      label: "Clear Sky",
      advisory: windSpeed >= 30 ? "Clear • High Wind Advisory" : "Clear VMC Conditions",
      tone: windSpeed >= 30 ? "amber" : "mint"
    };
  }
  if (code >= 1 && code <= 3) {
    const labels = { 1: "Mainly Clear", 2: "Partly Cloudy", 3: "Overcast Cloud Deck" };
    return {
      label: labels[code],
      advisory: windSpeed >= 30 ? "Cloud Deck • Gust Advisory" : "Nominal Surface Visibility",
      tone: windSpeed >= 30 ? "amber" : "mint"
    };
  }
  if (code === 45 || code === 48) {
    return { label: "Fog / Mist Layer", advisory: "Low Visibility • Instrument Ops", tone: "amber" };
  }
  if (code >= 51 && code <= 57) {
    return { label: "Light Drizzle", advisory: "Wet Surface • Light Precip", tone: "mint" };
  }
  if ((code >= 61 && code <= 67) || (code >= 80 && code <= 82)) {
    const severe = code === 65 || code === 82;
    return {
      label: severe ? "Heavy Rain Showers" : "Rain / Convective Showers",
      advisory: severe ? "Heavy Precip • Flash Flood Watch" : "Active Precipitation Cell",
      tone: severe ? "rose" : "amber"
    };
  }
  if (code >= 71 && code <= 86) {
    return { label: "Snow / Sleet Showers", advisory: "Freezing Aloft • Ice Risk", tone: "amber" };
  }
  if (code >= 95 && code <= 99) {
    return {
      label: code >= 96 ? "Severe Thunderstorm & Hail" : "Active Thunderstorm",
      advisory: "RED ALERT • Convective Squall Risk",
      tone: "rose"
    };
  }
  return { label: "Variable Conditions", advisory: "Active Weather Telemetry", tone: "mint" };
};

const WeatherIcon = ({ code, isDay = 1, size = 34, color = "#B8E3D5" }) => {
  if (code === 0) {
    return isDay ? <Sun size={size} color={color} /> : <Moon size={size} color={color} />;
  }
  if (code >= 1 && code <= 2) {
    return <CloudSun size={size} color={color} />;
  }
  if (code === 3) {
    return <Cloud size={size} color={color} />;
  }
  if (code === 45 || code === 48) {
    return <CloudFog size={size} color={color} />;
  }
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82)) {
    return <CloudRain size={size} color={color} />;
  }
  if (code >= 71 && code <= 86) {
    return <CloudSnow size={size} color={color} />;
  }
  if (code >= 95) {
    return <CloudLightning size={size} color={color} />;
  }
  return <CloudSun size={size} color={color} />;
};

const formatDayLabel = (isoDate, idx) => {
  if (idx === 0) return "Today";
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  return d.toLocaleDateString("en-IN", { weekday: "short" });
};

/**
 * Live Meteorological Weather Station with automatic GPS/IP location detection
 * and Open-Meteo place search for the Capacity Connect home page.
 */
export const LiveWeatherWidget = () => {
  const [locationInfo, setLocationInfo] = useState({
    name: "New Delhi",
    region: "Delhi, India",
    latitude: 28.6139,
    longitude: 77.209,
    sourceLabel: "Detecting location..."
  });
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(true);
  const [detecting, setDetecting] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [searching, setSearching] = useState(false);
  const [searchResults, setSearchResults] = useState([]);
  const [errorMsg, setErrorMsg] = useState("");

  const requestSeqRef = useRef(0);
  const userSelectedRef = useRef(false);

  const loadWeatherForCoords = async ({ name, region, latitude, longitude, sourceLabel }, seq) => {
    const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,cloud_cover,surface_pressure,wind_speed_10m,wind_direction_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max&timezone=auto&forecast_days=5`;
    const res = await fetch(url);
    if (!res.ok) throw new Error(`Weather API error (${res.status})`);
    const data = await res.json();
    if (seq !== undefined && seq !== requestSeqRef.current) return;

    setLocationInfo({ name, region, latitude, longitude, sourceLabel });
    setWeather(data);
    setErrorMsg("");
    setLoading(false);
  };

  const reverseGeocodeCoords = async (lat, lon) => {
    try {
      const res = await fetch(
        `https://api.bigdatacloud.net/data/reverse-geocode-client?latitude=${lat}&longitude=${lon}&localityLanguage=en`
      );
      if (res.ok) {
        const geo = await res.json();
        const city = geo.city || geo.locality || geo.principalSubdivision || "Current Location";
        const regionParts = [geo.principalSubdivision, geo.countryName].filter(Boolean);
        return { name: city, region: regionParts.join(", ") || "Local Telemetry" };
      }
    } catch {
      // Fall through cleanly to coordinate label
    }
    return { name: "Current Location", region: `${lat.toFixed(2)}°, ${lon.toFixed(2)}°` };
  };

  const detectViaIpOrDefault = async (seq) => {
    try {
      const ipRes = await fetch("https://ipwho.is/");
      if (ipRes.ok) {
        const ipData = await ipRes.json();
        if (ipData.success && typeof ipData.latitude === "number" && typeof ipData.longitude === "number") {
          const regionParts = [ipData.region, ipData.country].filter(Boolean);
          await loadWeatherForCoords(
            {
              name: ipData.city || "Detected Region",
              region: regionParts.join(", "),
              latitude: ipData.latitude,
              longitude: ipData.longitude,
              sourceLabel: "Auto-Detected (Network)"
            },
            seq
          );
          return;
        }
      }
    } catch {
      // Try secondary IP fallback below
    }

    try {
      const geoRes = await fetch("https://get.geojs.io/v1/ip/geo.json");
      if (geoRes.ok) {
        const g = await geoRes.json();
        const lat = parseFloat(g.latitude);
        const lon = parseFloat(g.longitude);
        if (!Number.isNaN(lat) && !Number.isNaN(lon)) {
          await loadWeatherForCoords(
            {
              name: g.city || "Detected Region",
              region: [g.region, g.country].filter(Boolean).join(", "),
              latitude: lat,
              longitude: lon,
              sourceLabel: "Auto-Detected (Network)"
            },
            seq
          );
          return;
        }
      }
    } catch {
      // Fall back to default reference station below
    }

    await loadWeatherForCoords(
      {
        name: "New Delhi",
        region: "Delhi, India (Default Station)",
        latitude: 28.6139,
        longitude: 77.209,
        sourceLabel: "Default Reference Station"
      },
      seq
    );
  };

  const detectLocationFlow = async (manualTrigger) => {
    const seq = ++requestSeqRef.current;

    if (typeof navigator !== "undefined" && "geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition(
        async (pos) => {
          if (!manualTrigger && userSelectedRef.current) {
            setDetecting(false);
            return;
          }
          const gpsSeq = manualTrigger ? seq : ++requestSeqRef.current;
          try {
            const { latitude, longitude } = pos.coords;
            const place = await reverseGeocodeCoords(latitude, longitude);
            await loadWeatherForCoords(
              {
                name: place.name,
                region: place.region,
                latitude,
                longitude,
                sourceLabel: "Auto-Detected (GPS)"
              },
              gpsSeq
            );
          } catch {
            if (manualTrigger) setErrorMsg("Unable to fetch live telemetry for your GPS coordinates.");
          } finally {
            setDetecting(false);
          }
        },
        async () => {
          if (!manualTrigger && userSelectedRef.current) {
            setDetecting(false);
            return;
          }
          try {
            await detectViaIpOrDefault(seq);
          } catch {
            setErrorMsg("Unable to connect to live weather telemetry.");
            setLoading(false);
          } finally {
            setDetecting(false);
          }
        },
        { enableHighAccuracy: false, timeout: 5500, maximumAge: 300000 }
      );
    }

    if (!manualTrigger) {
      try {
        await detectViaIpOrDefault(seq);
      } catch {
        setErrorMsg("Unable to connect to live weather telemetry.");
        setLoading(false);
      }
    }
  };

  const handleDetectMyLocation = () => {
    userSelectedRef.current = false;
    setSearchResults([]);
    setDetecting(true);
    setErrorMsg("");
    detectLocationFlow(true);
  };

  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (active) detectLocationFlow(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const handleSearchPlace = async (e) => {
    e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    setSearching(true);
    setErrorMsg("");
    try {
      const res = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=5&language=en&format=json`
      );
      if (!res.ok) throw new Error("Search failed");
      const data = await res.json();
      const hits = data.results || [];
      if (hits.length === 0) {
        setSearchResults([]);
        setErrorMsg(`No city or weather station found for "${query}". Try another place name.`);
        return;
      }

      userSelectedRef.current = true;
      setSearchResults(hits.slice(1, 5));
      const top = hits[0];
      const seq = ++requestSeqRef.current;
      await loadWeatherForCoords(
        {
          name: top.name,
          region: [top.admin1, top.country].filter(Boolean).join(", "),
          latitude: top.latitude,
          longitude: top.longitude,
          sourceLabel: "Searched Location"
        },
        seq
      );
    } catch {
      setErrorMsg("Could not search location right now. Please check your connection.");
    } finally {
      setSearching(false);
    }
  };

  const handleSelectStation = async (station, sourceLabel = "Searched Location") => {
    userSelectedRef.current = true;
    setSearchResults([]);
    setErrorMsg("");
    setLoading(true);
    const seq = ++requestSeqRef.current;
    try {
      await loadWeatherForCoords(
        {
          name: station.name,
          region: [station.admin1, station.country].filter(Boolean).join(", "),
          latitude: station.latitude,
          longitude: station.longitude,
          sourceLabel
        },
        seq
      );
    } catch {
      setErrorMsg(`Failed to load live weather for ${station.name}.`);
      setLoading(false);
    }
  };

  const current = weather?.current;
  const daily = weather?.daily;
  const wmo = current ? describeWmoCode(current.weather_code, current.wind_speed_10m) : null;

  return (
    <div id="live-weather" className="double-bezel-shell" style={{ width: "100%", maxWidth: "980px", marginBottom: "28px", textAlign: "left" }}>
      <div className="double-bezel-core" style={{ padding: "24px" }}>
        {/* Header Bar */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "12px",
            borderBottom: "1px solid var(--border-subtle)",
            paddingBottom: "16px",
            marginBottom: "18px"
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap", minWidth: 0 }}>
            <div style={{ width: "9px", height: "9px", borderRadius: "50%", background: "#10B981", flexShrink: 0 }} />
            <span style={{ fontSize: "0.8rem", fontWeight: 800, color: "var(--text-primary)", letterSpacing: "0.02em" }}>
              LIVE METEOROLOGICAL WEATHER MONITOR
            </span>
            <span className="badge badge-emerald" style={{ fontSize: "0.66rem" }}>
              {locationInfo.sourceLabel}
            </span>
          </div>

          <button
            type="button"
            onClick={handleDetectMyLocation}
            disabled={detecting}
            className="btn btn-secondary btn-sm"
            style={{ gap: "6px", fontSize: "0.75rem", padding: "6px 12px" }}
            title="Detect your live GPS / network location"
          >
            <LocateFixed size={13} color="var(--accent-primary)" />
            <span>{detecting ? "Detecting..." : "Detect My Location"}</span>
          </button>
        </div>

        {/* Search Bar + Quick Station Pills */}
        <div style={{ display: "flex", flexDirection: "column", gap: "10px", marginBottom: "18px" }}>
          <form
            onSubmit={handleSearchPlace}
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: "8px",
              width: "100%"
            }}
          >
            <div style={{ position: "relative", flex: "1 1 220px", minWidth: 0 }}>
              <Search
                size={15}
                color="var(--text-muted)"
                style={{ position: "absolute", left: "12px", top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}
              />
              <input
                id="weather-place-search-input"
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search any city or place (e.g., Jaipur, Mumbai, London)..."
                aria-label="Search city or place for live weather"
                style={{
                  width: "100%",
                  padding: "10px 12px 10px 36px",
                  borderRadius: "var(--radius-md)",
                  border: "1px solid var(--border-medium)",
                  background: "var(--bg-card-inset)",
                  color: "var(--text-primary)",
                  fontSize: "0.85rem",
                  outline: "none"
                }}
              />
            </div>

            <button
              id="weather-place-search-btn"
              type="submit"
              disabled={searching || !searchQuery.trim()}
              className="btn btn-primary btn-sm"
              style={{ padding: "10px 18px", borderRadius: "var(--radius-md)", gap: "6px" }}
            >
              <Search size={14} />
              <span>{searching ? "Searching..." : "Check Weather"}</span>
            </button>
          </form>

          {/* Alternative Search Matches (if multiple) + Quick Presets */}
          {searchResults.length > 0 && (
            <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px" }}>
              <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: 600 }}>Other matches:</span>
              {searchResults.map((hit) => (
                <button
                  key={hit.id}
                  type="button"
                  onClick={() => handleSelectStation(hit, "Searched Location")}
                  className="badge badge-slate"
                  style={{ cursor: "pointer", border: "1px solid var(--border-subtle)", fontSize: "0.7rem" }}
                >
                  {hit.name}
                  {hit.admin1 ? `, ${hit.admin1}` : ""} ({hit.country_code})
                </button>
              ))}
            </div>
          )}

          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "6px" }}>
            <span style={{ fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: 600 }}>Quick Stations:</span>
            {QUICK_STATIONS.map((st) => {
              const isSelected = locationInfo.name === st.name;
              return (
                <button
                  key={st.name}
                  type="button"
                  onClick={() => handleSelectStation(st, "Selected Station")}
                  className={`badge ${isSelected ? "badge-emerald" : "badge-slate"}`}
                  style={{ cursor: "pointer", border: "1px solid var(--border-subtle)", fontSize: "0.7rem" }}
                >
                  {st.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* Inline Error Alert */}
        {errorMsg && (
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "8px",
              padding: "10px 14px",
              borderRadius: "var(--radius-md)",
              background: "rgba(244, 63, 94, 0.08)",
              border: "1px solid rgba(244, 63, 94, 0.25)",
              color: "var(--accent-rose)",
              fontSize: "0.8rem",
              marginBottom: "16px"
            }}
          >
            <AlertCircle size={15} style={{ flexShrink: 0 }} />
            <span>{errorMsg}</span>
          </div>
        )}

        {/* Main Weather Content */}
        {loading && !current ? (
          <div style={{ padding: "32px 16px", textAlign: "center", color: "var(--text-secondary)", fontSize: "0.88rem" }}>
            <RefreshCw size={22} color="var(--accent-primary)" style={{ marginBottom: "8px" }} />
            <div>Detecting your location and loading live atmospheric telemetry...</div>
          </div>
        ) : current ? (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {/* Top Split: Deep Forest Teal Condition Banner + 4 Telemetry Metrics */}
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: "16px" }}>
              {/* Primary Live Condition Card */}
              <div
                style={{
                  background: "linear-gradient(135deg, #263F3B 0%, #168C83 100%)",
                  color: "#FFFFFF",
                  borderRadius: "var(--radius-lg)",
                  padding: "20px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "14px",
                  minWidth: 0
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "10px", flexWrap: "wrap" }}>
                  <div style={{ minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "6px", color: "#B8E3D5", fontSize: "0.78rem", fontWeight: 600 }}>
                      <MapPin size={14} color="#B8E3D5" style={{ flexShrink: 0 }} />
                      <span>
                        {locationInfo.name}
                        {locationInfo.region ? ` • ${locationInfo.region}` : ""}
                      </span>
                    </div>
                    <div className="mono" style={{ fontSize: "0.68rem", color: "rgba(233, 247, 242, 0.78)", marginTop: "4px" }}>
                      LAT {locationInfo.latitude.toFixed(2)}° • LON {locationInfo.longitude.toFixed(2)}° • {weather?.timezone_abbreviation || "LOCAL"}
                    </div>
                  </div>

                  <span
                    style={{
                      fontSize: "0.68rem",
                      fontWeight: 700,
                      padding: "4px 10px",
                      borderRadius: "999px",
                      background: wmo.tone === "rose" ? "rgba(244, 63, 94, 0.25)" : wmo.tone === "amber" ? "rgba(245, 158, 11, 0.25)" : "rgba(184, 227, 213, 0.2)",
                      border: "1px solid rgba(255, 255, 255, 0.25)",
                      color: "#FFFFFF"
                    }}
                  >
                    {wmo.advisory}
                  </span>
                </div>

                <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap" }}>
                  <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                    <div
                      style={{
                        width: "58px",
                        height: "58px",
                        borderRadius: "16px",
                        background: "rgba(255, 255, 255, 0.14)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        flexShrink: 0
                      }}
                    >
                      <WeatherIcon code={current.weather_code} isDay={current.is_day} size={32} color="#E9F7F2" />
                    </div>
                    <div>
                      <div style={{ fontSize: "2.35rem", fontWeight: 800, lineHeight: 1, letterSpacing: "-0.03em" }}>
                        {Math.round(current.temperature_2m)}°C
                      </div>
                      <div style={{ fontSize: "0.9rem", fontWeight: 600, color: "#E9F7F2", marginTop: "4px" }}>
                        {wmo.label}
                      </div>
                    </div>
                  </div>

                  <div style={{ textAlign: "right", fontSize: "0.78rem", color: "#B8E3D5" }}>
                    <div>Feels like <strong style={{ color: "#FFFFFF" }}>{Math.round(current.apparent_temperature)}°C</strong></div>
                    {daily?.temperature_2m_max?.[0] !== undefined && (
                      <div style={{ marginTop: "2px" }}>
                        H: <strong style={{ color: "#FFFFFF" }}>{Math.round(daily.temperature_2m_max[0])}°</strong>{" "}
                        / L: <strong style={{ color: "#FFFFFF" }}>{Math.round(daily.temperature_2m_min[0])}°</strong>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              {/* 4 Live Sensor Readings Grid */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 145px), 1fr))", gap: "12px", minWidth: 0 }}>
                <div style={{ padding: "14px", background: "var(--bg-card-inset)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase" }}>
                    <span>HUMIDITY</span>
                    <Droplets size={14} color="var(--accent-primary)" />
                  </div>
                  <div className="mono" style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--text-primary)", marginTop: "6px" }}>
                    {current.relative_humidity_2m}%
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)", marginTop: "2px" }}>
                    {current.relative_humidity_2m >= 75 ? "High moisture airmass" : "Moderate surface RH"}
                  </div>
                </div>

                <div style={{ padding: "14px", background: "var(--bg-card-inset)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase" }}>
                    <span>SURFACE WIND</span>
                    <Wind size={14} color="var(--accent-emerald)" />
                  </div>
                  <div className="mono" style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--text-primary)", marginTop: "6px" }}>
                    {current.wind_speed_10m} <span style={{ fontSize: "0.75rem", fontWeight: 600 }}>km/h</span>
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)", marginTop: "2px" }}>
                    Direction: {degToCompass(current.wind_direction_10m)} ({Math.round(current.wind_direction_10m)}°)
                  </div>
                </div>

                <div style={{ padding: "14px", background: "var(--bg-card-inset)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase" }}>
                    <span>PRESSURE</span>
                    <Gauge size={14} color="var(--accent-amber)" />
                  </div>
                  <div className="mono" style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--text-primary)", marginTop: "6px" }}>
                    {Math.round(current.surface_pressure)} <span style={{ fontSize: "0.75rem", fontWeight: 600 }}>hPa</span>
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)", marginTop: "2px" }}>
                    {current.surface_pressure < 1002 ? "Low-pressure trough" : "Stable barometric"}
                  </div>
                </div>

                <div style={{ padding: "14px", background: "var(--bg-card-inset)", borderRadius: "var(--radius-md)", border: "1px solid var(--border-subtle)" }}>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", fontSize: "0.7rem", color: "var(--text-muted)", fontWeight: 700, textTransform: "uppercase" }}>
                    <span>CLOUD & RAIN</span>
                    <Cloud size={14} color="#168C83" />
                  </div>
                  <div className="mono" style={{ fontSize: "1.35rem", fontWeight: 800, color: "var(--text-primary)", marginTop: "6px" }}>
                    {current.cloud_cover}%
                  </div>
                  <div style={{ fontSize: "0.72rem", color: "var(--text-secondary)", marginTop: "2px" }}>
                    Precip: {current.precipitation} mm
                  </div>
                </div>
              </div>
            </div>

            {/* 5-Day Outlook Strip */}
            {daily?.time && daily.time.length > 0 && (
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 130px), 1fr))",
                  gap: "10px",
                  paddingTop: "12px",
                  borderTop: "1px solid var(--border-subtle)"
                }}
              >
                {daily.time.map((dateStr, idx) => {
                  const rainProb = daily.precipitation_probability_max?.[idx] ?? 0;
                  return (
                    <div
                      key={dateStr}
                      style={{
                        padding: "10px 12px",
                        borderRadius: "var(--radius-md)",
                        background: idx === 0 ? "var(--accent-primary-subtle)" : "var(--bg-card-subtle)",
                        border: "1px solid var(--border-subtle)",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        gap: "8px"
                      }}
                    >
                      <div>
                        <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--text-primary)" }}>
                          {formatDayLabel(dateStr, idx)}
                        </div>
                        <div className="mono" style={{ fontSize: "0.72rem", color: "var(--text-secondary)", marginTop: "2px" }}>
                          {Math.round(daily.temperature_2m_max[idx])}° / {Math.round(daily.temperature_2m_min[idx])}°
                        </div>
                      </div>
                      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "2px" }}>
                        <WeatherIcon code={daily.weather_code[idx]} isDay={1} size={18} color="var(--accent-primary)" />
                        <span className="mono" style={{ fontSize: "0.64rem", color: "var(--text-muted)" }}>
                          {rainProb}%
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
};
