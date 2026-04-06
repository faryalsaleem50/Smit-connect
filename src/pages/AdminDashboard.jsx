import { useState } from "react";
import StudentManagement from "./StudentManagement";
import CourseManagement from "./CourseManagement";
import LeaveManagement from "./LeaveManagement";
import CoursesApproval from "./CoursesApproval";

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("students"); // default tab

  const menuItems = [
    { id: "students", label: "Student Management" },
    { id: "courses", label: "Course Management" },
    { id: "leaves", label: "Leave Management" },
    { id: "approvals", label: "Course Approvals" },
  ];

  return (
    <div className="min-h-screen flex bg-gray-100">
      {/* Sidebar */}
      <div className="w-64 bg-white shadow flex flex-col">
        <h2 className="text-2xl font-bold p-6 border-b">Admin Panel</h2>
        <nav className="flex-1 p-4 space-y-2">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full text-left px-4 py-2 rounded hover:bg-blue-500 hover:text-white ${
                activeTab === item.id ? "bg-blue-500 text-white" : "text-gray-700"
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-6 overflow-auto">
        {activeTab === "students" && <StudentManagement />}
        {activeTab === "courses" && <CourseManagement />}
        {activeTab === "leaves" && <LeaveManagement />}
        {activeTab === "approvals" && <CoursesApproval />}
  

      </div>
    </div>
  );
}