import { useState, useEffect } from "react"
import { supabase } from "../supabase/Client"

export default function ApplyPopup({course, close, addAppliedCourse, student}) {

  const [name, setName] = useState("")
  const [cnic, setCnic] = useState("")
  const [roll, setRoll] = useState("")
  const [message, setMessage] = useState("")

  // 🔹 Auto-fill only if student is logged in
  useEffect(()=>{
    if(student){
      setName(student.name || "")
      setCnic(student.cnic || "")
      setRoll(student.roll_number || "")
    }
  }, [student])

  const handleSubmit = async (e) => {
    e.preventDefault()
    if(!name || !cnic || !roll){
      return setMessage("Please fill all fields")
    }

    const { data, error } = await supabase
      .from("applications")
      .insert({
        name,
        cnic,
        roll_number: roll,
        course_id: course.id,
        status: "pending"
      })
      .select("*") // get inserted row

    if(error){
      setMessage("Application failed: " + error.message)
    }
    else{
      const newApp = {
        ...data[0],
        course_name: course.course_name
      }
      addAppliedCourse(newApp)  // ✅ push to parent table
      setMessage("Application submitted successfully!")
      setTimeout(()=>{
        setMessage("")
        close()
      },800)
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-8 rounded-lg w-96 shadow-lg">
        <h2 className="text-xl font-bold mb-4">Course Application</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Full Name"
            value={name}
            onChange={(e)=>setName(e.target.value)}
            className="border w-full p-2 mb-3"
            required
          />

          <input
            type="text"
            placeholder="CNIC"
            value={cnic}
            onChange={(e)=>setCnic(e.target.value)}
            className="border w-full p-2 mb-3"
            required
          />

          <input
            type="text"
            placeholder="Roll Number"
            value={roll}
            onChange={(e)=>setRoll(e.target.value)}
            className="border w-full p-2 mb-3"
            required
          />

          <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded w-full">
            Submit
          </button>
        </form>

        {message && <p className="text-green-600 mt-3">{message}</p>}

        <button onClick={close} className="mt-3 text-red-500 hover:underline">
          Close
        </button>
      </div>
    </div>
  )
}