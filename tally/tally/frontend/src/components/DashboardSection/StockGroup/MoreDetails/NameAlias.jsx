import React, { useEffect, useState } from "react";

export default function NameAlias({ open, onClose, data, onSave }) {
  if (!open) 
    return null; // Modal visibility control

  console.log("data", data);
  const [formData, setFormData] = useState({
    name: '',
  })

  useEffect(() => {
    if (data) {
      setFormData({name:data.name || ''})
    }
  },[data])

  const handleSubmit = (e) => {
    onSave(formData)
    onClose()
  }

  const handleChange = (e) => {
    setFormData({...formData, [e.target.name]: e.target.value})
  }

  return (
    <div className="fixed inset-0 bg-black/40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-xl shadow-xl w-[500px] relative">

        {/* CLOSE BUTTON */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-red-500 hover:text-red-600 text-lg font-bold mdi mdi-close"
        >
          ✕
        </button>

        <h2 className="text-xl font-semibold mb-4">Name / Alias</h2>
        <div className="space-y-4">
          <div>
            <label className="font-medium">Name</label>
            <input 
              type="text" 
              name="name"
              className="w-full p-2 border rounded"
              value={formData.name}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="flex gap-5 mt-10">
          <button
            onClick={handleSubmit}
            className="flex-1 bg-emerald-600 text-white py-2.5 rounded-lg shadow hover:bg-emerald-700"
          >
            Save
          </button>

          <button
            onClick={onClose}
            className="flex-1 bg-gray-600 text-white py-2.5 rounded-lg shadow hover:bg-emerald-700"
          >
            Cancel
          </button>
        </div>

      </div>
    </div>
  );
}
