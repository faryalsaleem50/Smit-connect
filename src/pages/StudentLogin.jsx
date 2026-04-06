import { useState } from "react"
import { supabase } from "../supabase/Client"
import { useNavigate } from "react-router-dom"

export default function StudentLogin(){

const [cnic,setCnic] = useState("")
const [password,setPassword] = useState("")
const [message,setMessage] = useState("")

const navigate = useNavigate()

const handleLogin = async (e)=>{
e.preventDefault()

const {data,error} = await supabase
.from("students")
.select("*")
.eq("cnic",cnic)
.eq("password",password)
.single()

if(error || !data){
setMessage("Invalid CNIC or Password")
return
}

localStorage.setItem("student",JSON.stringify(data))

navigate("/student-dashboard")

}

return(

<div className="min-h-screen flex items-center justify-center bg-teal-700">

<form
onSubmit={handleLogin}
className="bg-white p-8 rounded-xl shadow-lg w-96"
>

<h2 className="text-2xl font-bold mb-6 text-center">
Student Login
</h2>

<input
type="text"
placeholder="CNIC"
value={cnic}
onChange={(e)=>setCnic(e.target.value)}
className="border w-full p-2 mb-4"
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
className="border w-full p-2 mb-4"
/>

<button className="bg-blue-500 text-white w-full py-2 rounded">
Login
</button>

<p className="text-red-500 text-center mt-3">
{message}
</p>

</form>

</div>

)
}