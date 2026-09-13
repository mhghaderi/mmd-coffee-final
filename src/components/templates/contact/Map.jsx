import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";

export default function Map({ position, center, children }) {
    return (
        <>
            <MapContainer
                className="h-[320px] w-full overflow-hidden rounded-3xl sm:h-[380px]"
                center={center}
                zoom={14}
                scrollWheelZoom
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={position}>
                    <Popup>set coffee</Popup>
                </Marker>
            </MapContainer>
            <div className="space-y-2 px-2 pb-2 pt-5 text-sm leading-7 text-stone-600">
                {children}
            </div>
        </>
    );
}
