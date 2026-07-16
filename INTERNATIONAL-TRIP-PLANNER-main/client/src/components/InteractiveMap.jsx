import React, { useEffect, useRef, useState } from 'react';
import { Search, Layers, Plus, Minus, MapPin, X, Loader2, Wifi, WifiOff } from 'lucide-react';

// ─── Offline World Map SVG Component ───────────────────────────────────────────
function OfflineWorldMap({ markers = [], center = [20, 0] }) {
  // Equirectangular projection: maps lat/lng to SVG coordinate space
  const toSvg = (lat, lng) => ({
    x: ((lng + 180) / 360) * 1000,
    y: ((90 - lat) / 180) * 500,
  });

  return (
    <div className="w-full h-full relative bg-gradient-to-br from-sky-50 to-blue-100 flex items-center justify-center overflow-hidden">
      <svg
        viewBox="0 0 1000 500"
        className="w-full h-full"
        style={{ maxHeight: '100%' }}
      >
        {/* Ocean background */}
        <rect width="1000" height="500" fill="#bfdbfe" rx="8" />

        {/* Simplified World Map Path Groups */}
        {/* North America */}
        <g fill="#a3e635" stroke="#fff" strokeWidth="1" opacity="0.85">
          <path d="M 80 60 L 220 55 L 240 100 L 280 120 L 270 160 L 240 200 L 200 220 L 170 280 L 140 290 L 120 270 L 90 210 L 60 180 L 50 130 L 70 90 Z" />
          {/* Mexico/Central */}
          <path d="M 140 290 L 175 310 L 165 340 L 145 360 L 125 340 L 118 310 Z" />
        </g>
        {/* South America */}
        <g fill="#86efac" stroke="#fff" strokeWidth="1" opacity="0.85">
          <path d="M 160 360 L 200 350 L 240 370 L 260 420 L 250 470 L 220 490 L 185 480 L 165 450 L 150 400 Z" />
        </g>
        {/* Europe */}
        <g fill="#fde68a" stroke="#fff" strokeWidth="1" opacity="0.85">
          <path d="M 450 60 L 510 55 L 530 80 L 520 110 L 490 120 L 460 110 L 440 90 Z" />
          <path d="M 460 110 L 510 115 L 520 140 L 500 155 L 470 150 L 450 130 Z" />
        </g>
        {/* Africa */}
        <g fill="#fbbf24" stroke="#fff" strokeWidth="1" opacity="0.85">
          <path d="M 460 160 L 540 150 L 570 190 L 580 260 L 560 330 L 520 380 L 490 390 L 460 360 L 440 290 L 435 210 Z" />
        </g>
        {/* Asia */}
        <g fill="#f9a8d4" stroke="#fff" strokeWidth="1" opacity="0.85">
          <path d="M 530 55 L 750 50 L 800 80 L 820 120 L 790 160 L 740 180 L 680 170 L 620 160 L 570 140 L 540 110 Z" />
          {/* South Asia */}
          <path d="M 620 160 L 680 170 L 700 210 L 680 250 L 640 260 L 610 230 L 600 190 Z" />
          {/* Southeast Asia */}
          <path d="M 720 180 L 790 175 L 820 220 L 800 260 L 760 250 L 730 220 Z" />
        </g>
        {/* Australia */}
        <g fill="#67e8f9" stroke="#fff" strokeWidth="1" opacity="0.85">
          <path d="M 760 300 L 850 295 L 880 330 L 870 380 L 830 400 L 780 390 L 750 360 L 745 320 Z" />
        </g>
        {/* Japan */}
        <g fill="#f9a8d4" stroke="#fff" strokeWidth="0.5" opacity="0.85">
          <ellipse cx="820" cy="140" rx="18" ry="30" />
        </g>
        {/* UK/Ireland */}
        <g fill="#fde68a" stroke="#fff" strokeWidth="0.5" opacity="0.85">
          <ellipse cx="447" cy="80" rx="10" ry="18" />
        </g>

        {/* Equator Line */}
        <line x1="0" y1="250" x2="1000" y2="250" stroke="#93c5fd" strokeWidth="0.7" strokeDasharray="8,6" opacity="0.6" />
        {/* Prime Meridian */}
        <line x1="500" y1="0" x2="500" y2="500" stroke="#93c5fd" strokeWidth="0.7" strokeDasharray="8,6" opacity="0.4" />

        {/* Route path lines */}
        {markers.length > 1 && (
          <polyline
            points={markers
              .filter(m => m.lat && m.lng)
              .map(m => { const p = toSvg(m.lat, m.lng); return `${p.x},${p.y}`; })
              .join(' ')}
            fill="none"
            stroke="#f97316"
            strokeWidth="2"
            strokeDasharray="8,5"
            opacity="0.9"
          />
        )}

        {/* Marker Pins */}
        {markers.filter(m => m.lat && m.lng).map((m, i) => {
          const pos = toSvg(m.lat, m.lng);
          return (
            <g key={i} transform={`translate(${pos.x}, ${pos.y})`}>
              <circle r="10" fill="#6366f1" stroke="white" strokeWidth="2" opacity="0.95" />
              <text textAnchor="middle" dominantBaseline="middle" fontSize="9" fill="white" fontWeight="bold">
                {i + 1}
              </text>
              {m.title && (
                <text y="18" textAnchor="middle" fontSize="8" fill="#1e293b" fontWeight="600">
                  {m.title.length > 12 ? m.title.slice(0, 12) + '…' : m.title}
                </text>
              )}
            </g>
          );
        })}

        {/* Center crosshair */}
        {(() => { const c = toSvg(center[0], center[1]); return (
          <g transform={`translate(${c.x}, ${c.y})`} opacity="0.4">
            <line x1="-10" y1="0" x2="10" y2="0" stroke="#6366f1" strokeWidth="1.5" />
            <line x1="0" y1="-10" x2="0" y2="10" stroke="#6366f1" strokeWidth="1.5" />
          </g>
        ); })()}
      </svg>

      {/* Offline badge */}
      <div className="absolute top-3 right-3 bg-amber-500/90 text-white text-[9px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-full flex items-center gap-1 shadow">
        <WifiOff className="h-3 w-3" />
        Offline Map
      </div>
    </div>
  );
}

