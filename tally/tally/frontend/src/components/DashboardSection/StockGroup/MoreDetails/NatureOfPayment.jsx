import axios from "axios";
import React, { useState } from "react";
import { MdOutlineClose } from "react-icons/md";
import config from "../../../../../utils/config";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function NatureOfPayment({ isOpen, onClose, refrefreshList }) {
  if (!isOpen) return null;

  const navigate = useNavigate()
  const [isRateSynced, setIsRateSynced] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    section: "",
    payment_code: "",
    remittance_code: "",
    rate_individuals_huf: "",
    rate_deductee: "",
    thresholdLimit: "",
  });

  const handleIndividualRateChange = (value) => {
    setFormData((prev) => ({
      ...prev,
      rate_individuals_huf: value,
      rate_deductee: isRateSynced ? value : prev.rate_deductee,
    }));
  };

  const handleDeducteeRateChange = (value) => {
    setIsRateSynced(false); // break the sync once changed
    setFormData((prev) => ({
      ...prev,
      rate_deductee: value,
    }));
  };

  const handleSubmit = async () => {
    try {
      const payload = {
        name:formData.name,
        section:formData.section || '',
        payment_code:formData.payment_code || '',
        remittance_code:formData.remittance_code || '',
        rate_individuals_huf:formData.rate_individuals_huf || '',
        rate_deductee:formData.rate_deductee || '',
        thresholdLimit:formData.thresholdLimit || '',
      }

      const res = await axios.post(`${config.baseurl}create_tds_payment_details/`, payload)

      if(res.status === 201) {
        toast.success('TDS Nature of Payment created Successfully')
        navigate(-1)
      } else {
        console.error('Failed to create TDS Nature of Payment')
        toast.error('Failed to create TDS Nature of Payment')
      }
    } catch(error) {
      console.error('Error while creating TDS Nature of Group')
      toast.error('Error while creating TDS Nature of Group')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex justify-center items-center bg-black/40 px-4">
      <div className="relative w-full max-w-xl bg-white rounded-2xl shadow-2xl border border-gray-200 max-h-[92vh] overflow-y-auto">
        {/* Header */}
        <div className="sticky top-0 flex justify-between items-center px-6 py-4 border-b bg-white">
          <h2 className="text-xl font-semibold text-gray-800">
            TDS Nature of Payment (Secondary)
          </h2>
          <button onClick={onClose} className="p-2 rounded text-red-500 hover:text-red-600">
            <MdOutlineClose  size={20}/>
          </button>            
        </div>

        {/* Body */}
        <div className="px-6 py-6 space-y-8">
          <section className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <label className="block font-medium text-gray-700 mb-1">Name</label>
              <input
                type="text"
                className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-emerald-600"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="Enter payment name"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <label className="block font-medium text-gray-700 mb-1">Section</label>
              <input
                type="text"
                className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-emerald-600"
                value={formData.section}
                onChange={(e) =>
                  setFormData({ ...formData, section: e.target.value })
                }
                placeholder="Enter section"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <label className="block font-medium text-gray-700 mb-1">Payment Code</label>
              <input
                type="text"
                className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-emerald-600"
                value={formData.payment_code}
                onChange={(e) =>
                  setFormData({ ...formData, payment_code: e.target.value })
                }
                placeholder="Enter payment code"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <label className="block font-medium text-gray-700 mb-1">Remittance Code</label>
              <input
                type="text"
                className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-emerald-600"
                value={formData.remittance_code}
                onChange={(e) =>
                  setFormData({ ...formData, remittance_code: e.target.value })
                }
                placeholder="Enter remittance code"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <label className="block font-medium text-gray-700 mb-1">
                Rate for Individuals/HUF (with PAN)
              </label>
              <input
                type="number"
                className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-emerald-600"
                value={formData.rate_individuals_huf}
                onChange={(e) =>handleIndividualRateChange(e.target.value)}
                placeholder="0%"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <label className="block font-medium text-gray-700 mb-1">
                Rate for Other Deductees Types (with PAN)
              </label>
              <input
                type="number"
                className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-emerald-600"
                value={formData.rate_deductee}
                onChange={(e) =>handleDeducteeRateChange(e.target.value)}
                placeholder="0%"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <label className="block font-medium text-gray-700 mb-1">Threshold Limit</label>
              <input
                type="number"
                className="w-full border rounded-lg px-4 py-2.5 focus:ring-2 focus:ring-emerald-600"
                value={formData.thresholdLimit}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    thresholdLimit: e.target.value,
                  })
                }
                placeholder="Enter limit"
              />
            </div>
          </section>
        </div>          

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 flex justify-end gap-3 bg-white sticky bottom-0">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-lg border bg-gray-100 hover:bg-gray-200 text-gray-800"
          >
            Cancel
          </button>

          <button 
            onClick={handleSubmit}
            className="px-6 py-2.5 rounded-lg bg-emerald-600 text-white font-medium hover:bg-emerald-700"
          >
            Save
          </button>
        </div>
      </div>
    </div>
  );
}
