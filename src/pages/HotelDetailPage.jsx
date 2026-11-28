import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import markerIcon from "leaflet/dist/images/marker-icon.png";
import markerIcon2x from "leaflet/dist/images/marker-icon-2x.png";
import markerShadow from "leaflet/dist/images/marker-shadow.png";
import { selectHotelById } from "../redux/hotelSlice";
import EmptyState from "../components/EmptyState";

// leaflet default marker Vite-la theriyaadhu, so idhu thevai
L.Icon.Default.mergeOptions({
  iconUrl: markerIcon,
  iconRetinaUrl: markerIcon2x,
  shadowUrl: markerShadow,
});

function HotelDetailPage() {
  const { id } = useParams();
  const hotel = useSelector(selectHotelById(id));

  if (!hotel) {
    return (
      <div className="container">
        <Helmet>
          <title>Hotel Not Found | HotelHub</title>
        </Helmet>
        <EmptyState message="Hotel not found." />
        <Link to="/hotels" className="btn btn-primary">Back to Hotels</Link>
      </div>
    );
  }

  const position = [hotel.latitude, hotel.longitude];

  return (
    <div className="container">
      <Helmet>
        <title>{hotel.title} | HotelHub</title>
        <meta name="description" content={hotel.description.slice(0, 150)} />
      </Helmet>

      <Link to="/hotels" className="btn btn-light">← Back to Hotels</Link>

      <div className="detail">
        <img className="detail-img" src={hotel.image} alt={hotel.title} />
        <h2>{hotel.title}</h2>
        <p className="price">₹{hotel.price} <span>/ night</span></p>
        <p>{hotel.description}</p>
        <p><strong>Latitude:</strong> {hotel.latitude}</p>
        <p><strong>Longitude:</strong> {hotel.longitude}</p>

        <div className="map-box">
          <MapContainer key={hotel.id} center={position} zoom={13} style={{ height: "100%", width: "100%" }}>
            <TileLayer
              attribution="&copy; OpenStreetMap contributors"
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <Marker position={position}>
              <Popup>{hotel.title}</Popup>
            </Marker>
          </MapContainer>
        </div>
      </div>
    </div>
  );
}

export default HotelDetailPage;
