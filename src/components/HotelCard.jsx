import { useNavigate } from "react-router-dom";

function HotelCard({ hotel, onDelete }) {
  const navigate = useNavigate();

  return (
    <div className="card" onClick={() => navigate(`/hotels/${hotel.id}`)}>
      <img src={hotel.image} alt={hotel.title} />
      <div className="card-body">
        <h3>{hotel.title}</h3>
        <p className="card-desc">{hotel.description}</p>
        <p className="price">₹{hotel.price} <span>/ night</span></p>
        <div className="card-actions">
          <button className="btn btn-primary" onClick={() => navigate(`/hotels/${hotel.id}`)}>
            View Details
          </button>
          <button
            className="btn btn-light"
            onClick={(e) => {
              e.stopPropagation();
              navigate(`/hotels/edit/${hotel.id}`);
            }}
          >
            Edit
          </button>
          <button
            className="btn btn-danger"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(hotel);
            }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}

export default HotelCard;
