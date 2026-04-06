import { useState } from "react"
import { supabase } from "../supabase/Client"
import { useNavigate } from "react-router-dom"

export default function StudentSignup(){

const [cnic,setCnic] = useState("")
const [roll,setRoll] = useState("")
const [password,setPassword] = useState("")
const [message,setMessage] = useState("")

const navigate = useNavigate()

const handleSignup = async (e)=>{
e.preventDefault()

// check student exist or not
const {data,error} = await supabase
.from("students")
.select("*")
.eq("cnic",cnic)
.eq("roll_number",roll)
.single()

if(!data){
setMessage("You are not registered by admin")
return
}

// check already registered
if(data.registered){
setMessage("Account already created")
return
}

// update password
const {error:updateError} = await supabase
.from("students")
.update({
password:password,
registered:true
})
.eq("id",data.id)

if(updateError){
setMessage("Signup failed")
}else{
setMessage("Signup successful")
navigate("/student-login")
}

}

return(

<div className="min-h-screen flex items-center justify-center bg-teal-600">

<form
onSubmit={handleSignup}
className="bg-white p-8 rounded-xl shadow-lg w-96"
>

<h2 className="text-2xl font-bold mb-6 text-center" >
Student Signup
</h2>
Only students pre-registered by the admin can create an account.


<input
type="text"
placeholder="CNIC"
value={cnic}
onChange={(e)=>setCnic(e.target.value)}
className="border w-full p-2 mb-4"
/>

<input
type="text"
placeholder="Roll Number"
value={roll}
onChange={(e)=>setRoll(e.target.value)}
className="border w-full p-2 mb-4"
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
className="border w-full p-2 mb-4"
/>

<button
className="bg-green-500 text-white w-full py-2 rounded"
>
Signup
</button>

<p className="text-center text-red-500 mt-4">
{message}
</p>

</form>

</div>

)

}