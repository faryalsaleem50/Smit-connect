import { Link } from "react-router-dom"

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Navbar */}
      <nav className="bg-white shadow-md p-4 flex justify-between items-center sticky top-0 z-50">

        {/* Logo */}
        <h1 className="text-2xl font-bold text-blue-600">
          SMIT Connect
        </h1>

        {/* Center Links */}
        <div className="space-x-8 font-medium">
          <Link to="/" className="hover:text-blue-600">Home</Link>
          <Link to="/courses" className="hover:text-blue-600">Courses</Link>
        </div>

        {/* Right Buttons */}
        <div className="space-x-3">

          <Link
            to="/student-signup"
            className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600"
          >
            Sign Up
          </Link>

          <Link
            to="/student-login"
            className="bg-green-500 text-white px-4 py-2 rounded-lg hover:bg-green-600"
          >
            Login
          </Link>

          <Link
            to="/Admin-login"
            className="bg-purple-500 text-white px-4 py-2 rounded-lg hover:bg-purple-600"
          >
            Admin
          </Link>

        </div>

      </nav>


      {/* Hero Section */}
      <section className="grid md:grid-cols-2 items-center px-10 py-24 bg-gradient-to-r from-blue-600 to-purple-600 text-white">

        <div>

          <h1 className="text-5xl font-bold mb-6">
            Learn IT Skills <br /> With SMIT
          </h1>

          <p className="mb-8 text-lg">
            Join Saylani Mass IT Training Program and build your
            future in Web Development, AI and modern technologies.
          </p>

          <Link
            to="/courses"
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-200"
          >
            Explore Courses
          </Link>

        </div>

        <div className="hidden md:block">
          <img
            src="https://images.unsplash.com/photo-1519389950473-47ba0277781c"
            alt="students learning"
            className="rounded-xl shadow-lg"
          />
        </div>

      </section>


      {/* Courses Section */}
      <section className="py-20 px-10">

        <h2 className="text-3xl font-bold text-center mb-12">
          Popular Courses
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-105 transition">

            <h3 className="text-xl font-bold mb-3">
              Web Development
            </h3>

            <p>
              Learn HTML, CSS, JavaScript, React and modern web development.
            </p>

          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-105 transition">

            <h3 className="text-xl font-bold mb-3">
              AI & Data Science
            </h3>

            <p>
              Learn Python, Machine Learning and Artificial Intelligence.
            </p>

          </div>

          <div className="bg-white p-6 rounded-xl shadow-lg hover:scale-105 transition">

            <h3 className="text-xl font-bold mb-3">
              Graphic Design
            </h3>

            <p>
              Learn Photoshop, Illustrator and UI/UX design.
            </p>

          </div>

        </div>

      </section>


      {/* Stats Section */}
      <section className="bg-blue-600 text-white py-16">

        <div className="grid md:grid-cols-3 text-center gap-8">

          <div>
            <h1 className="text-4xl font-bold">5000+</h1>
            <p>Students</p>
          </div>

          <div>
            <h1 className="text-4xl font-bold">20+</h1>
            <p>Courses</p>
          </div>

          <div>
            <h1 className="text-4xl font-bold">100%</h1>
            <p>Free Education</p>
          </div>

        </div>

      </section>


      {/* About Section */}
      <section className="py-20 text-center px-10 bg-gray-200">

        <h2 className="text-3xl font-bold mb-6">
          About SMIT
        </h2>

        <p className="max-w-3xl mx-auto text-gray-700">
          Saylani Mass IT Training Program provides free modern
          technical education to thousands of students so they
          can build successful careers in technology.
        </p>

      </section>


      {/* Footer */}
      <footer className="bg-black text-white text-center py-6">
        © 2026 SMIT Connect | All Rights Reserved
      </footer>

    </div>
  )
}