import { useState, useEffect } from "react";
import { supabase } from "../supabase/Client";

export default function CourseManagement() {
  const [courses, setCourses] = useState([]);
  const [newCourse, setNewCourse] = useState({ course_name: "", status: "open" });

  // fetch courses
  useEffect(() => {
    getCourses();
  }, []);

  const getCourses = async () => {
    const { data } = await supabase.from("courses").select("*").order("id", { ascending: true });
    setCourses(data || []);
  };

  const addCourse = async () => {
    if (!newCourse.course_name) return alert("Course name required");
    const { error } = await supabase.from("courses").insert([newCourse]);
    if (error) alert("Error: " + error.message);
    else {
      setNewCourse({ course_name: "", status: "open" });
      getCourses();
    }
  };

  const updateCourseStatus = async (id, status) => {
    const { error } = await supabase.from("courses").update({ status }).eq("id", id);
    if (error) alert("Error: " + error.message);
    else getCourses();
  };

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">All Courses</h2>

      <div className="mb-6 flex space-x-2">
        <input
          type="text"
          placeholder="Course Name"
          className="border p-2 rounded flex-1"
          value={newCourse.course_name}
          onChange={(e) => setNewCourse({ ...newCourse, course_name: e.target.value })}
        />
        <select
          value={newCourse.status}
          onChange={(e) => setNewCourse({ ...newCourse, status: e.target.value })}
          className="border p-2 rounded"
        >
          <option value="open">Open</option>
          <option value="closed">Closed</option>
        </select>
        <button onClick={addCourse} className="bg-blue-500 text-white px-4 py-2 rounded">
          Add Course
        </button>
      </div>

      <table className="w-full bg-white rounded shadow">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2">Course</th>
            <th className="p-2">Status</th>
            <th className="p-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {courses.map((course) => (
            <tr key={course.id} className="border-t text-center">
              <td className="p-2">{course.course_name}</td>
              <td className="p-2">{course.status}</td>
              <td className="p-2">
                <button
                  onClick={() => updateCourseStatus(course.id, course.status === "open" ? "closed" : "open")}
                  className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600"
                >
                  Toggle Status
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}