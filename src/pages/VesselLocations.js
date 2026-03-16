import React, { useState, useEffect, useRef } from 'react';
import { api } from '../utils/api';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import { MapPin, RefreshCw, Ship, Trash2 } from 'lucide-react';
import PageLayout from '../components/PageLayout';
import { useSidebar } from '../contexts/SidebarContext';
import { usePortal } from '../contexts/PortalContext';
import ClientSidebar from '../components/ClientSidebar';
import FixedSidebar from '../components/FixedSidebar';

const VesselLocations = () => {
  const { user, userType, logout } = useAuth();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [loading, setLoading] = useState(true);
  const [locations, setLocations] = useState([]);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [locationNames, setLocationNames] = useState({});
  const mapRef = useRef(null);
  const markersRef = useRef([]);

  useEffect(() => {
    // Check if Leaflet is already loaded
    if (window.L) {
      setMapLoaded(true);
      return;
    }

    // Check if script is already being loaded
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

    // Load Leaflet CSS (without integrity check for better compatibility)
    const existingLink = document.querySelector('link[href*="leaflet"]');
    if (!existingLink) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    // Load Leaflet JS (without integrity check for better compatibility)
    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.async = true;
    script.defer = true;
    script.onload = () => {
      // Wait a bit for L to be available
      setTimeout(() => {
        if (window.L) {
          setMapLoaded(true);
        } else {
          console.error('Leaflet loaded but L object not available');
          toast.error('Failed to initialize map library');
          setLoading(false);
        }
      }, 100);
    };
    script.onerror = () => {
      console.error('Failed to load Leaflet script');
      toast.error('Failed to load map library. Please check your internet connection.');
      setLoading(false);
    };
    document.head.appendChild(script);
  }, []);

  const getLocationName = async (latitude, longitude) => {
    try {
      // Use Nominatim (OpenStreetMap) for reverse geocoding
      // Try multiple zoom levels to get the best location name
      const zoomLevels = [14, 12, 16];
      
      for (const zoom of zoomLevels) {
        try {
          const response = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&zoom=${zoom}&addressdetails=1`,
            {
              headers: {
                'User-Agent': 'CFM-Vessel-Locations-App'
              }
            }
          );
          
          if (!response.ok) continue;
          
          const data = await response.json();
          if (data && data.address) {
            const address = data.address;
            let locationName = '';
            
            // For Indian locations, prioritize taluka/sub-district names
            if (address.subdistrict) {
              locationName = address.subdistrict;
            } else if (address.county) {
              const countyLower = address.county.toLowerCase();
              if (countyLower.includes('taluka') || countyLower.includes('tehsil')) {
                locationName = address.county;
              } else {
                locationName = address.county;
              }
            }
            
            // If we got a good taluka/district name, return it
            if (locationName && (locationName.toLowerCase().includes('taluka') || locationName.toLowerCase().includes('tehsil') || locationName.toLowerCase().includes('district'))) {
              return locationName;
            }
            
            // Fallback to city/town/village if taluka not found
            if (!locationName) {
              locationName = address.city || address.town || address.village || address.municipality;
            }
            
            // If still no name, try extracting from display_name
            if (!locationName && data.display_name) {
              const parts = data.display_name.split(',');
              // Look for taluka, tehsil, or district in the address parts
              for (let part of parts) {
                const trimmed = part.trim().toLowerCase();
                if (trimmed.includes('taluka') || trimmed.includes('tehsil') || trimmed.includes('district')) {
                  locationName = part.trim();
                  break;
                }
              }
              // If no taluka/district found, use first meaningful part
              if (!locationName && parts.length > 0) {
                locationName = parts[0].trim();
              }
            }
            
            // If we have a location name, return it
            if (locationName) {
              return locationName;
            }
          }
        } catch (err) {
          // Continue to next zoom level
          continue;
        }
      }
      
      // Final fallback - try one more time with default zoom
      try {
        const response = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`,
          {
            headers: {
              'User-Agent': 'CFM-Vessel-Locations-App'
            }
          }
        );
        const data = await response.json();
        if (data && data.display_name) {
          const parts = data.display_name.split(',');
          return parts[0]?.trim() || 'Unknown Location';
        }
      } catch (err) {
        // Ignore
      }
      
      return 'Unknown Location';
    } catch (error) {
      console.error('Error fetching location name:', error);
      return 'Unknown Location';
    }
  };

  const fetchLocations = async () => {
    try {
      setLoading(true);
      // Determine route based on user type
      const currentUserType = userType || (user?.role === 'super_admin' || user?.role === 'admin' ? 'admin' : 'client');
      const route = currentUserType === 'admin' ? '/admin/vessels/locations' : '/client/vessels/locations';
      const response = await api.get(route);
      const fetchedLocations = response.data.locations || [];
      setLocations(fetchedLocations);
      
      // Fetch location names for all locations with delay to avoid rate limiting
      const names = {};
      for (let i = 0; i < fetchedLocations.length; i++) {
        const location = fetchedLocations[i];
        const key = `${location.latitude},${location.longitude}`;
        const locationName = await getLocationName(location.latitude, location.longitude);
        names[key] = locationName;
        
        // Add delay between requests to respect Nominatim rate limits (1 request per second)
        if (i < fetchedLocations.length - 1) {
          await new Promise(resolve => setTimeout(resolve, 1100));
        }
      }
      setLocationNames(names);
    } catch (error) {
      console.error('Error fetching vessel locations:', error);
      toast.error('Failed to fetch vessel locations');
    } finally {
      setLoading(false);
    }
  };

  const clearLocations = async () => {
    if (!window.confirm('Are you sure you want to clear all vessel locations? This will delete location data for all vessels.')) {
      return;
    }

    try {
      setLoading(true);
      // Determine route based on user type
      const currentUserType = userType || (user?.role === 'super_admin' || user?.role === 'admin' ? 'admin' : 'client');
      const route = currentUserType === 'admin' ? '/admin/vessels/locations' : '/client/vessels/locations';
      
      await api.delete(route);
      toast.success('Vessel locations cleared successfully');
      
      // Refresh the locations list (will be empty now)
      setLocations([]);
      setLocationNames({});
      
      // Clear map markers
      markersRef.current.forEach(marker => {
        if (marker) marker.remove();
      });
      markersRef.current = [];
      
      // Reset map view
      if (mapRef.current) {
        mapRef.current.setView([0, 0], 2);
      }
    } catch (error) {
      console.error('Error clearing vessel locations:', error);
      toast.error(error.response?.data?.message || 'Failed to clear vessel locations');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLocations();
  }, []);

  useEffect(() => {
    if (mapLoaded && window.L && locations.length >= 0) {
      initializeMap();
    }
  }, [mapLoaded, locations, locationNames]);

  const initializeMap = () => {
    if (!window.L) return;
    
    const mapContainer = document.getElementById('vessel-map');
    if (!mapContainer) return;

    // Clear existing map if any
    if (mapRef.current) {
      mapRef.current.remove();
      mapRef.current = null;
    }

    // Clear existing markers
    markersRef.current.forEach(marker => {
      if (marker) marker.remove();
    });
    markersRef.current = [];

    // Default center (if no locations, show world map)
    let center = [0, 0];
    let zoom = 2;

    if (locations.length > 0) {
      // Calculate center from all locations
      const avgLat = locations.reduce((sum, loc) => sum + loc.latitude, 0) / locations.length;
      const avgLng = locations.reduce((sum, loc) => sum + loc.longitude, 0) / locations.length;
      center = [avgLat, avgLng];
      zoom = locations.length === 1 ? 8 : 4;
    }

    // Initialize map
    const map = window.L.map(mapContainer, {
      center,
      zoom,
      zoomControl: true
    });

    // Prevent map clicks from closing sidebar
    map.on('click', (e) => {
      if (e.originalEvent) {
        e.originalEvent.stopPropagation();
        e.originalEvent.preventDefault();
      }
    });
    
    map.on('mousedown', (e) => {
      if (e.originalEvent) {
        e.originalEvent.stopPropagation();
      }
    });
    
    map.on('touchstart', (e) => {
      if (e.originalEvent) {
        e.originalEvent.stopPropagation();
      }
    });

    // Add OpenStreetMap tile layer
    window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19
    }).addTo(map);

    mapRef.current = map;

    // Add markers for each vessel
    locations.forEach((location) => {
      // Create custom icon
      const vesselIcon = window.L.divIcon({
        className: 'vessel-marker',
        html: `
          <div style="
            background-color: #3B82F6;
            width: 40px;
            height: 40px;
            border-radius: 50%;
            border: 3px solid white;
            display: flex;
            align-items: center;
            justify-content: center;
            box-shadow: 0 2px 8px rgba(0,0,0,0.3);
          ">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
              <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z"/>
            </svg>
          </div>
        `,
        iconSize: [40, 40],
        iconAnchor: [20, 20],
        popupAnchor: [0, -20]
      });

      const marker = window.L.marker([location.latitude, location.longitude], {
        icon: vesselIcon,
        title: location.vesselName
      }).addTo(map);

      // Get location name
      const locationKey = `${location.latitude},${location.longitude}`;
      const locationName = locationNames[locationKey] || 'Loading...';

      // Create popup content
      const popupContent = `
        <div style="padding: 8px; min-width: 200px;">
          <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: bold; color: #1F2937;">
            ${location.vesselName}
          </h3>
          <p style="margin: 4px 0; font-size: 14px; color: #6B7280;">
            <strong>Location:</strong> ${locationName}
          </p>
          <p style="margin: 4px 0; font-size: 14px; color: #6B7280;">
            <strong>Client:</strong> ${location.clientName}
          </p>
          <p style="margin: 4px 0; font-size: 12px; color: #9CA3AF;">
            <strong>Coordinates:</strong> ${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}
          </p>
          <p style="margin: 4px 0; font-size: 12px; color: #9CA3AF;">
            <strong>Last Updated:</strong> ${location.lastUpdated ? new Date(location.lastUpdated).toLocaleString() : 'N/A'}
          </p>
          <p style="margin: 4px 0; font-size: 12px; color: #9CA3AF;">
            <strong>Last Login:</strong> ${location.lastLogin ? new Date(location.lastLogin).toLocaleString() : 'N/A'}
          </p>
        </div>
      `;

      marker.bindPopup(popupContent);
      markersRef.current.push(marker);
    });

    // Fit bounds if there are multiple locations
    if (locations.length > 1) {
      const bounds = locations.map(loc => [loc.latitude, loc.longitude]);
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString();
  };

  // Determine which sidebar to use based on userType
  const { Sidebar } = usePortal();
  const SidebarComponent = (userType === 'client' || userType === 'operation') ? Sidebar : FixedSidebar;

  return (
    <PageLayout
      sidebarComponent={SidebarComponent}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout,
        notifications: []
      }}
      sidebarOpen={sidebarOpen}
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
      >
        <div className="mb-6">
          <div className="flex items-center justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-gray-900 flex items-center gap-2">
                  <MapPin className="h-8 w-8 text-blue-600" />
                  Vessel Locations
                </h1>
                <p className="text-gray-600 mt-2">Track real-time locations of all vessels</p>
              </div>
              <div className="flex items-center gap-3">
                {locations.length > 0 && (
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      clearLocations();
                    }}
                    disabled={loading}
                    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 flex items-center gap-2 disabled:opacity-50"
                    title="Clear all vessel locations"
                  >
                    <Trash2 className="h-4 w-4" />
                    Clear Locations
                  </button>
                )}
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    fetchLocations();
                  }}
                  disabled={loading}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center gap-2 disabled:opacity-50"
                >
                  <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
                  Refresh
                </button>
              </div>
            </div>
          </div>

          {loading && locations.length === 0 ? (
            <div className="flex items-center justify-center h-96">
              <div className="text-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <p className="text-gray-600">Loading vessel locations...</p>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6" onClick={(e) => e.stopPropagation()}>
              {/* Map */}
              <div 
                className="lg:col-span-2" 
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                }}
                onMouseDown={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                }}
                onTouchStart={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                }}
                style={{ position: 'relative', zIndex: 1001 }}
              >
                <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                  <div 
                    id="vessel-map" 
                    style={{ 
                      height: '600px', 
                      width: '100%',
                      zIndex: 1001,
                      position: 'relative',
                      pointerEvents: 'auto'
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                    }}
                    onMouseDown={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                    }}
                    onTouchStart={(e) => {
                      e.stopPropagation();
                      e.preventDefault();
                    }}
                  ></div>
                </div>
              </div>

              {/* Vessel List - Fixed Sidebar */}
              <div 
                className="lg:col-span-1 lg:sticky lg:top-6 lg:self-start"
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                }}
                onMouseDown={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                }}
                onTouchStart={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                }}
                style={{ position: 'relative', zIndex: 1002 }}
              >
                <div className="bg-white rounded-lg shadow-lg p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
                    <Ship className="h-5 w-5 text-blue-600" />
                    Vessels ({locations.length})
                  </h2>
                  {locations.length === 0 ? (
                    <div className="text-center py-8">
                      <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-600">No vessel locations available</p>
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[540px] overflow-y-auto">
                      {locations.map((location, index) => (
                        <div
                          key={index}
                          className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors cursor-pointer"
                          onClick={(e) => {
                            e.stopPropagation();
                            if (mapRef.current && markersRef.current[index]) {
                              mapRef.current.setView([location.latitude, location.longitude], 10);
                              markersRef.current[index].openPopup();
                            }
                          }}
                        >
                          <h3 className="font-semibold text-gray-900 mb-1">{location.vesselName}</h3>
                          <p className="text-sm text-gray-600 mb-1">{location.clientName}</p>
                          <p className="text-sm text-blue-600 mb-2 font-medium">
                            {locationNames[`${location.latitude},${location.longitude}`] || 'Loading...'}
                          </p>
                          <div className="space-y-1 text-xs text-gray-500">
                            <p>
                              <strong>Coordinates:</strong> {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
                            </p>
                            <p>
                              <strong>Last Updated:</strong> {formatDate(location.lastUpdated)}
                            </p>
                            <p>
                              <strong>Last Login:</strong> {formatDate(location.lastLogin)}
                            </p>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
      </div>
      
      {/* Leaflet CSS Fix */}
      <style>{`
        .leaflet-container {
          font-family: inherit;
        }
        .vessel-marker {
          background: transparent !important;
          border: none !important;
        }
      `}</style>
    </PageLayout>
  );
};

export default VesselLocations;
