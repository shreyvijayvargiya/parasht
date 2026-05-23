import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Battle } from '../types';

interface MapContainerProps {
  battles: Battle[];
  selectedBattle: Battle | null;
  onSelectBattle: (battle: Battle | null) => void;
  themeMode: 'light' | 'dark';
  showStateBoundaries: boolean;
  showCities: boolean;
}

// Coordinate of India's center for map initialization
const INDIA_CENTER: [number, number] = [22.9734, 78.6568];
const DEFAULT_ZOOM = 5;

// Major historical/geographical Indian cities to show as filterable overlay
interface HistoricCity {
  name: string;
  state: string;
  lat: number;
  lng: number;
  importance: string;
}

const HISTORIC_CITIES: HistoricCity[] = [
  { name: 'Panipat', state: 'Haryana', lat: 29.3909, lng: 76.9635, importance: 'Site of three game-changing empire battles.' },
  { name: 'Delhi', state: 'Delhi', lat: 28.6139, lng: 77.2090, importance: 'Imperial seat of power for Sultanates and Mughals.' },
  { name: 'Kolkata (Calcutta)', state: 'West Bengal', lat: 22.5726, lng: 88.3639, importance: 'EIC trade capital and administrative nerve-center.' },
  { name: 'Pune', state: 'Maharashtra', lat: 18.5204, lng: 73.8567, importance: 'Maratha Peshwa seat of power and military hub.' },
  { name: 'Assaye', state: 'Maharashtra', lat: 20.2500, lng: 75.9000, importance: 'Wellesley\'s decisive victory over Maratha forces.' },
  { name: 'Jhansi', state: 'Uttar Pradesh', lat: 25.4571, lng: 78.5802, importance: 'Sovereign rebel state led by Rani Lakshmibai.' },
  { name: 'Srirangapatna', state: 'Karnataka', lat: 12.4230, lng: 76.6900, importance: 'Fortified island capital of Tipu Sultan\'s Mysore.' },
  { name: 'Guwahati', state: 'Assam', lat: 26.1445, lng: 91.7362, importance: 'Ahom battleground against expanding Mughal navy.' },
  { name: 'Peshawar', state: 'Historic Punjab', lat: 34.0150, lng: 71.5250, importance: 'Gateway for Mahmud of Ghazni\'s early invasions.' },
  { name: 'Gwalior', state: 'Madhya Pradesh', lat: 26.2183, lng: 78.1828, importance: 'Strategic fort fought over by rebels, Mughals and British.' }
];

