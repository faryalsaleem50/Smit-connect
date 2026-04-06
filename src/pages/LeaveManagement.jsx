import { useState, useEffect } from "react";
import { supabase } from "../supabase/Client";

export default function LeaveManagement() {
  const [leaves, setLeaves] = useState([]);

  useEffect(()=>{ fetchLeaves() }, []);

  const fetchLeaves = async () => {
    const { data } = await supabase.from("leaves").select("*").order('id', {ascending:false});
    setLeaves(data || []);
  }

  const handleUpdate = async (id, status) => {
    const { error } = await supabase.from("leaves").update({status}).eq('id', id);
    if(error) alert("Failed: " + error.message);
    else fetchLeaves();
  }

  return (
    <div className="bg-white p-4 rounded shadow mb-6">
      <h3 className="font-bold text-lg mb-3">Leave Management</h3>

      <table className="w-full border rounded">
        <thead className="bg-gray-200">
          <tr>
            <th className="p-2 border">Roll Number</th>
            <th className="p-2 border">Reason</th>
            <th className="p-2 border">Dates</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {leaves.map(l => (
            <tr key={l.id} className="text-center border-t">
              <td className="p-2">{l.roll_number}</td>
              <td className="p-2">{l.reason}</td>
              <td className="p-2">{l.start_date} to {l.end_date}</td>
              <td className="p-2">{l.status}</td>
              <td className="p-2 flex justify-center gap-2">
                {l.status === "pending" && <>
                  <button onClick={()=>handleUpdate(l.id,"approved")} className="bg-green-500 text-white px-2 py-1 rounded">Approve</button>
                  <button onClick={()=>handleUpdate(l.id,"rejected")} className="bg-red-500 text-white px-2 py-1 rounded">Reject</button>
                </>}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}