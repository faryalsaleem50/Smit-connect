import { useState, useEffect } from "react"
import { supabase } from "../supabase/Client"
import ApplyPopup from "../components/ApplyPopup"

export default function Courses() {

  // ✅ Safe parsing of localStorage
  let student = null
  try {
    const studentData = localStorage.getItem("student")
    if (studentData) {
      const parsed = JSON.parse(studentData)
      // Only accept if parsed has valid roll_number
      if (parsed && parsed.roll_number) student = parsed
    }
  } catch(e) {
    student = null
  }

  const isLoggedIn = !!student // ✅ true only if valid student

  const [courses, setCourses] = useState([])
  const [appliedCourses, setAppliedCourses] = useState([])
  const [open, setOpen] = useState(false)
  const [selectedCourse, setSelectedCourse] = useState(null)

  useEffect(() => {
    getCourses()
    if (isLoggedIn) getAppliedCourses()
  }, [])

  const getCourses = async () => {
    const { data } = await supabase.from("courses").select("*")
    setCourses(data || [])
  }

  const getAppliedCourses = async () => {
    if (!isLoggedIn) return
    const { data: apps } = await supabase
      .from("applications")
      .select("id, status, created_at, course_id")
      .eq("roll_number", student.roll_number)
      .order("created_at", { ascending: false })

    const { data: coursesData } = await supabase.from("courses").select("*")

    const appliedWithNames = (apps || []).map(app => ({
      ...app,
      course_name: coursesData.find(c => c.id === app.course_id)?.course_name || "N/A"
    }))

    setAppliedCourses(appliedWithNames)
  }

  const handleApplyClick = (course) => {
    if (!isLoggedIn) return
    setSelectedCourse(course)
    setOpen(true)
  }

  const addAppliedCourse = (newApp) => {
    setAppliedCourses(prev => [newApp, ...prev])
  }

  const handleDelete = async (appId) => {
    const { error } = await supabase
      .from("applications")
      .delete()
      .eq("id", appId)
    if (error) alert("Failed to delete: " + error.message)
    else setAppliedCourses(prev => prev.filter(app => app.id !== appId))
  }

  return (
    <div className="min-h-screen p-10 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Available Courses</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
        {courses.map(course => (
          <div key={course.id} className="bg-white p-4 rounded shadow flex justify-between items-center">
            <div>
              <h2 className="font-bold text-lg">{course.course_name}</h2>
              <p>Status: {course.status}</p>
            </div>

            {/* ✅ Apply button only for logged-in users */}
            {isLoggedIn && (
              <button
                disabled={course.status === "closed"}
                className={`px-4 py-2 rounded ${
                  course.status === "closed" ? "bg-gray-400" : "bg-blue-500 text-white"
                }`}
                onClick={() => handleApplyClick(course)}
              >
                Apply
              </button>
            )}
          </div>
        ))}
      </div>

      {/* ✅ Apply popup only for logged-in users */}
      {open && isLoggedIn && (
        <ApplyPopup
          course={selectedCourse}
          close={() => setOpen(false)}
          addAppliedCourse={addAppliedCourse}
          student={student}
        />
      )}

      {/* ✅ Applied courses table only for logged-in users */}
      {isLoggedIn && appliedCourses.length > 0 && (
        <>
          <h2 className="text-xl font-bold mb-4">My Applied Courses</h2>
          <table className="bg-white shadow rounded w-full">
            <thead>
              <tr className="bg-gray-200">
                <th className="p-2">Course</th>
                <th className="p-2">Status</th>
                <th className="p-2">Applied At</th>
                <th className="p-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {appliedCourses.map(app => (
                <tr key={app.id} className="text-center border-t">
                  <td className="p-2">{app.course_name}</td>
                  <td className="p-2">{app.status}</td>
                  <td className="p-2">{new Date(app.created_at).toLocaleDateString()}</td>
                  <td className="p-2">
                    <button
                      onClick={() => handleDelete(app.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}
    </div>
  )
}