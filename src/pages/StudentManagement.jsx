import { useState, useEffect } from "react";
import { supabase } from "../supabase/Client";

export default function StudentManagement() {
  const [students, setStudents] = useState([]);
  const [name,setName] = useState("");
  const [cnic,setCnic] = useState("");
  const [roll,setRoll] = useState("");
  const [password,setPassword] = useState("");
  const [message,setMessage] = useState("");

  useEffect(()=>{ fetchStudents() }, []);

  const fetchStudents = async () => {
    const { data } = await supabase.from("students").select("*").order("id");
    setStudents(data || []);
  }

  const handleAddStudent = async (e) => {
    e.preventDefault();
    const { error } = await supabase.from("students").insert({
      name, cnic, roll_number:roll, password
    });
    if(error) setMessage("Failed: "+error.message);
    else {
      setMessage("Student added!");
      setName(""); setCnic(""); setRoll(""); setPassword("");
      fetchStudents();
    }
  }

  const handleDelete = async (id) => {
    const { error } = await supabase.from("students").delete().eq('id',id);
    if(error) alert("Failed: "+error.message);
    else fetchStudents();
  }

  return (
    <div className="bg-white p-4 rounded shadow mb-6">
      <h3 className="font-bold text-lg mb-3">Student Management</h3>
      <form onSubmit={handleAddStudent} className="flex flex-wrap gap-2 mb-4">
        <input type="text" placeholder="Name" value={name} onChange={e=>setName(e.target.value)}
          className="border p-2 rounded flex-1" required/>
        <input type="text" placeholder="CNIC" value={cnic} onChange={e=>setCnic(e.target.value)}
          className="border p-2 rounded flex-1" required/>
        <input type="text" placeholder="Roll Number" value={roll} onChange={e=>setRoll(e.target.value)}
          className="border p-2 rounded flex-1" required/>
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)}
          className="border p-2 rounded flex-1" required/>
        <button className="bg-blue-500 text-white px-4 py-2 rounded">{ "Add Student" }</button>
      </form>
      {message && <p className="text-green-600 mb-2">{message}</p>}

      <table className="w-full border rounded">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">CNIC</th>
            <th className="p-2 border">Roll Number</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(s => (
            <tr key={s.id} className="text-center border-t">
              <td className="p-2">{s.name}</td>
              <td className="p-2">{s.cnic}</td>
              <td className="p-2">{s.roll_number}</td>
              <td className="p-2 flex justify-center gap-2">
                <button onClick={()=>handleDelete(s.id)} className="bg-red-500 text-white px-2 py-1 rounded">Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}