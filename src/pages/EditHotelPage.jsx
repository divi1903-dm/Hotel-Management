import { useDispatch, useSelector } from "react-redux";
import { useNavigate, useParams } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { updateHotel, selectHotelById } from "../redux/hotelSlice";
import HotelForm from "../components/HotelForm";
import EmptyState from "../components/EmptyState";

function EditHotelPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const hotel = useSelector(selectHotelById(id));

  if (!hotel) {
    return <EmptyState message="Hotel not found." />;
  }

  const handleUpdate = (data) => {
    dispatch(updateHotel({ ...data, id: hotel.id }));
    navigate("/hotels", { state: { toast: "Hotel updated successfully" } });
  };

  return (
    <div className="container">
      <Helmet>
        <title>Edit {hotel.title} | HotelHub</title>
        <meta name="description" content={`Edit details of ${hotel.title}`} />
      </Helmet>
      <h2 className="page-title">Edit Hotel</h2>
      <HotelForm initialData={hotel} onSubmit={handleUpdate} buttonText="Update Hotel" />
    </div>
  );
}

export default EditHotelPage;