export default function InteractiveMap({ markers = [], linePath = [], center = [20, 0], zoom = 2 }) {
  const mapContainerRef = useRef(null);
  const mapInstanceRef = useRef(null);
  const tileLayerRef = useRef(null);
  const markersGroupRef = useRef(null);
  const pathLineRef = useRef(null);
  const searchMarkerRef = useRef(null);

  const [mapStyle, setMapStyle] = useState('map'); // 'map' or 'satellite'
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [isDark, setIsDark] = useState(document.documentElement.classList.contains('dark'));
  const [leafletLoaded, setLeafletLoaded] = useState(typeof window !== 'undefined' && !!window.L);
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  // Poll for Leaflet loaded state (resolves script async load lag)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.L) {
      setLeafletLoaded(true);
      return;
    }
    const interval = setInterval(() => {
      if (window.L) {
        setLeafletLoaded(true);
        clearInterval(interval);
      }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  // Detect theme changes
  useEffect(() => {
    const observer = new MutationObserver(() => {
      setIsDark(document.documentElement.classList.contains('dark'));
    });
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  // Initialize Map
  useEffect(() => {
    if (!leafletLoaded || typeof window === 'undefined' || !window.L) {
      return;
    }

    const L = window.L;

    if (!mapInstanceRef.current && mapContainerRef.current) {
      mapInstanceRef.current = L.map(mapContainerRef.current, {
        center: center,
        zoom: zoom,
        zoomControl: false, // Use our custom zoom buttons
        attributionControl: false
      });

      // Add Tile Layer
      tileLayerRef.current = L.tileLayer(getTileUrl(mapStyle, isDark), {
        maxZoom: 19
      }).addTo(mapInstanceRef.current);

      markersGroupRef.current = L.layerGroup().addTo(mapInstanceRef.current);

      // Trigger size invalidation to fix initial container load sizes
      setTimeout(() => {
        if (mapInstanceRef.current) {
          mapInstanceRef.current.invalidateSize();
        }
      }, 200);
    }

    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, [leafletLoaded]);

  // Handle container resizing and visibility transitions (resolves gray map tiles bug)
  useEffect(() => {
    if (!mapInstanceRef.current || !mapContainerRef.current) return;

    const resizeObj = new ResizeObserver(() => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.invalidateSize();
      }
    });

    resizeObj.observe(mapContainerRef.current);

    return () => {
      resizeObj.disconnect();
    };
  }, [leafletLoaded]);

  // Update tile URLs programmatically on style or theme toggle
  useEffect(() => {
    if (mapInstanceRef.current && tileLayerRef.current && window.L) {
      tileLayerRef.current.setUrl(getTileUrl(mapStyle, isDark));
    }
  }, [mapStyle, isDark, leafletLoaded]);

  // Center update
  useEffect(() => {
    if (mapInstanceRef.current && center) {
      mapInstanceRef.current.setView(center, zoom);
    }
  }, [center, zoom, leafletLoaded]);

  // Helper to determine Tile Layer URL
  function getTileUrl(style, darkTheme) {
    if (style === 'satellite') {
      return 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}';
    }
    // Return CartoDB Voyager for light mode, Dark Matter for dark mode (resembles Google Maps stylings)
    return darkTheme
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
  }

  // Update Markers and Paths
  useEffect(() => {
    if (!mapInstanceRef.current || !window.L) return;

    const L = window.L;

    if (markersGroupRef.current) {
      markersGroupRef.current.clearLayers();
    }

    if (pathLineRef.current) {
      pathLineRef.current.remove();
      pathLineRef.current = null;
    }

    const leafletMarkers = [];

    // Add main pins
    markers.forEach(m => {
      if (m.lat && m.lng) {
        const customIcon = L.divIcon({
          className: 'custom-div-icon',
          html: `<div class="w-8 h-8 rounded-full bg-primary-600 border-2 border-white text-white flex items-center justify-center shadow-lg font-bold text-xs transform hover:scale-110 transition-transform">${m.label || '📍'}</div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16],
          popupAnchor: [0, -16]
        });

        const marker = L.marker([m.lat, m.lng], { icon: customIcon })
          .bindPopup(`
            <div class="p-2 font-sans max-w-[200px]">
              <h4 class="font-bold text-sm text-slate-900">${m.title || 'Location'}</h4>
              <p class="text-xs text-slate-600 mt-1">${m.desc || ''}</p>
            </div>
          `);

        markersGroupRef.current.addLayer(marker);
        leafletMarkers.push(marker);
      }
    });

    // Draw route lines connecting markers
    if (linePath && linePath.length > 1) {
      const latlngs = linePath.map(pt => [pt.lat, pt.lng]);
      pathLineRef.current = L.polyline(latlngs, {
        color: '#f97316', // Sunset Orange route path line
        weight: 3.5,
        opacity: 0.9,
        dashArray: '6, 8'
      }).addTo(mapInstanceRef.current);
    }

    // Fit bounds
    if (leafletMarkers.length > 0) {
      const group = L.featureGroup(leafletMarkers);
      mapInstanceRef.current.fitBounds(group.getBounds().pad(0.2));
    }
  }, [markers, linePath, leafletLoaded]);

  // Zoom handlers
  const handleZoomIn = () => {
    if (mapInstanceRef.current) mapInstanceRef.current.zoomIn();
  };

  const handleZoomOut = () => {
    if (mapInstanceRef.current) mapInstanceRef.current.zoomOut();
  };

  // Google Maps Search geocoding
  const handleSearchSubmit = async (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setSearchLoading(true);
    setSearchError('');

    try {
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(searchQuery)}`);
      if (res.ok) {
        const data = await res.json();
        if (data && data.length > 0) {
          const first = data[0];
          const lat = parseFloat(first.lat);
          const lon = parseFloat(first.lon);

          if (mapInstanceRef.current && window.L) {
            const L = window.L;

            // Remove old search marker
            if (searchMarkerRef.current) {
              searchMarkerRef.current.remove();
            }

            // Create red pin icon for searched location
            const searchIcon = L.divIcon({
              className: 'custom-search-icon',
              html: `<div class="w-9 h-9 rounded-full bg-rose-500 border-2 border-white text-white flex items-center justify-center shadow-2xl font-bold text-sm animate-bounce">📍</div>`,
              iconSize: [36, 36],
              iconAnchor: [18, 18],
              popupAnchor: [0, -18]
            });

            const marker = L.marker([lat, lon], { icon: searchIcon })
              .addTo(mapInstanceRef.current)
              .bindPopup(`
                <div class="p-2.5 font-sans max-w-[220px]">
                  <h4 class="font-extrabold text-xs text-rose-600 uppercase tracking-wide">Searched Location</h4>
                  <p class="font-bold text-sm text-slate-800 dark:text-slate-900 mt-1">${first.display_name.split(',')[0]}</p>
                  <p class="text-[10px] text-slate-500 mt-1">${first.display_name}</p>
                </div>
              `)
              .openPopup();

            searchMarkerRef.current = marker;
            mapInstanceRef.current.flyTo([lat, lon], 12);
          }
        } else {
          setSearchError('Location not found.');
        }
      } else {
        setSearchError('Search failed.');
      }
    } catch (err) {
      console.error(err);
      setSearchError('Server connection error.');
    } finally {
      setSearchLoading(false);
    }
  };

  const clearSearch = () => {
    setSearchQuery('');
    setSearchError('');
    if (searchMarkerRef.current) {
      searchMarkerRef.current.remove();
      searchMarkerRef.current = null;
    }
  };

  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden shadow-inner bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
      
      {/* Offline SVG Map (when offline or toggled) */}
      {isOffline ? (
        <div className="w-full h-full min-h-[300px] z-10">
          <OfflineWorldMap markers={markers} center={center} />
        </div>
      ) : (
        <div ref={mapContainerRef} className="w-full h-full min-h-[300px] z-10"></div>
      )}

      {/* Floating Google Maps Styled Search Bar (Top-Left) */}
      <div className="absolute top-4 left-4 z-[500] max-w-[320px] w-[calc(100%-2rem)]">
        <form onSubmit={handleSearchSubmit} className="flex items-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-lg shadow-lg overflow-hidden p-1 gap-1">
          <input
            type="text"
            placeholder="Search Google Maps..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="flex-1 px-3 py-1.5 text-xs bg-transparent text-slate-800 dark:text-white outline-none placeholder-slate-400 font-semibold"
          />
          {searchQuery && (
            <button type="button" onClick={clearSearch} className="p-1 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-md text-slate-400 transition-colors">
              <X className="h-4 w-4" />
            </button>
          )}
          <button type="submit" disabled={searchLoading} className="p-2 bg-primary-600 hover:bg-primary-500 rounded-md text-white shadow-sm transition-colors flex items-center justify-center">
            {searchLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Search className="h-3.5 w-3.5" />}
          </button>
        </form>
        {searchError && (
          <div className="mt-1 bg-rose-500/10 border border-rose-500/20 text-rose-500 text-[10px] font-bold px-2 py-1 rounded-md shadow flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-rose-500 rounded-full shrink-0"></span>
            <span>{searchError}</span>
          </div>
        )}
      </div>

      {/* Custom Satellite & Map / Offline View Switcher Controls (Bottom-Left) */}
      <div className="absolute bottom-4 left-4 z-[500] flex gap-1.5">
        {!isOffline && (
          <button
            onClick={() => setMapStyle(mapStyle === 'map' ? 'satellite' : 'map')}
            className="p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 rounded-lg shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider select-none"
            title="Toggle Map Style"
          >
            <Layers className="h-4 w-4" />
            <span>{mapStyle === 'map' ? 'Satellite' : 'Map View'}</span>
          </button>
        )}
        <button
          onClick={() => setIsOffline(!isOffline)}
          className={`p-2.5 border rounded-lg shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider select-none ${
            isOffline 
              ? 'bg-amber-500 border-amber-500 text-white hover:bg-amber-400' 
              : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-primary-500'
          }`}
          title={isOffline ? 'Switch to Online Map' : 'Switch to Offline Map'}
        >
          {isOffline ? <Wifi className="h-4 w-4" /> : <WifiOff className="h-4 w-4" />}
          <span>{isOffline ? 'Go Online' : 'Offline Map'}</span>
        </button>
      </div>

      {/* Custom Floating Zoom Controls (Bottom-Right) */}
      <div className="absolute bottom-4 right-4 z-[500] flex flex-col gap-1.5">
        <button
          onClick={handleZoomIn}
          className="p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 rounded-lg shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center justify-center"
          title="Zoom In"
        >
          <Plus className="h-4 w-4" />
        </button>
        <button
          onClick={handleZoomOut}
          className="p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:text-primary-500 dark:hover:text-primary-400 rounded-lg shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center justify-center"
          title="Zoom Out"
        >
          <Minus className="h-4 w-4" />
        </button>
      </div>

      {/* Floating Indicator */}
      <div className="absolute top-4 right-4 z-[400] bg-white/90 dark:bg-slate-900/90 px-2 py-1 rounded border border-slate-200/50 dark:border-slate-800/50 shadow text-[8px] font-bold text-slate-400 tracking-wider uppercase">
        Google Engine Link
      </div>
    </div>
  );
}
