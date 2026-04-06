import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import Courses from "./pages/Courses";
import StudentLogin from "./pages/StudentLogin";
import StudentSignup from "./pages/StudentSignup";
import StudentDashboard from "./pages/StudentDashboard";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";

import Leaves from "./pages/Leaves";


function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/courses" element={<Courses />} />

        <Route path="/student-login" element={<StudentLogin />} />

        <Route path="/student-signup" element={<StudentSignup />} />

        <Route path="/student-dashboard" element={<StudentDashboard />} />

    

        <Route path="/leaves" element={<Leaves />} />
        <Route path="/admin-login" element={<AdminLogin />} />
<Route path="/admin-dashboard" element={<AdminDashboard />} />



      </Routes>
    </BrowserRouter>
  );
}

export default App;