export default function MapContainer({
  battles,
  selectedBattle,
  onSelectBattle,
  themeMode,
  showStateBoundaries,
  showCities,
}: MapContainerProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const geoJsonLayerRef = useRef<L.GeoJSON | null>(null);

  
  // Keep arrays of markers to easily clear them
  const markersRef = useRef<L.Marker[]>([]);
  const cityMarkersRef = useRef<L.Marker[]>([]);

  const [geoJsonData, setGeoJsonData] = useState<any>(null);
  const [loadingGeoJson, setLoadingGeoJson] = useState<boolean>(false);

  // Fetch Northern/All India state boundaries GeoJSON
  useEffect(() => {
    setLoadingGeoJson(true);
    // Reliable CDN repository for simplified Indian State Boundaries GeoJSON
    const geoJsonUrl = 'https://raw.githubusercontent.com/Anuj-Dutt/india-states-geojson/master/india_states.geojson';
    
    fetch(geoJsonUrl)
      .then((res) => {
        if (!res.ok) throw new Error('Primary GeoJSON source failed');
        return res.json();
      })
      .then((data) => {
        setGeoJsonData(data);
        setLoadingGeoJson(false);
      })
      .catch((err) => {
        console.warn('Fallback to secondary GeoJSON source: ', err);
        // Try alternate source
        const altUrl = 'https://raw.githubusercontent.com/HindustanTimesLabs/shapefiles/master/user_upload_api/india_state.json';
        fetch(altUrl)
          .then((res) => res.json())
          .then((data) => {
            setGeoJsonData(data);
            setLoadingGeoJson(false);
          })
          .catch((secondaryErr) => {
            console.error('All GeoJSON sources failed to load state boundaries', secondaryErr);
            setLoadingGeoJson(false);
          });
      });
  }, []);

  // Initialize Map Instance (Only Once)
  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return;

    // Create the map focusing on India
    const map = L.map(mapContainerRef.current, {
      center: INDIA_CENTER,
      zoom: DEFAULT_ZOOM,
      minZoom: 4,
      maxZoom: 12,
      maxBounds: [
        [5.0, 60.0],  // SW Southwest Bounds
        [40.0, 100.0] // NE Northeast Bounds
      ],
      zoomControl: false, // Customized controls UI for premium look
    });

    // Add custom zoom control in top right
    L.control.zoom({ position: 'topright' }).addTo(map);

    mapInstanceRef.current = map;

    // Cleanup on unmount
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  // Manage Map Tile theme (Light vs Dark mode)
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Remove old tile layer if any
    if (tileLayerRef.current) {
      tileLayerRef.current.remove();
    }

    // Elegant CartoDB styles perfectly suited for Dark/White aesthetics
    const tileUrl = themeMode === 'dark'
      ? 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
      : 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png';

    const tileAttribution = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>';

    const tileLayer = L.tileLayer(tileUrl, {
      attribution: tileAttribution,
      subdomains: 'abcd',
      maxZoom: 20
    }).addTo(map);

    tileLayerRef.current = tileLayer;
  }, [themeMode]);

  // Handle State Boundaries Rendering and toggle
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear previous GeoJSON layer
    if (geoJsonLayerRef.current) {
      geoJsonLayerRef.current.remove();
      geoJsonLayerRef.current = null;
    }

    if (!showStateBoundaries || !geoJsonData) return;

    // Build the GeoJSON outline with beautiful state hover metrics
    const boundaryLayer = L.geoJSON(geoJsonData, {
      style: () => ({
        color: themeMode === 'dark' ? 'rgba(156, 130, 74, 0.25)' : 'rgba(156, 130, 74, 0.2)', // elegant gold stroke lines
        weight: 1.2,
        fillColor: themeMode === 'dark' ? '#1c1b16' : '#faf9f6', 
        fillOpacity: 0.1,
        className: 'transition-all duration-300'
      }),
      onEachFeature: (feature, layer) => {
        // Bind rich tooltip for State name on hover
        const stateName = feature.properties?.ST_NM || feature.properties?.name || 'Indian Territory';
        layer.bindTooltip(`
          <div class="px-2.5 py-1  text-[11px] font-bold rounded border   tracking-wider
            ${themeMode === 'dark' ? 'bg-[#111] border-white/10 text-gold-450' : 'bg-[#fff] border-black/15 text-gold-600'}">
            🏛️ ${stateName}
          </div>
        `, {
          sticky: true,
          direction: 'auto',
          opacity: 0.95
        });

        // Hover events
        layer.on({
          mouseover: (e) => {
            const l = e.target;
            l.setStyle({
              fillOpacity: 0.25,
              weight: 1.8,
              color: themeMode === 'dark' ? '#9c824a' : '#7c6637'
            });
          },
          mouseout: (e) => {
            const l = e.target;
            l.setStyle({
              fillOpacity: 0.1,
              weight: 1.2,
              color: themeMode === 'dark' ? 'rgba(156, 130, 74, 0.25)' : 'rgba(156, 130, 74, 0.2)'
            });
          }
        });
      }
    }).addTo(map);

    geoJsonLayerRef.current = boundaryLayer;
  }, [showStateBoundaries, geoJsonData, themeMode]);

  // Handle Cities Boundaries/Markers toggle
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear old city markers
    cityMarkersRef.current.forEach(m => m.remove());
    cityMarkersRef.current = [];

    if (!showCities) return;

    HISTORIC_CITIES.forEach((city) => {
      // Create a nice small circular dot for cities
      const cityIcon = L.divIcon({
        className: 'custom-city-icon',
        html: `
          <div class="group relative flex items-center justify-center">
            <div class="h-2 w-2 rounded-full ${themeMode === 'dark' ? 'bg-amber-500' : 'bg-gold-500'} border border-black/50"></div>
            <!-- Tooltip text rendered via pure CSS -->
            <span class="absolute scale-0 group-hover:scale-100 transition-all rounded px-2 py-0.5 shadow-sm   text-[11px] whitespace-nowrap left-4 font-bold
              ${themeMode === 'dark' ? 'bg-[#0f0f0f] text-gold-450 border border-white/10' : 'bg-white text-gold-600 border border-black/10'}">
              ${city.name}
            </span>
          </div>
        `,
        iconSize: [12, 12],
        iconAnchor: [6, 6]
      });

      const cityMarker = L.marker([city.lat, city.lng], { icon: cityIcon });
      
      // Bind rich detailed popup about the historic city's importance
      cityMarker.bindPopup(`
        <div class="p-3  max-w-xs ${themeMode === 'dark' ? 'text-slate-100' : 'text-slate-900'}">
          <div class="flex items-center gap-1.5 font-bold text-xs  tracking-wider border-b pb-1.5 mb-2 ${themeMode === 'dark' ? 'border-white/10' : 'border-black/5'}">
            <span class="text-xs">🌇</span>
            <span>${city.name}</span>
            <span class="font-sans text-[9px] ml-auto px-2 py-0.5 rounded border border-dashed border-gold-500/30">
              ${city.state}
            </span>
          </div>
          <p class="text-[11px]  m-0  text-slate-400 dark:text-slate-355">
            ${city.importance}
          </p>
        </div>
      `, {
        className: themeMode === 'dark' ? 'dark-popup' : 'light-popup',
        closeButton: false
      });

      cityMarker.addTo(map);
      cityMarkersRef.current.push(cityMarker);
    });
  }, [showCities, themeMode]);

  // Update Battle Markers Dynamically when filtered/selected
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map) return;

    // Clear previous markers
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    battles.forEach((battle) => {
      const isSelected = selectedBattle?.id === battle.id;

      // Classifying marker colors based on category:
      // Turks: Amber/Orange, Mughals: Emerald/Green, Britishers: Crimson/Red
      let colorClass = 'bg-rose-600 border-rose-500';
      let iconEmoji = '💂'; // default
      
      switch (battle.category) {
        case 'turks':
          colorClass = 'bg-amber-600 border-amber-550';
          iconEmoji = '🏹';
          break;
        case 'mughals':
          colorClass = 'bg-emerald-600 border-emerald-550';
          iconEmoji = '🕌';
          break;
        case 'britishers':
          colorClass = 'bg-rose-600 border-rose-555';
          iconEmoji = '🇬🇧';
          break;
      }

      // If active/selected, add pulse scale-up and glowing gold shadow
      const markerHtml = `
        <div class="flex items-center justify-center relative cursor-pointer group">
          <!-- Pulse animation layer -->
          <div class="absolute h-9 w-9 rounded-full ${colorClass.split(' ')[0]} opacity-25 animate-ping duration-1500"></div>
          
          <!-- Outer circular frame -->
          <div class="h-8 w-8 rounded flex items-center justify-center shadow-lg transition-transform duration-300 ease-out border
            ${isSelected ? 'scale-125 border-gold-450 ring-2 ring-gold-500/50' : 'border-white/20 hover:scale-110 hover:border-gold-500'} 
            ${colorClass.split(' ')[0]} text-xs font-bold leading-none select-none">
            ${iconEmoji}
          </div>

          <!-- Quick Hover Battle Banner tag -->
          <div class="absolute scale-0 group-hover:scale-100 transition-all duration-200 pointer-events-none -top-11 z-[500] whitespace-nowrap shadow-xl px-2.5 py-1 rounded text-[10px] font-sans leading-none border  tracking-wider
            ${themeMode === 'dark' ? 'bg-[#0f0f0f] border-white/10 text-gold-450' : 'bg-white border-black/15 text-gold-600'}">
            💥 ${battle.name} (${battle.year} AD)
          </div>
        </div>
      `;

      const customIcon = L.divIcon({
        className: `custom-battle-marker-${battle.id}`,
        html: markerHtml,
        iconSize: [36, 36],
        iconAnchor: [18, 18],
      });

      const marker = L.marker([battle.lat, battle.lon], { icon: customIcon });

      // Handle marker click to update selection state
      marker.on('click', () => {
        onSelectBattle(battle);
        
        // Pan and slightly zoom to location of interest
        map.setView([battle.lat, battle.lon], 7, {
          animate: true,
          duration: 0.8
        });
      });

      marker.addTo(map);
      markersRef.current.push(marker);
    });
  }, [battles, selectedBattle, themeMode, onSelectBattle]);

  // Center Map on Selected Battle changes
  useEffect(() => {
    const map = mapInstanceRef.current;
    if (!map || !selectedBattle) return;

    // Direct pan when sidebar selections occur
    map.setView([selectedBattle.lat, selectedBattle.lon], 7, {
      animate: true,
      duration: 0.8
    });
  }, [selectedBattle]);

  return (
    <div className="relative w-full h-full">
      {/* Map Element div */}
      <div 
        ref={mapContainerRef} 
        id="leaflet-india-battle-map"
        className="w-full h-full z-10 select-none bg-editorial-black" 
      />

      {/* Interactive Floating Layers/Zoom Control Panel */}
      <div className="absolute top-4 left-4 z-20 flex flex-col gap-2.5">
        <div className={`p-4 rounded border shadow-xl flex flex-col gap-1.5 max-w-[190px] transition-colors duration-300
          ${themeMode === 'dark' ? 'bg-editorial-matte/90 border-white/10 text-white' : 'bg-white/95 border-black/10 text-slate-900'}`}>
          <div className="flex items-center gap-1.5 font-sans font-extrabold text-md  tracking-wider text-gold-500">
            <span>🗺️ Ledger Index</span>
          </div>
          <div className="flex flex-col gap-2 pt-1 text-[11px]  ">
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
              <span>Mughal Faction</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-amber-500"></span>
              <span>Turk campaigns</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-rose-500"></span>
              <span>British engagements</span>
            </div>
            {showStateBoundaries && (
              <div className="flex items-center gap-2 border-t pt-1.5 mt-1 border-gold-500/10">
                <span className="h-px w-3 bg-gold-450"></span>
                <span className="text-[10px] font-sans not- text-slate-400">Territory Boundaries</span>
              </div>
            )}
            {showCities && (
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-amber-500 border border-black/30 animate-pulse"></span>
                <span className="text-[10px] font-sans not- text-slate-400">Historic Centers</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {loadingGeoJson && (
        <div className="absolute bottom-4 right-4 z-20 flex items-center gap-2 px-3 py-1.5 rounded font-sans text-[9px]  tracking-wider font-bold shadow-lg animate-pulse border
          bg-editorial-matte border-white/10 text-gold-450">
          <span>⏳ Ledger Boundaries Syncing...</span>
        </div>
      )}

      {/* Styled Override for Leaflet Popups to match Light / Dark Theme */}
      <style>{`
        .leaflet-popup-content-wrapper {
          background: ${themeMode === 'dark' ? '#0f0f0f' : '#ffffff'} !important;
          color: ${themeMode === 'dark' ? '#eceae4' : '#0f172a'} !important;
          border-radius: 4px !important;
          border: 1px solid ${themeMode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.15)'} !important;
          box-shadow: 0 15px 30px rgb(0 0 0 / 0.5) !important;
          padding: 0px !important;
        }
        .leaflet-popup-content {
          margin: 0px !important;
        }
        .leaflet-popup-tip {
          background: ${themeMode === 'dark' ? '#0f0f0f' : '#ffffff'} !important;
          border: 1px solid ${themeMode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.15)'} !important;
        }
        .leaflet-bar {
          border: none !important;
          box-shadow: 0 5px 15px rgb(0 0 0 / 0.3) !important;
        }
        .leaflet-bar a {
          background-color: ${themeMode === 'dark' ? '#0f0f0f' : '#ffffff'} !important;
          color: ${themeMode === 'dark' ? '#bfa36a' : '#5c4b2b'} !important;
          border: 1px solid ${themeMode === 'dark' ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.12)'} !important;
          border-radius: 4px !important;
        }
        .leaflet-bar a:hover {
          background-color: ${themeMode === 'dark' ? '#171717' : '#faf9f6'} !important;
        }
        .leaflet-tooltip {
          background: transparent !important;
          border: none !important;
          box-shadow: none !important;
          padding: 0 !important;
        }
      `}</style>
    </div>
  );
}

