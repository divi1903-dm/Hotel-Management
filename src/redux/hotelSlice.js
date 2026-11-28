import { createSlice } from "@reduxjs/toolkit";
import dummyHotels from "../data/dummyHotels";

const hotelSlice = createSlice({
  name: "hotels",
  initialState: { hotels: dummyHotels },
  reducers: {
    addHotel(state, action) {
      const ids = state.hotels.map((h) => h.id);
      const newId = ids.length ? Math.max(...ids) + 1 : 1;
      state.hotels.unshift({ ...action.payload, id: newId });
    },
    updateHotel(state, action) {
      const index = state.hotels.findIndex((h) => h.id === action.payload.id);
      if (index !== -1) state.hotels[index] = action.payload;
    },
    deleteHotel(state, action) {
      state.hotels = state.hotels.filter((h) => h.id !== action.payload);
    },
  },
});

export const { addHotel, updateHotel, deleteHotel } = hotelSlice.actions;

export const selectHotels = (state) => state.hotels.hotels;
export const selectHotelById = (id) => (state) =>
  state.hotels.hotels.find((h) => h.id === Number(id));

export default hotelSlice.reducer;
