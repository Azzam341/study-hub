
function Dashboard() {
  return (
    <nav className="flex items-center justify-between bg-gradient-to-r from-blue-600 to-purple-600 px-8 py-4 shadow-lg">

      {/* Menu */}
      <ul className="flex gap-4">
        <li>
          <button className="rounded-lg bg-white px-4 py-2 font-medium text-blue-600 transition hover:bg-blue-100">
            Home
          </button>
        </li>

        <li>
          <button className="rounded-lg bg-white px-4 py-2 font-medium text-blue-600 transition hover:bg-blue-100">
            Courses
          </button>
        </li>

        <li>
          <button className="rounded-lg bg-white px-4 py-2 font-medium text-blue-600 transition hover:bg-blue-100">
            Teachers
          </button>
        </li>

        <li>
          <button className="rounded-lg bg-white px-4 py-2 font-medium text-blue-600 transition hover:bg-blue-100">
            About
          </button>
        </li>

        <li>
          <button className="rounded-lg bg-white px-4 py-2 font-medium text-blue-600 transition hover:bg-blue-300">
            Contact
          </button>
        </li>
      </ul>
    </nav>
  );
}

export default Dashboard;