import { Link } from "react-router-dom";
import { Home, SearchX } from "lucide-react";

function NotFound() {
  return (
    <main className="not-found">

      <SearchX size={80} />

      <h1>404</h1>

      <h2>Page Not Found</h2>

      <p>
        Sorry, the page you're looking for
        doesn't exist.
      </p>

      <Link
        to="/"
        className="primary-btn"
      >
        <Home size={19} />
        Back To Home
      </Link>

    </main>
  );
}

export default NotFound;