import { useState } from "react"
import ApplyPopup from "./ApplyPopup"

export default function CourseCard({course}){

const [open,setOpen] = useState(false)

return(

<div className="bg-white shadow-lg p-6 rounded-xl text-center">

<h2 className="text-xl font-bold mb-4">
{course.course_name}
</h2>

{course.status === "open" ? (

<button
onClick={()=>setOpen(true)}
className="bg-blue-500 text-white px-4 py-2 rounded"
>
Apply
</button>

) : (

<button
disabled
className="bg-gray-400 text-white px-4 py-2 rounded"
>
Admissions Closed
</button>

)}

{open && <ApplyPopup close={()=>setOpen(false)} course={course} />}

</div>

)

}