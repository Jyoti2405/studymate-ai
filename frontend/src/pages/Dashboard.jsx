import Navbar from "../components/Navbar.jsx";
import Footer from "../components/Footer.jsx";

function Dashboard() {
  return (
    <div className="min-h-screen flex flex-col bg-gray-100">
      <Navbar />

      <main className="flex-1 p-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome to StudyMate AI!
        </h1>

        <p className="mt-3 text-gray-600">
          Your personalized space to manage your learning.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold">My Notes</h2>
            <p>Manage your study notes.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold">My Quizzes</h2>
            <p>Test your knowledge.</p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow">
            <h2 className="text-xl font-bold">Study Planner</h2>
            <p>Organize your study schedule.</p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

export default Dashboard;