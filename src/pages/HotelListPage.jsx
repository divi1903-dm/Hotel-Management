import { useState, useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import { deleteHotel, selectHotels } from "../redux/hotelSlice";
import HotelCard from "../components/HotelCard";
import SearchBar from "../components/SearchBar";
import PriceFilter from "../components/PriceFilter";
import Pagination from "../components/Pagination";
import ConfirmationDialog from "../components/ConfirmationDialog";
import ToastMessage from "../components/ToastMessage";
import EmptyState from "../components/EmptyState";

const PER_PAGE = 5;

function HotelListPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const hotels = useSelector(selectHotels);

  const [search, setSearch] = useState("");
  const [minInput, setMinInput] = useState("");
  const [maxInput, setMaxInput] = useState("");
  const [appliedFilter, setAppliedFilter] = useState({ min: "", max: "" });
  const [filterError, setFilterError] = useState("");
  const [page, setPage] = useState(1);
  const [hotelToDelete, setHotelToDelete] = useState(null);
  const [toast, setToast] = useState(location.state?.toast || "");

  // toast message add/edit page-la irundhu varum
  useEffect(() => {
    if (location.state?.toast) {
      navigate(location.pathname, { replace: true, state: null });
    }
  }, []);

  const filtered = hotels.filter((h) => {
    const matchTitle = h.title.toLowerCase().includes(search.toLowerCase());
    const min = appliedFilter.min === "" ? 0 : Number(appliedFilter.min);
    const max = appliedFilter.max === "" ? Infinity : Number(appliedFilter.max);
    return matchTitle && h.price >= min && h.price <= max;
  });

  const totalPages = Math.ceil(filtered.length / PER_PAGE);
  const start = (page - 1) * PER_PAGE;
  const currentHotels = filtered.slice(start, start + PER_PAGE);

  // delete pannina apram last page empty aagama irukka
  useEffect(() => {
    if (page > totalPages && totalPages > 0) setPage(totalPages);
  }, [totalPages]);

  const handleSearch = (value) => {
    setSearch(value);
    setPage(1);
  };

  const applyFilter = () => {
    const min = minInput === "" ? null : Number(minInput);
    const max = maxInput === "" ? null : Number(maxInput);

    if ((min !== null && min < 0) || (max !== null && max < 0)) {
      setFilterError("Price cannot be negative");
      return;
    }
    if (min !== null && max !== null && min > max) {
      setFilterError("Minimum price cannot be greater than maximum price");
      return;
    }
    setFilterError("");
    setAppliedFilter({ min: minInput, max: maxInput });
    setPage(1);
  };

  const resetFilter = () => {
    setMinInput("");
    setMaxInput("");
    setAppliedFilter({ min: "", max: "" });
    setFilterError("");
    setPage(1);
  };

  const confirmDelete = () => {
    dispatch(deleteHotel(hotelToDelete.id));
    setHotelToDelete(null);
    setToast("Hotel deleted successfully");
  };

  return (
    <div className="container">
      <Helmet>
        <title>Hotels | HotelHub</title>
        <meta name="description" content="Browse all hotels with search and price filter." />
      </Helmet>

      <h2 className="page-title">Hotels</h2>

      <div className="filters">
        <SearchBar value={search} onChange={handleSearch} />
        <PriceFilter
          min={minInput}
          max={maxInput}
          setMin={setMinInput}
          setMax={setMaxInput}
          onApply={applyFilter}
          onReset={resetFilter}
          error={filterError}
        />
      </div>

      <p className="total">Total hotels found: {filtered.length}</p>

      {filtered.length === 0 ? (
        <EmptyState message="No hotels match your search or filter." />
      ) : (
        <div className="grid">
          {currentHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} onDelete={setHotelToDelete} />
          ))}
        </div>
      )}

      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />

      {hotelToDelete && (
        <ConfirmationDialog
          message={`Are you sure you want to delete "${hotelToDelete.title}"?`}
          onConfirm={confirmDelete}
          onCancel={() => setHotelToDelete(null)}
        />
      )}

      <ToastMessage message={toast} onClose={() => setToast("")} />
    </div>
  );
}

export default HotelListPage;
