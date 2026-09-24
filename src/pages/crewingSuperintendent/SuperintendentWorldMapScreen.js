import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Globe,
  Ship,
  Anchor,
  AlertTriangle,
  Clock3,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { connectionLabel, useLiveVesselPositions } from '../../hooks/useLiveVesselPositions';
import './SuperintendentWorldMap.css';

const MAP_CONTAINER_ID = 'supt-world-map-leaflet';
const VESSELS_PER_PAGE = 3;

const normalizeLongitude = (longitude) => {
  const numericLongitude = Number(longitude);
  if (!Number.isFinite(numericLongitude)) return longitude;
  return ((((numericLongitude + 180) % 360) + 360) % 360) - 180;
};

const clampLatitude = (latitude) => {
  const numericLatitude = Number(latitude);
  if (!Number.isFinite(numericLatitude)) return latitude;
  return Math.max(-85, Math.min(85, numericLatitude));
};

const SuperintendentFleetMapPane = ({ isActive }) => {
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapStyle, setMapStyle] = useState('default');
  const [locationNames, setLocationNames] = useState({});
  const {
    locations: vesselLocations,
    loading: vesselMapLoading,
    error: vesselMapError,
    connectionState: vesselConnectionState,
  } = useLiveVesselPositions(isActive);
  const [vesselPage, setVesselPage] = useState(1);

  const worldMapRef = useRef(null);
  const worldMarkersRef = useRef([]);
  const worldTileLayerRef = useRef(null);
  const worldOverlayLayerRef = useRef(null);

  const liveMapUpdatedAt = useMemo(
    () =>
      `${new Date().toLocaleString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        timeZone: 'UTC',
        hour12: false,
      })} UTC`,
    [vesselLocations.length, vesselMapLoading]
  );

  const processedFleetMapData = useMemo(
    () =>
      vesselLocations
        .map((item) => {
          const latitude = clampLatitude(item.latitude);
          const longitude = normalizeLongitude(item.longitude);
          return {
            ...item,
            name: item.vesselName || item.name || 'Vessel',
            vesselName: item.vesselName || item.name || 'Vessel',
            latitude,
            longitude,
            color: item.color || 'var(--success)',
            status: item.status || 'Operating',
            location:
              locationNames[`${latitude},${longitude}`] ||
              item.location ||
              'Live position',
            route: item.route || 'Active route',
            speed: item.speed || 'Live AIS',
            eta: item.eta || 'Updating',
            crew: item.crew || '--',
          };
        })
        .filter(
          (item) =>
            Number.isFinite(item.latitude) && Number.isFinite(item.longitude)
        ),
    [vesselLocations, locationNames]
  );

  const totalVesselPages = Math.max(
    1,
    Math.ceil(processedFleetMapData.length / VESSELS_PER_PAGE)
  );
  const paginatedVessels = useMemo(
    () =>
      processedFleetMapData.slice(
        (vesselPage - 1) * VESSELS_PER_PAGE,
        vesselPage * VESSELS_PER_PAGE
      ),
    [processedFleetMapData, vesselPage]
  );

  const mapOperatingCount = processedFleetMapData.filter(
    (item) => item.status === 'Operating'
  ).length;
  const mapInPortCount = processedFleetMapData.filter(
    (item) => item.status === 'In Port'
  ).length;
  const mapIssueCount = processedFleetMapData.filter(
    (item) => item.status === 'Issue Alert'
  ).length;
  const mapDryDockCount = processedFleetMapData.filter(
    (item) => item.status === 'Dry Dock'
  ).length;

  const focusOnVessel = (vessel) => {
    if (!worldMapRef.current) return;
    worldMapRef.current.setView([vessel.latitude, vessel.longitude], 6, {
      animate: true,
    });
    const marker = worldMarkersRef.current.find(
      (m) =>
        m.options.title === vessel.vesselName || m.options.title === vessel.name
    );
    if (marker) marker.openPopup();
  };

  useEffect(() => {
    if (window.L) {
      setMapLoaded(true);
      return undefined;
    }

    const existingScript = document.querySelector('script[src*="leaflet"]');
    if (existingScript) {
      const checkInterval = setInterval(() => {
        if (window.L) {
          clearInterval(checkInterval);
          setMapLoaded(true);
        }
      }, 100);
      return () => clearInterval(checkInterval);
    }

    const existingLink = document.querySelector('link[href*="leaflet"]');
    if (!existingLink) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.async = true;
    script.onload = () => {
      setTimeout(() => {
        if (window.L) setMapLoaded(true);
      }, 100);
    };
    document.head.appendChild(script);

    return undefined;
  }, []);

  const getLocationName = async (latitude, longitude) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`,
        { headers: { 'User-Agent': 'DexCentral-Superintendent-Map' } }
      );
      if (!response.ok) return 'Unknown Location';
      const data = await response.json();
      if (!data?.address) {
        return data?.display_name?.split(',')?.[0]?.trim() || 'Unknown Location';
      }
      const address = data.address;
      return (
        address.subdistrict ||
        address.county ||
        address.city ||
        address.town ||
        address.village ||
        address.municipality ||
        data?.display_name?.split(',')?.[0]?.trim() ||
        'Unknown Location'
      );
    } catch (error) {
      return 'Unknown Location';
    }
  };

  useEffect(() => {
    if (!isActive || !vesselLocations.length) return undefined;
    let cancelled = false;
    const fillNames = async () => {
      const names = {};
      for (let i = 0; i < vesselLocations.length; i += 1) {
        if (cancelled) return;
        const loc = vesselLocations[i];
        const locationKey = `${loc.latitude},${loc.longitude}`;
        names[locationKey] = await getLocationName(loc.latitude, loc.longitude);
      }
      if (!cancelled) setLocationNames(names);
    };
    fillNames();
    return () => {
      cancelled = true;
    };
  }, [isActive, vesselLocations]);

  useEffect(() => {
    if (!isActive || !mapLoaded || !window.L || worldMapRef.current) return undefined;

    const mapContainer = document.getElementById(MAP_CONTAINER_ID);
    if (!mapContainer) return undefined;

    const map = window.L.map(mapContainer, {
      center: [15, 10],
      zoom: 2,
      zoomControl: true,
      worldCopyJump: true,
      minZoom: 2,
      maxZoom: 18,
      inertia: true,
    });
    worldMapRef.current = map;
    map.invalidateSize();

    return () => {
      if (worldMapRef.current) {
        worldMapRef.current.remove();
        worldMapRef.current = null;
      }
    };
  }, [isActive, mapLoaded]);

  useEffect(() => {
    if (!worldMapRef.current || !window.L) return undefined;
    const map = worldMapRef.current;

    if (worldTileLayerRef.current) worldTileLayerRef.current.remove();
    if (worldOverlayLayerRef.current) {
      worldOverlayLayerRef.current.remove();
      worldOverlayLayerRef.current = null;
    }

    worldTileLayerRef.current =
      mapStyle === 'satellite'
        ? window.L.tileLayer(
            'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
            { attribution: 'Tiles © Esri', maxZoom: 18, noWrap: false }
          )
        : window.L.tileLayer(
            'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
            {
              attribution: '© OpenStreetMap contributors',
              maxZoom: 18,
              noWrap: false,
            }
          );

    worldTileLayerRef.current.addTo(map);

    if (mapStyle === 'satellite') {
      worldOverlayLayerRef.current = window.L.tileLayer(
        'https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}',
        {
          attribution: 'Labels © Esri',
          maxZoom: 18,
          noWrap: false,
          pane: 'overlayPane',
        }
      );
      worldOverlayLayerRef.current.addTo(map);
    }

    return undefined;
  }, [mapStyle, mapLoaded, isActive]);

  useEffect(() => {
    if (!worldMapRef.current || !window.L || !isActive) return undefined;
    const map = worldMapRef.current;

    const timer = setTimeout(() => {
      worldMarkersRef.current.forEach((marker) => marker && marker.remove());
      worldMarkersRef.current = [];

      processedFleetMapData.forEach((loc) => {
        const isOperating = loc.status === 'Operating';
        const icon = window.L.divIcon({
          className: 'supt-world-vessel-marker',
          html: `
            <div class="supt-world-vessel-pin ${isOperating ? 'pulse' : ''}" style="color:${loc.color}; border-color:${loc.color}; box-shadow:0 0 0 5px ${loc.color}22;">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 17.5 12 20l9-2.5M5 15.5 12 18l7-2.5M7 4.5h10v7.2l-5 2.2-5-2.2zM12 4.5v9.4" />
              </svg>
            </div>
          `,
          iconSize: [28, 28],
          iconAnchor: [14, 14],
          popupAnchor: [0, -14],
        });

        const marker = window.L.marker([loc.latitude, loc.longitude], {
          icon,
          title: loc.vesselName,
        }).addTo(map);

        const popup = `
          <div style="padding:8px;min-width:210px;">
            <h3 style="margin:0 0 6px 0;font-size:15px;font-weight:700;color:#111827;">${loc.vesselName}</h3>
            <p style="margin:2px 0;font-size:12px;color:#4B5563;"><strong>Status:</strong> ${loc.status}</p>
            <p style="margin:2px 0;font-size:12px;color:#4B5563;"><strong>Location:</strong> ${loc.location}</p>
            <p style="margin:2px 0;font-size:12px;color:#4B5563;"><strong>Route:</strong> ${loc.route}</p>
            <p style="margin:2px 0;font-size:12px;color:#4B5563;"><strong>Speed:</strong> ${loc.speed}</p>
            <p style="margin:2px 0;font-size:11px;color:#6B7280;"><strong>Coordinates:</strong> ${loc.latitude?.toFixed(4)}, ${loc.longitude?.toFixed(4)}</p>
            <p style="margin:2px 0;font-size:11px;color:#6B7280;"><strong>Last Updated:</strong> ${loc.lastUpdated ? new Date(loc.lastUpdated).toLocaleString() : liveMapUpdatedAt}</p>
          </div>
        `;
        marker.bindPopup(popup);
        worldMarkersRef.current.push(marker);
      });

      map.invalidateSize();
    }, 250);

    return () => clearTimeout(timer);
  }, [processedFleetMapData, liveMapUpdatedAt, isActive]);

  useEffect(() => {
    if (!isActive || !worldMapRef.current) return undefined;
    const map = worldMapRef.current;
    const timer = setTimeout(() => map.invalidateSize(true), 220);
    return () => clearTimeout(timer);
  }, [isActive, mapStyle]);

  useEffect(() => {
    setVesselPage(1);
  }, [processedFleetMapData.length]);

  if (!isActive) return null;

  return (
    <>
      <div className="sh">
        <div>
          <h2>World Map — Fleet Positions</h2>
          <div className="sub">
            Real-time vessel positions — {processedFleetMapData.length} vessels
            across global trade routes
          </div>
        </div>
      </div>

      <div className="row supt-fwm-stats">
        <div className="sc c4">
          <div
            className="si"
            style={{
              background: 'rgba(15,196,181,.14)',
              color: 'var(--accent2, #00897B)',
            }}
          >
            <Globe size={18} strokeWidth={2.2} />
          </div>
          <div className="sl">TRACKED LIVE</div>
          <div className="sv">{processedFleetMapData.length}</div>
          <div className="ss">AIS-linked fleet monitoring</div>
        </div>
        <div className="sc c4">
          <div
            className="si"
            style={{
              background: 'rgba(46,204,113,.14)',
              color: 'var(--success)',
            }}
          >
            <Ship size={18} strokeWidth={2.2} />
          </div>
          <div className="sl">AT SEA</div>
          <div className="sv">{mapOperatingCount}</div>
          <div className="ss">Underway on active trade lanes</div>
        </div>
        <div className="sc c4">
          <div
            className="si"
            style={{
              background: 'rgba(26,143,227,.14)',
              color: 'var(--brand-light)',
            }}
          >
            <Anchor size={18} strokeWidth={2.2} />
          </div>
          <div className="sl">IN PORT</div>
          <div className="sv">{mapInPortCount}</div>
          <div className="ss">Loading, bunkering or crew change</div>
        </div>
        <div className="sc c4">
          <div
            className="si"
            style={{
              background: 'rgba(232,69,69,.14)',
              color: 'var(--danger)',
            }}
          >
            <AlertTriangle size={18} strokeWidth={2.2} />
          </div>
          <div className="sl">ALERTS</div>
          <div className="sv">{mapIssueCount + mapDryDockCount}</div>
          <div className="ss">Issues and maintenance watchlist</div>
        </div>
      </div>

      <div className="card supt-world-map-card">
        <div className="supt-world-map-surface">
          <div id={MAP_CONTAINER_ID} className="supt-world-map-leaflet" />
          {vesselMapLoading ? (
            <div className="supt-world-map-loading">
              <div className="supt-world-map-spinner" />
              <span>Loading vessel positions...</span>
            </div>
          ) : null}
          {!vesselMapLoading && vesselMapError ? (
            <div className="supt-world-map-loading">
              <span>{vesselMapError}</span>
            </div>
          ) : null}
          {!vesselMapLoading && !vesselMapError && vesselConnectionState === 'reconnecting' ? (
            <div className="supt-world-map-loading">
              <div className="supt-world-map-spinner" />
              <span>Reconnecting...</span>
            </div>
          ) : null}

          <div className="supt-map-top-controls">
            <div className="supt-map-style-toggle" role="tablist" aria-label="Map style selector">
              <button
                type="button"
                className={`supt-map-style-btn ${mapStyle === 'default' ? 'active' : ''}`}
                onClick={() => setMapStyle('default')}
              >
                Default
              </button>
              <button
                type="button"
                className={`supt-map-style-btn ${mapStyle === 'satellite' ? 'active' : ''}`}
                onClick={() => setMapStyle('satellite')}
              >
                Satellite+
              </button>
            </div>
            <div className="supt-map-top-chip">
              <Clock3 size={14} strokeWidth={2.2} />
              {connectionLabel(vesselConnectionState)} · {liveMapUpdatedAt}
            </div>
          </div>

          <div className="supt-fleet-legend-box">
            <div className="supt-fleet-legend-title">Fleet Legend</div>
            <div className="supt-fleet-legend-items">
              <span>
                <span className="supt-legend-dot" style={{ background: 'var(--success)' }} />
                Operating ({mapOperatingCount})
              </span>
              <span>
                <span className="supt-legend-dot" style={{ background: 'var(--brand-light)' }} />
                In Port ({mapInPortCount})
              </span>
              <span>
                <span className="supt-legend-dot" style={{ background: 'var(--danger)' }} />
                Issues ({mapIssueCount})
              </span>
              <span>
                <span className="supt-legend-dot" style={{ background: 'var(--gold)' }} />
                Dry Dock ({mapDryDockCount})
              </span>
            </div>
          </div>
        </div>

        <div className="supt-world-map-sidebar">
          <div className="supt-world-map-sidebar-head">
            <div>
              <h3>Live Vessel Locations</h3>
              <span>{processedFleetMapData.length} tracked vessels</span>
            </div>
            {totalVesselPages > 1 ? (
              <div className="supt-vessel-pagination">
                <button
                  type="button"
                  className="supt-p-btn"
                  onClick={() => setVesselPage((p) => Math.max(1, p - 1))}
                  disabled={vesselPage === 1}
                >
                  <ChevronLeft size={14} />
                </button>
                <span className="supt-p-info">
                  {vesselPage} / {totalVesselPages}
                </span>
                <button
                  type="button"
                  className="supt-p-btn"
                  onClick={() =>
                    setVesselPage((p) => Math.min(totalVesselPages, p + 1))
                  }
                  disabled={vesselPage === totalVesselPages}
                >
                  <ChevronRight size={14} />
                </button>
              </div>
            ) : null}
          </div>
          <div className="supt-world-vessel-list">
            {paginatedVessels.length === 0 ? (
              <div className="supt-world-vessel-empty">
                No live vessel positions yet. Positions appear when a vessel publishes its location.
              </div>
            ) : paginatedVessels.map((vessel) => (
              <div
                className="supt-world-vessel-item"
                key={vessel.vesselId || vessel.name}
                onClick={() => focusOnVessel(vessel)}
                onKeyDown={(event) => {
                  if (event.key === 'Enter' || event.key === ' ') {
                    event.preventDefault();
                    focusOnVessel(vessel);
                  }
                }}
                role="button"
                tabIndex={0}
              >
                <div className="supt-world-vessel-top">
                  <div>
                    <strong>{vessel.name}</strong>
                    <span>{vessel.location}</span>
                  </div>
                  <span
                    className="supt-world-vessel-status"
                    style={{ color: vessel.color, borderColor: vessel.color }}
                  >
                    {vessel.status}
                  </span>
                </div>
                <div className="supt-world-vessel-meta">
                  <span>{vessel.route}</span>
                  <span>Speed {vessel.speed}</span>
                  <span>ETA {vessel.eta}</span>
                  <span>Crew {vessel.crew}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
};

const SuperintendentWorldMapScreen = ({ structure, onNavigate }) => {
  const panelRef = useRef(null);
  const [activeTabIndex, setActiveTabIndex] = useState(structure?.defaultTabIndex ?? 0);

  useEffect(() => {
    setActiveTabIndex(structure?.defaultTabIndex ?? 0);
  }, [structure?.defaultTabIndex]);

  useEffect(() => {
    const root = panelRef.current;
    if (!root || !onNavigate) return undefined;

    const handleClick = (event) => {
      const navEl = event.target.closest('[data-nav-screen]');
      if (!navEl || !root.contains(navEl)) return;
      event.preventDefault();
      const target = navEl.getAttribute('data-nav-screen');
      if (target) onNavigate(target);
    };

    root.addEventListener('click', handleClick);
    return () => root.removeEventListener('click', handleClick);
  }, [activeTabIndex, onNavigate]);

  if (!structure?.hasTabs) return null;

  const { tabs = [], panels = [] } = structure;
  const secondaryPanels = panels.filter((panel) => panel.index !== 0);

  return (
    <div className="screen active" id="s-worldmap" ref={panelRef}>
      <div className="tabs">
        {tabs.map((tab) => (
          <button
            key={`${tab.group}-${tab.index}`}
            type="button"
            className={`tb${activeTabIndex === tab.index ? ' active' : ''}`}
            onClick={() => setActiveTabIndex(tab.index)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {activeTabIndex === 0 ? (
        <SuperintendentFleetMapPane isActive />
      ) : null}

      {secondaryPanels.map((panel) => (
        <div
          key={panel.id}
          className={`tp${activeTabIndex === panel.index ? ' active' : ''}`}
          data-tg={panel.group}
          id={panel.id}
          dangerouslySetInnerHTML={{ __html: panel.html }}
        />
      ))}
    </div>
  );
};

export default SuperintendentWorldMapScreen;
