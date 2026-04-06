import { Link } from "react-router-dom"

export default function StudentDashboard(){

const student = JSON.parse(localStorage.getItem("student"))

return(

<div className="min-h-screen bg-teal-600 p-10">

<h1 className="text-3xl font-bold mb-8">
Welcome {student.roll_number}
</h1>

<div className="flex gap-4">

<Link to="/courses">
<button className="bg-purple-500 text-white px-6 py-2 rounded">
View Courses
</button>
</Link>

<Link to="/leaves">
<button className="bg-green-500 text-white px-6 py-2 rounded">
Apply Leave
</button>
</Link>

</div>

</div>

)
}