import { useState, useEffect } from "react";
import { supabase } from "../supabase/Client";

export default function CoursesApproval() {
  const [applications, setApplications] = useState([]);

  // Fetch all applications with course name
  const getApplications = async () => {
    const { data } = await supabase
      .from("applications")
      .select("id, roll_number, name, status, created_at, course_id, courses(course_name)")
      .order("created_at", { ascending: false });

    setApplications(data || []);
  };

  useEffect(() => {
    getApplications();
  }, []);

  // Approve application
  const handleApprove = async (id) => {
    const { error } = await supabase
      .from("applications")
      .update({ status: "approved" })
      .eq("id", id);

    if (error) alert("Failed: " + error.message);
    else getApplications();
  };

  // Reject application
  const handleReject = async (id) => {
    const { error } = await supabase
      .from("applications")
      .update({ status: "rejected" })
      .eq("id", id);

    if (error) alert("Failed: " + error.message);
    else getApplications();
  };

  // Delete application
  const handleDelete = async (id) => {
    const { error } = await supabase
      .from("applications")
      .delete()
      .eq("id", id);

    if (error) alert("Failed: " + error.message);
    else setApplications(prev => prev.filter(app => app.id !== id));
  };

  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <h1 className="text-3xl font-bold mb-6">Course Approvals</h1>

      <div className="overflow-x-auto bg-white shadow rounded-lg">
        <table className="min-w-full table-auto">
          <thead className="bg-gray-200">
            <tr className="text-center">
              <th className="p-2">Student Name</th>
              <th className="p-2">Roll Number</th>
              <th className="p-2">Course</th>
              <th className="p-2">Status</th>
              <th className="p-2">Applied At</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {applications.map((app) => (
              <tr key={app.id} className="border-t text-center">
                <td className="p-2">{app.name}</td>
                <td className="p-2">{app.roll_number}</td>
                <td className="p-2">{app.courses?.course_name}</td>
                <td className="p-2 font-bold">{app.status}</td>
                <td className="p-2">{new Date(app.created_at).toLocaleDateString()}</td>
                <td className="p-2 flex justify-center gap-2">
                  {app.status === "pending" && (
                    <>
                      <button
                        onClick={() => handleApprove(app.id)}
                        className="bg-green-500 px-3 py-1 text-white rounded hover:bg-green-600"
                      >
                        Approve
                      </button>
                      <button
                        onClick={() => handleReject(app.id)}
                        className="bg-red-500 px-3 py-1 text-white rounded hover:bg-red-600"
                      >
                        Reject
                      </button>
                      <button
                        onClick={() => handleDelete(app.id)}
                        className="bg-gray-700 px-3 py-1 text-white rounded hover:bg-gray-800"
                      >
                        Delete
                      </button>
                    </>
                  )}
                </td>
              </tr>
            ))}
            {applications.length === 0 && (
              <tr>
                <td colSpan={6} className="p-4 text-center text-gray-500">
                  No applications found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}