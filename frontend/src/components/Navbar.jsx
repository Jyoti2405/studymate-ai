
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full bg-white shadow-md px-4 md:px-8 py-4 flex flex-col sm:flex-row justify-between items-center gap-4">
      <h2 className="text-2xl font-bold text-blue-600">
        StudyMate AI
      </h2>

      <div className="flex flex-wrap justify-center gap-4 md:gap-6">
        <Link to="/">Home</Link>
        <Link to="/dashboard">Dashboard</Link>
        <Link to="/login">Login</Link>
        <Link to="/signup">Sign Up</Link>
      </div>
    </nav>
  );
}

export default Navbar;
