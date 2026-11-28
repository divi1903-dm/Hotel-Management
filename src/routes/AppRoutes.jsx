import { Routes, Route } from "react-router-dom";
import HomePage from "../pages/HomePage";
import HotelListPage from "../pages/HotelListPage";
import AddHotelPage from "../pages/AddHotelPage";
import EditHotelPage from "../pages/EditHotelPage";
import HotelDetailPage from "../pages/HotelDetailPage";
import NotFoundPage from "../pages/NotFoundPage";

function AppRoutes() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/hotels" element={<HotelListPage />} />
      <Route path="/hotels/add" element={<AddHotelPage />} />
      <Route path="/hotels/edit/:id" element={<EditHotelPage />} />
      <Route path="/hotels/:id" element={<HotelDetailPage />} />
      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}

export default AppRoutes;
