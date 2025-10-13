'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { VisitorLocation } from '@/app/lib/visitorsService';

// Fix for default marker icons in Next.js
const DefaultIcon = L.Icon.Default.prototype as unknown as { _getIconUrl?: string };
delete DefaultIcon._getIconUrl;

L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.7.1/images/marker-shadow.png',
});

interface VisitorsMapProps {
  visitors: VisitorLocation[];
}

// Component to fit map bounds to markers
function MapBounds({ visitors }: { visitors: VisitorLocation[] }) {
  const map = useMap();
  
  useEffect(() => {
    if (visitors.length > 0) {
      const bounds = L.latLngBounds(
        visitors.map(v => [v.locationData.latitude, v.locationData.longitude])
      );
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 13 });
    }
  }, [visitors, map]);
  
  return null;
}

export default function VisitorsMap({ visitors }: VisitorsMapProps) {
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  // Don't render map on server side
  if (!isMounted) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded-lg">
        <div className="text-gray-500">Loading map...</div>
      </div>
    );
  }

  // Default center (Georgia - Tbilisi)
  const defaultCenter: [number, number] = [41.7151, 44.8271];
  const center = visitors.length > 0 
    ? [visitors[0].locationData.latitude, visitors[0].locationData.longitude] as [number, number]
    : defaultCenter;

  return (
    <div className="w-full h-full rounded-lg overflow-hidden shadow-lg">
      <MapContainer
        center={center}
        zoom={6}
        style={{ height: '100%', width: '100%' }}
        className="z-0"
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {visitors.length > 0 && <MapBounds visitors={visitors} />}
        
        {visitors.map((visitor) => (
          <Marker
            key={visitor.id}
            position={[visitor.locationData.latitude, visitor.locationData.longitude]}
          >
            <Popup>
              <div className="p-2 min-w-[200px]">
                <h3 className="font-bold text-sm mb-2">Visitor Details</h3>
                <div className="text-xs space-y-1">
                  {visitor.locationData.city && (
                    <p><strong>City:</strong> {visitor.locationData.city}</p>
                  )}
                  {visitor.locationData.country && (
                    <p><strong>Country:</strong> {visitor.locationData.country}</p>
                  )}
                  {visitor.locationData.region && (
                    <p><strong>Region:</strong> {visitor.locationData.region}</p>
                  )}
                  <p><strong>Coordinates:</strong></p>
                  <p className="text-gray-600">
                    Lat: {visitor.locationData.latitude.toFixed(4)}<br/>
                    Lng: {visitor.locationData.longitude.toFixed(4)}
                  </p>
                  {visitor.locationData.accuracy && (
                    <p><strong>Accuracy:</strong> ±{visitor.locationData.accuracy}m</p>
                  )}
                  {visitor.locationData.ipAddress && (
                    <p><strong>IP:</strong> {visitor.locationData.ipAddress}</p>
                  )}
                  <p><strong>Session:</strong> {visitor.sessionId.substring(0, 20)}...</p>
                  <p className="text-gray-500 text-xs mt-2">
                    {visitor.visitTimestamp?.toDate?.()?.toLocaleString() || 'N/A'}
                  </p>
                </div>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}

