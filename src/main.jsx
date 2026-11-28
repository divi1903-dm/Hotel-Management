import React from "react";
import ReactDOM from "react-dom/client";
import { Provider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import App from "./App";
import { store } from "./redux/store";
import "leaflet/dist/leaflet.css";
import "./styles/global.css";
import "./styles/Navbar.css";
import "./styles/hotelList.css";
import "./styles/hotelForm.css";
import "./styles/hotelDetail.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <Provider store={store}>
    <HelmetProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </HelmetProvider>
  </Provider>
);

