import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { addHotel } from "../redux/hotelSlice";
import HotelForm from "../components/HotelForm";

function AddHotelPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleAdd = (data) => {
    dispatch(addHotel(data));
    navigate("/hotels", { state: { toast: "Hotel added successfully" } });
  };

  return (
    <div className="container">
      <Helmet>
        <title>Add Hotel | HotelHub</title>
        <meta name="description" content="Add a new hotel." />
      </Helmet>
      <h2 className="page-title">Add Hotel</h2>
      <HotelForm onSubmit={handleAdd} buttonText="Add Hotel" />
    </div>
  );
}

export default AddHotelPage;
