import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useAuth();

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">

      {/* Logo */}
      <Link to="/" className="text-2xl font-bold text-blue-600">
        Nexora
      </Link>

      {/* Links */}
      <div className="flex items-center gap-4">

        <Link to="/" className="text-gray-600 hover:text-blue-600">
          Home
        </Link>

        {!user ? (
          <>
            <Link to="/login" className="text-gray-600 hover:text-blue-600">
              Login
            </Link>

            <Link
              to="/register"
              className="bg-blue-600 text-white px-4 py-2 rounded-lg"
            >
              Register
            </Link>
          </>
        ) : (
          <>
            <Link to="/dashboard" className="text-gray-600 hover:text-blue-600">
              Dashboard
            </Link>
            <Link to="/airtime" className="text-gray-600 hover:text-blue-600">
              Airtime
            </Link>
            <Link to="/data" className="text-gray-600 hover:text-blue-600">
              Data
            </Link>
            <Link to="/bills" className="text-gray-600 hover:text-blue-600">
              Bills
            </Link>
            <Link to="/deposit" className="text-gray-600 hover:text-blue-600">
              Deposit
            </Link>
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg"
            >
              Logout
            </button>
          </>
        )}

      </div>
    </nav>
  );
}

export default Navbar;