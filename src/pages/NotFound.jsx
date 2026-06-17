import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

function NotFound() {
  return (
    <div>
      <Navbar />
      <div className="min-h-screen bg-gray-100 flex flex-col items-center justify-center px-6 py-10 text-center">
        <h1 className="text-5xl font-bold mb-4">404</h1>
        <p className="text-gray-600 mb-6">Page not found. The link you followed may be broken or the page may have moved.</p>
        <Link to="/" className="bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 transition">
          Back to Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;
