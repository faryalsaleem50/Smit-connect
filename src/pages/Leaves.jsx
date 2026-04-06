import { useState, useEffect } from "react"
import { supabase } from "../supabase/Client"

export default function Leaves(){

const student = JSON.parse(localStorage.getItem("student"))

const [reason,setReason] = useState("")
const [startDate,setStartDate] = useState("")
const [endDate,setEndDate] = useState("")
const [leaves,setLeaves] = useState([])
const [message,setMessage] = useState("")

useEffect(()=>{
getLeaves()
},[])

const getLeaves = async ()=>{

const {data} = await supabase
.from("leaves")
.select("*")
.eq("student_id",student.id)

if(data){
setLeaves(data)
}

}

const handleSubmit = async (e)=>{
e.preventDefault()

const {error} = await supabase
.from("leaves")
.insert({
student_id:student.id,
reason:reason,
start_date:startDate,
end_date:endDate
})

if(error){
setMessage("Leave request failed")
}else{
setMessage("Leave submitted")
getLeaves()
}

}

return(

<div className="min-h-screen bg-gray-100 p-10">

<h1 className="text-3xl font-bold mb-6">
Leave Management
</h1>

<form
onSubmit={handleSubmit}
className="bg-white p-6 rounded-lg shadow w-96 mb-10"
>

<h2 className="text-xl font-bold mb-4">
Apply Leave
</h2>

<input
type="text"
placeholder="Reason"
value={reason}
onChange={(e)=>setReason(e.target.value)}
className="border w-full p-2 mb-3"
/>

<input
type="date"
value={startDate}
onChange={(e)=>setStartDate(e.target.value)}
className="border w-full p-2 mb-3"
/>

<input
type="date"
value={endDate}
onChange={(e)=>setEndDate(e.target.value)}
className="border w-full p-2 mb-3"
/>

<button className="bg-green-500 text-white px-4 py-2 rounded w-full">
Submit Leave
</button>

<p className="text-green-600 mt-3">
{message}
</p>

</form>

<h2 className="text-xl font-bold mb-4">
My Leaves
</h2>

<table className="bg-white shadow rounded w-full">

<thead>

<tr className="bg-gray-200">

<th className="p-2">Reason</th>
<th className="p-2">Start</th>
<th className="p-2">End</th>
<th className="p-2">Status</th>

</tr>

</thead>

<tbody>

{leaves.map((leave)=>(
<tr key={leave.id} className="text-center border-t">

<td className="p-2">{leave.reason}</td>
<td className="p-2">{leave.start_date}</td>
<td className="p-2">{leave.end_date}</td>
<td className="p-2">{leave.status}</td>

</tr>
))}

</tbody>

</table>

</div>

)

}