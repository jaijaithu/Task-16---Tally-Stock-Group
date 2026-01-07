import axios from 'axios';
import React, { useEffect, useState } from 'react';
import { MdOutlineClose } from "react-icons/md";
import config from '../../../../../utils/config';
import { toast } from 'react-toastify';

export default function GSTRateDetails({ open, onClose, data, onSave }) {

  const [formData, setFormData] = useState({})
  console.log('data', data)

  const CESS_VALUATION_OPTIONS = [
    "Not Applicable",
    "Based on Value",
    "Based on Quantity",
    "Based on Quantity and Value",
  ];

  useEffect(() => {
    if (data) {
      setFormData(data)
    }
  }, [data])

  if (!open || !data)
    return null

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSave = async () => {
    onSave(formData)
    onClose()
  }


  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
      <div className="bg-white w-[1000px] p-6 rounded-2xl shadow-xl max-h-[85vh] overflow-y-auto">

        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold">
            GST Slab Rate Details
          </h2>
          <button onClick={onClose}>
            <MdOutlineClose size={22} />
          </button>
        </div>

        {/* Form */}
        <div className='grid grid-cols-1 gap-4'>
          <div>
            <label className="block mb-1">IGST Rate</label>
            <input 
              value={formData.igst_rate || ''} 
              name='igst_rate'
              onChange={handleChange}
              className='w-full border rounded px-2 py-1'
            />
          </div>

          <div>
            <label className="block mb-1">CGST Rate</label>
            <input 
              value={formData.cgst_rate || ''} 
              name='cgst_rate'
              onChange={handleChange}
              className='w-full border rounded px-2 py-1'
            />
          </div>

          <div>
            <label className="block mb-1">SGST/UTGST Rate</label>
            <input 
              value={formData.sgst_utgst_rate || ''}
              name='sgst_utgst_rate'
              onChange={handleChange} 
              className='w-full border rounded px-2 py-1'
            />
          </div>

          <div>
            <label className="block mb-1">Cess Valuation Type</label>
            <select 
              value={formData.cess_valuation_type || ''} 
              name='cess_valuation_type'
              className='w-full border rounded px-2 py-1'
              onChange={handleChange}
            >
              {CESS_VALUATION_OPTIONS.map((item) => (
                <option key={item} value={item}>{item}</option>
              ))}
            </select>

            {/* CESS INPUTS */}
            {["Not Applicable", "Based on Value", "Based on Quantity and Value"].includes(data.cess_valuation_type) && (
              <div className="mb-3">
                <label className="font-medium">CESS Rate (%)</label>
                <input
                  type="number"
                  name="cess_rate_percentage"
                  value={formData.cess_rate_percentage || ''}
                  disabled={formData.cess_valuation_type === "Not Applicable"
                  }
                  className={`w-full p-2 border rounded ${formData.cess_valuation_type === "Not Applicable"
                      ? "bg-gray-200"
                      : "bg-white"
                  }`}
                />
              </div>
            )}

            {["Based on Quantity", "Based on Quantity and Value"].includes(data.cess_valuation_type) && (
              <div className="mb-3">
                <label className="font-medium">CESS Rate (/Unit)</label>
                <input
                  type="number"
                  name="cess_rate_per_unit"
                  value={formData.cess_rate_per_unit || ''}
                  className={`w-full p-2 border rounded`}
                  onChange={handleChange}
                />
              </div>
            )}

        {/* Kerala Flood Cess Rate */}
        <div className="mb-3">
          <label className="font-medium">Kerala Flood Cess Rate</label>
          <div className="flex">
            <input
              type="number"
              name="kerala_food_cess_rate"
              value={formData.kerala_food_cess_rate}
              onChange={handleChange}
              className={`w-full p-2 border rounded-l`}
            />
            <span className="px-3 border bg-gray-100 rounded-r">%</span>
          </div>
        </div>
          </div>

        </div>

        <div className="flex justify-end mt-4 gap-3">
          <button
            onClick={handleSave}
            className="px-4 py-2 bg-emerald-600 text-white rounded"
          >
            Save
          </button>

          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-600 text-white rounded"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
