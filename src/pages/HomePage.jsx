import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";

function HomePage() {
  return (
    <div className="hero">
      <Helmet>
        <title>HotelHub - Find your stay</title>
        <meta name="description" content="Browse and manage hotels easily with HotelHub." />
      </Helmet>
      <h1>Find the perfect stay</h1>
      <p>Browse, add and manage hotels in one place.</p>
      <Link to="/hotels" className="btn btn-primary">Browse Hotels</Link>
    </div>
  );
}

export default HomePage;
