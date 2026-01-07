import React, { useState } from "react";
import ListofPaymentNature from "./ListofPaymentNature";
import { MdOutlineClose } from "react-icons/md";
import { toast } from "react-toastify";
import axios from "axios";
import config from "../../../../../utils/config";

export default function TdsDetails({ open, onClose, onSave }) {
  if (!open) return null;

  const [tdsModal, setTdsModal] = useState(false);

  const [formData, setFormData] = useState({
    nature_of_payment: null,        // id OR null
    nature_of_payment_label: "",    // always text for UI
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.nature_of_payment_label) {
      toast.error("Please select Nature of Payment");
      return;
    }

    try {
      await axios.post(`${config.baseurl}create_tds_details/`, {
        nature_of_payment: formData.nature_of_payment,
      });

      onSave?.(formData);
      toast.success("Saved Successfully");
      onClose();
    } catch (error) {
      console.error(error);
      toast.error("Failed to save data");
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center px-4">
      <div className="relative w-full max-w-xl bg-white rounded-xl shadow-xl border max-h-[90vh] overflow-y-auto">

        {/* Header */}
        <div className="flex justify-between items-center px-6 py-4 border-b">
          <h2 className="text-xl font-semibold">Name of Payment Details</h2>
          <button onClick={onClose} className="text-red-500">
            <MdOutlineClose size={20} />
          </button>
        </div>

        {/* Body */}
        <div className="px-6 py-6">
          <label className="block font-medium mb-1">Nature of Payment</label>

          <div
            onClick={() => setTdsModal(true)}
            className="w-full px-4 py-3 border rounded-xl bg-gray-50 cursor-pointer"
          >
            {formData.nature_of_payment_label || "Select nature of payment"}
          </div>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-4 px-6 pb-6">
          <button onClick={onClose} className="px-6 py-2 border rounded-xl">
            Cancel
          </button>

          <button
            onClick={handleSubmit}
            className="px-6 py-2 bg-emerald-600 text-white rounded-xl"
          >
            Save
          </button>
        </div>
      </div>

      {/* Modal */}
      {tdsModal && (
        <ListofPaymentNature
          isOpen={tdsModal}
          onClose={() => setTdsModal(false)}
          onSelect={(item) => {
            setFormData({
              nature_of_payment:
                item?.id ?? null, // id OR null for Any/Undefined
              nature_of_payment_label:
                item?.name ?? item, // always display text
            });
            setTdsModal(false);
          }}
        />
      )}
    </div>
  );
}
