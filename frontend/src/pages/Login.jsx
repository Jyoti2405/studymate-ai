import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

function Login() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Navbar />

      <main className="flex-1 flex justify-center items-center p-6">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
          <h1 className="text-3xl font-bold text-center text-gray-800">
            Welcome Back!
          </h1>

          <p className="text-center text-gray-600 mt-2">
            Login to continue to StudyMate AI
          </p>

          <form className="mt-6">
            <label>Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border p-3 rounded mt-2 mb-4"
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              className="w-full border p-3 rounded mt-2 mb-4"
            />

            <button
              type="button"
              className="w-full bg-blue-600 text-white p-3 rounded-lg"
            >
              Login
            </button>
          </form>

          <p className="text-center mt-4 text-gray-600">
            Don't have an account? Sign Up
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Login;