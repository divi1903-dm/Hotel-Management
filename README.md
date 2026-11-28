# HotelHub (Frontend only)

React + Redux Toolkit + React Router + React Helmet Async + Leaflet (OpenStreetMap)

## Run
```
npm install
npm run dev
```
Open http://localhost:5173

## Later backend
Replace reducers in `src/redux/hotelSlice.js` with `createAsyncThunk` calls to:
GET /api/hotels, POST /api/hotels, PUT /api/hotels/:id, DELETE /api/hotels/:id
