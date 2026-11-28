import { Link } from "react-router-dom";

function NotFoundPage() {
  return (
    <div className="container empty">
      <h2>404 - Page not found</h2>
      <Link to="/" className="btn btn-primary">Go Home</Link>
    </div>
  );
}

export default NotFoundPage;
