import React from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import './CafeMap.css'

const CAFE_COORDINATES = [48.62311070599761, 22.29740105456651]; 
delete L.Icon.Default.prototype._getIconUrl;

L.Icon.Default.mergeOptions({
    iconRetinaUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon-2x.png',
    iconUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-icon.png',
    shadowUrl: 'https://unpkg.com/leaflet@1.7.1/dist/images/marker-shadow.png',
});


function CafeMap() {
    return (
        <MapContainer 
            center={CAFE_COORDINATES} 
            zoom={15} 
            scrollWheelZoom={false} 
            className="cafe-map"
        >
            <TileLayer
                attribution='&copy; <a href="http://osm.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={CAFE_COORDINATES}>
                <Popup>
                    Кав'ярня "Zelo" <br /> Середньовічна магія та кава.
                </Popup>
            </Marker>
        </MapContainer>
    );
}

export default CafeMap;