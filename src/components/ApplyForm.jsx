import { useState } from "react"
import { supabase } from "../supabase/Client"

export default function ApplyForm({ course, close }) {

  const [name,setName] = useState("")
  const [cnic,setCnic] = useState("")
  const [password,setPassword] = useState("")

  const handleSubmit = async(e)=>{
    e.preventDefault()

    const {error} = await supabase
      .from("applications")
      .insert([
        {
          name:name,
          cnic:cnic,
          password:password,
          course_id:course.id,
          status:"pending"
        }
      ])

    if(error){
      alert(error.message)
    }else{
      alert("Application submitted")
      close()
    }

  }

  return(

    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">

      <form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded shadow w-80 space-y-4"
      >

        <h2 className="text-xl font-bold">
          Apply for {course.course_name}
        </h2>

        <input
          type="text"
          placeholder="Name"
          required
          value={name}
          onChange={(e)=>setName(e.target.value)}
          className="border p-2 w-full"
        />

        <input
          type="text"
          placeholder="CNIC"
          required
          value={cnic}
          onChange={(e)=>setCnic(e.target.value)}
          className="border p-2 w-full"
        />

        <input
          type="password"
          placeholder="Password"
          required
          value={password}
          onChange={(e)=>setPassword(e.target.value)}
          className="border p-2 w-full"
        />

        <button
          type="submit"
          className="bg-blue-500 text-white w-full py-2 rounded"
        >
          Submit
        </button>

        <button
          type="button"
          onClick={close}
          className="w-full py-2 border"
        >
          Cancel
        </button>

      </form>

    </div>

  )
}