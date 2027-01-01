import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

function Signup() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Navbar />

      <main className="flex-1 flex justify-center items-center p-6">
        <div className="bg-white p-8 rounded-lg shadow-md w-full max-w-md">
          <h1 className="text-3xl font-bold text-center text-gray-800">
            Create Account
          </h1>

          <p className="text-center text-gray-600 mt-2">
            Sign up to get started with StudyMate AI
          </p>

          <form className="mt-6">
            <label className="block mb-2">Full Name</label>
            <input
              type="text"
              placeholder="Enter your full name"
              className="w-full border p-3 rounded mb-4"
            />

            <label className="block mb-2">Email Address</label>
            <input
              type="email"
              placeholder="Enter your email"
              className="w-full border p-3 rounded mb-4"
            />

            <label className="block mb-2">Password</label>
            <input
              type="password"
              placeholder="Create a password"
              className="w-full border p-3 rounded mb-4"
            />

            <label className="block mb-2">Confirm Password</label>
            <input
              type="password"
              placeholder="Re-enter your password"
              className="w-full border p-3 rounded mb-4"
            />

            <button className="w-full bg-blue-600 text-white p-3 rounded">
              Sign Up
            </button>
          </form>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Signup;